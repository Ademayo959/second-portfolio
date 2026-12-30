"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, endSession, isAdmin, startSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { deleteUnusedImages, imageIdsIn, POSTS_TAG, UUID } from "@/lib/posts";
import { slugify } from "@/lib/slug";

export type FormState = { error?: string; fieldErrors?: Record<string, string> };

/* ---------------- auth ---------------- */

export async function login(_: FormState, formData: FormData): Promise<FormState> {
  const attempt = String(formData.get("password") ?? "");
  const result = await checkPassword(attempt);
  if (!result.ok) return { error: result.error };
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* ---------------- posts ---------------- */

function validCover(url: string) {
  return url === "" || /^\/api\/images\/[0-9a-f-]{36}$/i.test(url) || /^https:\/\/\S+$/.test(url);
}

export async function savePost(_: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAdmin())) redirect("/admin/login");

  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || title);
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "");
  const coverImage = String(formData.get("coverImage") ?? "").trim();
  const published = formData.get("published") === "on";

  const fieldErrors: Record<string, string> = {};
  if (!title) fieldErrors.title = "Add a title.";
  else if (title.length > 200) fieldErrors.title = "Keep the title under 200 characters.";
  if (!slug) fieldErrors.slug = "Add a URL slug (letters, numbers and dashes).";
  if (excerpt.length > 400) fieldErrors.excerpt = "Keep the summary under 400 characters.";
  if (content.length > 200_000) fieldErrors.content = "This post is too long.";
  if (!validCover(coverImage)) fieldErrors.coverImage = "Cover image must be an uploaded image or https link.";
  if (id && !UUID.test(id)) return { error: "Invalid post id." };
  if (Object.keys(fieldErrors).length) return { fieldErrors };

  const clash = await query<{ id: string }>(
    `SELECT id FROM posts WHERE slug = $1 AND ($2::uuid IS NULL OR id <> $2::uuid)`,
    [slug, id || null],
  );
  if (clash.length) return { fieldErrors: { slug: "Another post already uses this slug." } };

  if (id) {
    const before = await query<{ content: string; cover_image: string | null }>(
      `SELECT content, cover_image FROM posts WHERE id = $1`,
      [id],
    );
    if (!before[0]) return { error: "That post no longer exists." };

    await query(
      `UPDATE posts SET title = $2, slug = $3, excerpt = $4, content = $5, cover_image = $6,
              published = $7,
              published_at = CASE WHEN $7 THEN COALESCE(published_at, now()) ELSE published_at END,
              updated_at = now()
        WHERE id = $1`,
      [id, title, slug, excerpt, content, coverImage || null, published],
    );
    // Clean up images that were removed from the post.
    await deleteUnusedImages(imageIdsIn(before[0].content, before[0].cover_image));
  } else {
    await query(
      `INSERT INTO posts (title, slug, excerpt, content, cover_image, published, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, CASE WHEN $6 THEN now() ELSE NULL END)`,
      [title, slug, excerpt, content, coverImage || null, published],
    );
  }

  updateTag(POSTS_TAG);
  redirect("/admin?saved=1");
}

export async function deletePost(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const id = String(formData.get("id") ?? "");
  if (!UUID.test(id)) return;

  const rows = await query<{ content: string; cover_image: string | null }>(
    `DELETE FROM posts WHERE id = $1 RETURNING content, cover_image`,
    [id],
  );
  if (rows[0]) await deleteUnusedImages(imageIdsIn(rows[0].content, rows[0].cover_image));

  updateTag(POSTS_TAG);
  redirect("/admin?deleted=1");
}
