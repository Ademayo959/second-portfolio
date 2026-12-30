const MAX_SIDE = 2000;
const MAX_BYTES = 4 * 1024 * 1024;

/** Shrinks large photos in the browser so uploads stay small and fast. */
async function shrink(file: File): Promise<Blob> {
  if (file.type === "image/gif") return file; // keep animations
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 1.5 * 1024 * 1024) {
    bitmap.close();
    return file;
  }
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.85));
  return blob ?? file;
}

/** Uploads an image and returns its URL, e.g. /api/images/<id>. */
export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("That file isn't an image.");
  const blob = await shrink(file);
  if (blob.size > MAX_BYTES) throw new Error("Image is over 4 MB, even after resizing.");

  const body = new FormData();
  body.append("file", blob, file.name);
  const res = await fetch("/api/admin/images", { method: "POST", body });
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !data.url) throw new Error(data.error ?? "Upload failed.");
  return data.url;
}
