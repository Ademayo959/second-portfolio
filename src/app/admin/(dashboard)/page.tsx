import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { FaPen } from "react-icons/fa6";
import DeletePostButton from "@/components/admin/DeletePostButton";
import { requireAdmin } from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { getAllPostsForAdmin } from "@/lib/posts";

export default function AdminHome(props: PageProps<"/admin">) {
  return (
    <>
      <h1 className="text-[34px] font-bold tracking-[-0.03em] text-ink max-sm:text-[28px]">Posts</h1>
      <Suspense fallback={<p className="mt-8 text-muted">Loading posts...</p>}>
        <PostList searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}

async function PostList({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  // Auth first: it also makes this render per request instead of at build time.
  await requireAdmin();
  if (!isDbConfigured()) {
    return (
      <p className="mt-8 rounded-2xl bg-tint-orange p-5 text-[15px]">
        DATABASE_URL is not set. Add it to <code>.env.local</code>, run <code>npm run db:setup</code>, then restart the dev server.
      </p>
    );
  }

  const posts = await getAllPostsForAdmin();
  const params = await searchParams;
  const notice = params.saved ? "Post saved." : params.deleted ? "Post deleted." : null;

  return (
    <>
      {notice && (
        <p role="status" className="mt-6 rounded-2xl bg-tint-green px-5 py-3 text-[15px] text-ink">
          {notice}
        </p>
      )}

      {posts.length === 0 ? (
        <div className="mt-8 rounded-[28px] bg-white p-10 text-center">
          <p className="text-muted">No posts yet.</p>
          <Link href="/admin/new" className="mt-4 inline-flex h-11 items-center rounded-full bg-night px-6 text-sm font-medium text-white">
            Write your first post
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {posts.map((post) => (
            <li key={post.id} className="flex items-center gap-5 rounded-3xl bg-white p-4 pr-5 max-sm:flex-wrap max-sm:gap-3">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-soft">
                {post.coverImage && (
                  <Image src={post.coverImage} alt="" fill unoptimized className="object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      post.published ? "bg-tint-green text-[#127a3e]" : "bg-pill text-muted"
                    }`}
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                  <span className="text-xs text-muted">
                    Updated {new Date(post.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </div>
                <h2 className="mt-1.5 truncate text-[17px] font-semibold text-ink">{post.title}</h2>
                <p className="truncate text-sm text-muted">/blog/{post.slug}</p>
              </div>
              <div className="flex items-center gap-2">
                {post.published && (
                  <a
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="h-10 rounded-full px-4 text-sm leading-10 text-[#55555d] hover:bg-pill"
                  >
                    View
                  </a>
                )}
                <Link
                  href={`/admin/${post.id}/edit`}
                  className="flex h-10 items-center gap-2 rounded-full bg-pill px-4 text-sm text-ink hover:bg-[#ededed]"
                >
                  <FaPen size={11} /> Edit
                </Link>
                <DeletePostButton id={post.id} title={post.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
