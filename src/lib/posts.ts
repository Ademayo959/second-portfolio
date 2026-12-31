import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { requireAdmin } from "./auth";
import { isDbConfigured, query } from "./db";

export const POSTS_TAG = "posts";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

type Row = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  published: boolean;
  published_at: string | Date | null;
  created_at: string | Date;
  updated_at: string | Date;
};

const iso = (d: string | Date | null) => (d ? new Date(d).toISOString() : null);

function toPost(r: Row): Post {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    content: r.content,
    coverImage: r.cover_image,
    published: r.published,
    publishedAt: iso(r.published_at),
    createdAt: iso(r.created_at)!,
    updatedAt: iso(r.updated_at)!,
  };
}

export function readTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/* ---------------- public (cached) ---------------- */

export async function getPublishedPosts(limit = 100): Promise<Post[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("minutes");
  if (!isDbConfigured()) return [];
  try {
    const rows = await query<Row>(
      `SELECT * FROM posts WHERE published = true
        ORDER BY published_at DESC NULLS LAST, created_at DESC LIMIT $1`,
      [limit],
    );
    return rows.map(toPost);
  } catch (err) {
    console.error("Failed to load posts:", err);
    return [];
  }
}

export async function getPublishedPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("minutes");
  if (!isDbConfigured()) return null;
  const rows = await query<Row>(
    `SELECT * FROM posts WHERE slug = $1 AND published = true LIMIT 1`,
    [slug],
  );
  return rows[0] ? toPost(rows[0]) : null;
}

/* ---------------- admin (uncached, auth-checked) ---------------- */

export async function getAllPostsForAdmin(): Promise<Post[]> {
  await requireAdmin();
  const rows = await query<Row>(`SELECT * FROM posts ORDER BY updated_at DESC`);
  return rows.map(toPost);
}

export async function getPostForAdmin(id: string): Promise<Post | null> {
  await requireAdmin();
  if (!UUID.test(id)) return null;
  const rows = await query<Row>(`SELECT * FROM posts WHERE id = $1`, [id]);
  return rows[0] ? toPost(rows[0]) : null;
}

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Image ids referenced as /api/images/<id> inside a cover or body. */
export function imageIdsIn(...texts: (string | null | undefined)[]) {
  const ids = new Set<string>();
  for (const t of texts) {
    for (const m of (t ?? "").matchAll(/\/api\/images\/([0-9a-f-]{36})/gi)) ids.add(m[1].toLowerCase());
  }
  return [...ids];
}

/**
 * Deletes the given images unless a post still uses them. Also sweeps
 * uploads older than a day that never made it into a saved post.
 */
export async function deleteUnusedImages(ids: string[]) {
  await query(
    `DELETE FROM images i
      WHERE (i.id = ANY($1::uuid[]) OR i.created_at < now() - interval '1 day')
       AND NOT EXISTS (
         SELECT 1 FROM posts p
          WHERE p.content LIKE '%' || i.id::text || '%'
             OR p.cover_image LIKE '%' || i.id::text || '%')`,
    [ids],
  );
}
