import { query } from "@/lib/db";
import { UUID } from "@/lib/posts";

/** Serves an uploaded blog image from the database. */
export async function GET(_req: Request, ctx: RouteContext<"/api/images/[id]">) {
  const { id } = await ctx.params;
  if (!UUID.test(id)) return new Response("Not found", { status: 404 });

  const rows = await query<{ content_type: string; b64: string }>(
    `SELECT content_type, encode(data, 'base64') AS b64 FROM images WHERE id = $1`,
    [id],
  );
  const row = rows[0];
  if (!row) return new Response("Not found", { status: 404 });

  const bytes = Buffer.from(row.b64.replace(/\s/g, ""), "base64");
  return new Response(bytes, {
    headers: {
      "Content-Type": row.content_type,
      "Content-Length": String(bytes.length),
      // Image ids never change content, so browsers and the CDN can keep them.
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
