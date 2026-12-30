import { isAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

const MAX_BYTES = 4 * 1024 * 1024; // stays under Vercel's 4.5 MB request limit

// Check the file's first bytes, not just the type the browser claims.
const SIGNATURES: { type: string; test: (b: Uint8Array) => boolean }[] = [
  { type: "image/jpeg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { type: "image/png", test: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  { type: "image/gif", test: (b) => b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 },
  {
    type: "image/webp",
    test: (b) =>
      b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
      b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50,
  },
];

export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return Response.json({ error: "Not signed in." }, { status: 401 });
  }

  let file: FormDataEntryValue | null;
  try {
    file = (await req.formData()).get("file");
  } catch {
    return Response.json({ error: "Upload failed." }, { status: 400 });
  }
  if (!(file instanceof File)) {
    return Response.json({ error: "No image received." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return Response.json({ error: "Image is over 4 MB." }, { status: 413 });
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const match = SIGNATURES.find((s) => s.test(bytes));
  if (!match) {
    return Response.json({ error: "Use a JPG, PNG, WebP or GIF image." }, { status: 415 });
  }

  const rows = await query<{ id: string }>(
    `INSERT INTO images (content_type, data, size)
     VALUES ($1, decode($2, 'base64'), $3) RETURNING id`,
    [match.type, Buffer.from(bytes).toString("base64"), bytes.length],
  );

  return Response.json({ url: `/api/images/${rows[0].id}` }, { status: 201 });
}
