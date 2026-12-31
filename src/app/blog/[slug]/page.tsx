import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BlogHeader from "@/components/blog/BlogHeader";
import Markdown from "@/components/blog/Markdown";
import Footer from "@/components/footer/Footer";
import { getPublishedPostBySlug, readTime } from "@/lib/posts";

type Props = PageProps<"/blog/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: `${post.title} | Olúwàmâyõwá's Blog`,
    description: post.excerpt || undefined,
    openGraph: post.coverImage ? { images: [post.coverImage] } : undefined,
  };
}

export default function PostPage({ params }: Props) {
  return (
    <>
      <BlogHeader back={{ href: "/blog", label: "All posts" }} />
      <main className="bg-white pt-12 pb-[120px] max-md:pt-8 max-md:pb-20">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Article params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function Article({ params }: { params: Props["params"] }) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : null;

  return (
    <article className="mx-auto max-w-[760px] px-5">
      <p className="flex items-center justify-center gap-3 text-[15px] text-muted">
        {date && <time dateTime={post.publishedAt!}>{date}</time>}
        <span className="h-1 w-1 rounded-full bg-muted" />
        {readTime(post.content)}
      </p>
      <h1 className="mt-4 text-center text-[52px] leading-[1.08] font-bold tracking-[-0.035em] text-ink max-md:text-[40px] max-sm:text-[32px]">
        {post.title}
      </h1>
      {post.excerpt && (
        <p className="mx-auto mt-5 max-w-[600px] text-center text-lg leading-[1.5] text-muted max-sm:text-base">
          {post.excerpt}
        </p>
      )}
      {post.coverImage && (
        <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[28px] bg-soft max-sm:mt-8 max-sm:rounded-2xl">
          <Image
            src={post.coverImage}
            alt=""
            fill
            unoptimized={post.coverImage.startsWith("/api/")}
            sizes="760px"
            className="object-cover"
            preload
          />
        </div>
      )}
      <div className="mt-12 max-sm:mt-8">
        <Markdown content={post.content} />
      </div>
    </article>
  );
}
