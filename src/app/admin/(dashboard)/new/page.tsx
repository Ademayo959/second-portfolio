import { Suspense } from "react";
import PostEditor from "@/components/admin/PostEditor";
import { requireAdmin } from "@/lib/auth";

export default function NewPostPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <Guarded />
    </Suspense>
  );
}

async function Guarded() {
  await requireAdmin();
  return <PostEditor />;
}
