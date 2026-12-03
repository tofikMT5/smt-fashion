import { eq } from "drizzle-orm";
import { db } from "@/db";
import { uploadedImages } from "@/db/schema";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return new Response("Not found", { status: 404 });
  }

  const [img] = await db
    .select({
      mimeType: uploadedImages.mimeType,
      data: uploadedImages.data,
    })
    .from(uploadedImages)
    .where(eq(uploadedImages.id, numId));

  if (!img) {
    return new Response("Not found", { status: 404 });
  }

  const buf = Buffer.from(img.data, "base64");
  return new Response(buf, {
    status: 200,
    headers: {
      "Content-Type": img.mimeType,
      "Content-Length": String(buf.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
