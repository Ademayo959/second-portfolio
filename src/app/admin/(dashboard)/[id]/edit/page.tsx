import { notFound } from "next/navigation";
import { Suspense } from "react";
import PostEditor from "@/components/admin/PostEditor";
import { getPostForAdmin } from "@/lib/posts";

export default function EditPostPage(props: PageProps<"/admin/[id]/edit">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading post...</p>}>
      <EditLoader params={props.params} />
    </Suspense>
  );
}

async function EditLoader({ params }: { params: PageProps<"/admin/[id]/edit">["params"] }) {
  const { id } = await params;
  const post = await getPostForAdmin(id);
  if (!post) notFound();
  return <PostEditor post={post} />;
}
