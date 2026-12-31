"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import {
  FaBold,
  FaCode,
  FaHeading,
  FaImage,
  FaItalic,
  FaLink,
  FaListUl,
  FaQuoteLeft,
  FaXmark,
} from "react-icons/fa6";
import { LuArrowLeft } from "react-icons/lu";
import { savePost, type FormState } from "@/app/admin/actions";
import Markdown from "@/components/blog/Markdown";
import { slugify } from "@/lib/slug";
import type { Post } from "@/lib/posts";
import { uploadImage } from "./uploadImage";

const input =
  "w-full rounded-2xl border border-black/[0.06] bg-white px-5 text-base outline-none transition-colors focus:border-ink/30";

type Tool = {
  label: string;
  icon: typeof FaBold;
  prefix?: string;
  before?: string;
  after?: string;
  placeholder?: string;
};

const TOOLS: Tool[] = [
  { label: "Heading", icon: FaHeading, prefix: "## " },
  { label: "Bold", icon: FaBold, before: "**" },
  { label: "Italic", icon: FaItalic, before: "_" },
  { label: "Link", icon: FaLink, before: "[", after: "](https://)", placeholder: "link text" },
  { label: "Quote", icon: FaQuoteLeft, prefix: "> " },
  { label: "List", icon: FaListUl, prefix: "- " },
  { label: "Code", icon: FaCode, before: "`" },
];

const onlyImages = (files: (File | null)[]) =>
  files.filter((f): f is File => !!f && f.type.startsWith("image/"));

const filesFromItems = (items: DataTransferItemList) =>
  onlyImages(Array.from(items, (i) => (i.kind === "file" ? i.getAsFile() : null)));

function FieldError({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1.5 text-sm text-red-600">{msg}</p> : null;
}

export default function PostEditor({ post }: { post?: Post }) {
  const [state, action, pending] = useActionState<FormState, FormData>(savePost, {});
  const errors = state.fieldErrors ?? {};

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [cover, setCover] = useState(post?.coverImage ?? "");
  const [published, setPublished] = useState(post?.published ?? false);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const textarea = useRef<HTMLTextAreaElement>(null);
  const bodyFileInput = useRef<HTMLInputElement>(null);
  const coverFileInput = useRef<HTMLInputElement>(null);

  /* ---------- text helpers ---------- */

  const replaceSelection = (fn: (selected: string) => { text: string; select?: [number, number] }) => {
    const el = textarea.current;
    if (!el) {
      // Preview tab is open: append to the end instead.
      setContent((c) => c + fn("").text);
      return;
    }
    const { selectionStart: start, selectionEnd: end, value } = el;
    const { text, select } = fn(value.slice(start, end));
    setContent(value.slice(0, start) + text + value.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      const [a, b] = select ? [start + select[0], start + select[1]] : [start + text.length, start + text.length];
      el.setSelectionRange(a, b);
    });
  };

  const wrap = (before: string, after = before, placeholder = "text") =>
    replaceSelection((sel) => {
      const inner = sel || placeholder;
      return { text: before + inner + after, select: [before.length, before.length + inner.length] };
    });

  const prefixLines = (prefix: string) =>
    replaceSelection((sel) => {
      const text = (sel || "text")
        .split("\n")
        .map((l) => prefix + l)
        .join("\n");
      return { text };
    });

  const insertAtCursor = (snippet: string) => replaceSelection(() => ({ text: snippet }));

  /* ---------- uploads ---------- */

  const uploadIntoBody = async (files: FileList | File[]) => {
    setUploadError(null);
    for (const file of Array.from(files)) {
      setUploading(`Uploading ${file.name}...`);
      try {
        const url = await uploadImage(file);
        const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        insertAtCursor(`\n![${alt}](${url})\n`);
      } catch (e) {
        setUploadError((e as Error).message);
      }
    }
    setUploading(null);
  };

  const uploadCover = async (file: File) => {
    setUploadError(null);
    setUploading("Uploading cover...");
    try {
      setCover(await uploadImage(file));
    } catch (e) {
      setUploadError((e as Error).message);
    }
    setUploading(null);
  };

  const applyTool = (tool: Tool) =>
    tool.prefix ? prefixLines(tool.prefix) : wrap(tool.before!, tool.after, tool.placeholder);

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="id" value={post?.id ?? ""} />
      <input type="hidden" name="coverImage" value={cover} />
      <input type="hidden" name="content" value={content} />

      <div className="flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-start">
        <div>
          <Link href="/admin" className="flex items-center gap-1.5 text-sm text-muted hover:text-ink">
            <LuArrowLeft size={14} /> All posts
          </Link>
          <h1 className="mt-1 text-[30px] font-bold tracking-[-0.03em] text-ink max-sm:text-[26px]">
            {post ? "Edit post" : "New post"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex h-11 cursor-pointer items-center gap-3 rounded-full bg-white px-5 text-sm">
            <input
              type="checkbox"
              name="published"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="h-4 w-4 accent-[#0c0e15]"
            />
            Published
          </label>
          <button
            type="submit"
            disabled={pending || !!uploading}
            className="h-11 rounded-full bg-night px-7 text-sm font-medium text-white disabled:opacity-60"
          >
            {pending ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      {state.error && <p role="alert" className="rounded-2xl bg-red-50 px-5 py-3 text-sm text-red-700">{state.error}</p>}

      <div className="grid grid-cols-[1fr_320px] gap-6 max-md:grid-cols-1">
        {/* Main column */}
        <div className="space-y-5">
          <div>
            <input
              name="title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              placeholder="Post title"
              aria-label="Title"
              className={`${input} h-16 text-[22px] font-semibold tracking-[-0.01em]`}
            />
            <FieldError msg={errors.title} />
          </div>

          <div className="overflow-hidden rounded-[24px] border border-black/[0.06] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-3 py-2">
              <div className="flex rounded-full bg-pill p-1">
                {(["write", "preview"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`h-8 rounded-full px-4 text-sm capitalize ${tab === t ? "bg-white shadow-sm" : "text-muted"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {tab === "write" && (
                <div className="flex flex-wrap items-center gap-0.5">
                  {TOOLS.map((tool) => (
                    <button
                      key={tool.label}
                      type="button"
                      onClick={() => applyTool(tool)}
                      title={tool.label}
                      aria-label={tool.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[#55555d] hover:bg-pill hover:text-ink"
                    >
                      <tool.icon size={13} />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => bodyFileInput.current?.click()}
                    className="ml-1 flex h-9 items-center gap-2 rounded-full bg-pill px-3.5 text-sm text-ink hover:bg-[#ededed]"
                  >
                    <FaImage size={13} /> Add image
                  </button>
                  <input
                    ref={bodyFileInput}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    multiple
                    hidden
                    onChange={(e) => {
                      if (e.target.files?.length) uploadIntoBody(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </div>
              )}
            </div>

            {tab === "write" ? (
              <textarea
                ref={textarea}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onPaste={(e) => {
                  const files = filesFromItems(e.clipboardData.items);
                  if (files.length) {
                    e.preventDefault();
                    uploadIntoBody(files);
                  }
                }}
                onDrop={(e) => {
                  const files = onlyImages(Array.from(e.dataTransfer.files));
                  if (files.length) {
                    e.preventDefault();
                    uploadIntoBody(files);
                  }
                }}
                placeholder={"Write in Markdown...\n\nTip: paste or drag an image here to upload it."}
                aria-label="Content"
                className="block min-h-[520px] w-full resize-y px-6 py-5 font-mono text-[15px] leading-[1.7] outline-none"
              />
            ) : (
              <div className="min-h-[520px] px-8 py-7">
                {content.trim() ? <Markdown content={content} /> : <p className="text-muted">Nothing to preview yet.</p>}
              </div>
            )}
          </div>
          <FieldError msg={errors.content} />
          {uploading && <p className="text-sm text-muted">{uploading}</p>}
          {uploadError && <p role="alert" className="text-sm text-red-600">{uploadError}</p>}
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="rounded-[24px] bg-white p-5">
            <p className="text-sm font-medium text-ink">Cover image</p>
            {cover ? (
              <div className="relative mt-3 aspect-[370/220] overflow-hidden rounded-2xl bg-soft">
                <Image src={cover} alt="" fill unoptimized className="object-cover" />
                <button
                  type="button"
                  onClick={() => setCover("")}
                  aria-label="Remove cover"
                  className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink"
                >
                  <FaXmark size={13} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => coverFileInput.current?.click()}
                className="mt-3 flex aspect-[370/220] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-black/15 text-sm text-muted hover:border-ink/40 hover:text-ink"
              >
                <FaImage size={18} />
                Upload cover
              </button>
            )}
            <input
              ref={coverFileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) uploadCover(f);
                e.target.value = "";
              }}
            />
            {cover && (
              <button
                type="button"
                onClick={() => coverFileInput.current?.click()}
                className="mt-3 text-sm text-muted underline underline-offset-4 hover:text-ink"
              >
                Replace
              </button>
            )}
            <FieldError msg={errors.coverImage} />
          </div>

          <div className="rounded-[24px] bg-white p-5">
            <label className="text-sm font-medium text-ink" htmlFor="slug">URL slug</label>
            <div className="mt-2 flex items-center gap-1 text-sm text-muted">
              <span>/blog/</span>
              <input
                id="slug"
                name="slug"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value);
                }}
                onBlur={() => setSlug(slugify(slug))}
                className={`${input} h-10 px-3 text-sm`}
              />
            </div>
            <FieldError msg={errors.slug} />
          </div>

          <div className="rounded-[24px] bg-white p-5">
            <label className="text-sm font-medium text-ink" htmlFor="excerpt">Summary</label>
            <textarea
              id="excerpt"
              name="excerpt"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={4}
              maxLength={400}
              placeholder="One or two sentences shown on the blog list."
              className={`${input} mt-2 resize-y py-3 text-sm leading-relaxed`}
            />
            <FieldError msg={errors.excerpt} />
          </div>
        </aside>
      </div>
    </form>
  );
}
