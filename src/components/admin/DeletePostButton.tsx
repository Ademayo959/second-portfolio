"use client";

import { useFormStatus } from "react-dom";
import { FaTrash } from "react-icons/fa6";
import { deletePost } from "@/app/admin/actions";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label="Delete post"
      className="flex h-10 items-center gap-2 rounded-full px-4 text-sm text-red-600 hover:bg-red-50 disabled:opacity-60"
    >
      <FaTrash size={11} /> {pending ? "Deleting..." : "Delete"}
    </button>
  );
}

export default function DeletePostButton({ id, title }: { id: string; title: string }) {
  return (
    <form
      action={deletePost}
      onSubmit={(e) => {
        if (!confirm(`Delete "${title}"? This can't be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Submit />
    </form>
  );
}
