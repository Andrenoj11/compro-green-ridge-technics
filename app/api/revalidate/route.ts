import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

// Called by the CMS after content is published: POST with "Authorization: Bearer <REVALIDATE_SECRET>".
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || secret.length < 16) return Response.json({ error: "Revalidation is not configured." }, { status: 404 });
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  // expire: 0 makes the next visit fetch fresh content, so editors see their change right away.
  revalidateTag("cms", { expire: 0 });
  return Response.json({ revalidated: true, at: new Date().toISOString() });
}
