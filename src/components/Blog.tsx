import { blogCta, posts as fallbackPosts } from "@/data/portfolio";
import { getPublishedPosts, readTime } from "@/lib/posts";
import PostCard, { type PostCardData } from "./blog/PostCard";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";

export default async function Blog() {
  const posts = await getPublishedPosts(3);

  // Until the first post is published, show the placeholder from portfolio.tsx.
  const cards: PostCardData[] = posts.length
    ? posts.map((p) => ({
        title: p.title,
        image: p.coverImage,
        href: `/blog/${p.slug}`,
        readTime: readTime(p.content),
      }))
    : fallbackPosts.map((p) => ({ ...p, external: true }));

  const cta = posts.length ? { href: "/blog", external: false } : { href: blogCta.href, external: true };

  return (
    <section id="blog" className="bg-white py-[120px] max-md:py-20 max-sm:py-16">
      <Container>
        <SectionHeading title="Blog & Thoughts" subtitle="Ideas, insights, and lessons worth sharing." />

        <ul className="mt-[70px] grid grid-cols-3 gap-6 max-md:grid-cols-2 max-sm:mt-10 max-sm:grid-cols-1">
          {cards.map((post) => (
            <PostCard key={post.href + post.title} post={post} />
          ))}
        </ul>

        <div className="mt-14 flex justify-center">
          <a
            href={cta.href}
            {...(cta.external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="inline-flex h-[50px] items-center justify-center rounded-full border border-black/[0.06] bg-white px-6 text-[15px] font-medium text-ink transition-shadow hover:shadow-[0_4px_14px_rgba(16,24,40,0.08)]"
          >
            {blogCta.label}
          </a>
        </div>
      </Container>
    </section>
  );
}
