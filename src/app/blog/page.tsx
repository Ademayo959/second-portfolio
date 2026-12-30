import type { Metadata } from "next";
import BlogHeader from "@/components/blog/BlogHeader";
import PostCard from "@/components/blog/PostCard";
import Footer from "@/components/footer/Footer";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getPublishedPosts, readTime } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog | Oluwamayowa Adeleye",
  description: "Ideas, insights, and lessons worth sharing.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <BlogHeader />
      <main className="bg-white pt-16 pb-[120px] max-md:pt-10 max-md:pb-20">
        <Container>
          <SectionHeading title="Blog & Thoughts" subtitle="Ideas, insights, and lessons worth sharing." />
          {posts.length === 0 ? (
            <p className="mt-16 text-center text-muted">No posts yet. Check back soon.</p>
          ) : (
            <ul className="mt-[70px] grid grid-cols-3 gap-6 max-md:grid-cols-2 max-sm:mt-10 max-sm:grid-cols-1">
              {posts.map((p) => (
                <PostCard
                  key={p.id}
                  post={{ title: p.title, image: p.coverImage, href: `/blog/${p.slug}`, readTime: readTime(p.content) }}
                />
              ))}
            </ul>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
