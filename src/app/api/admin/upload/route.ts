import { NextResponse } from "next/server";
import { db } from "@/db";
import { uploadedImages } from "@/db/schema";
import { requireAdmin } from "@/lib/session";

const MAX_FILE_BYTES = 4 * 1024 * 1024;
const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const rawFiles = formData.getAll("files");
    const files = rawFiles.filter((f): f is File => f instanceof File && f.size > 0);

    if (files.length === 0) {
      return NextResponse.json({ error: "No image files provided." }, { status: 400 });
    }

    const urls: string[] = [];
    for (const file of files) {
      if (!ALLOWED_MIME.has(file.type)) {
        return NextResponse.json(
          { error: `Unsupported file type for "${file.name}". Use JPG, PNG, WebP, or AVIF.` },
          { status: 400 },
        );
      }
      if (file.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: `"${file.name}" exceeds 4 MB limit.` },
          { status: 400 },
        );
      }

      const buf = Buffer.from(await file.arrayBuffer());
      const [inserted] = await db
        .insert(uploadedImages)
        .values({
          filename: file.name.slice(0, 120),
          mimeType: file.type,
          data: buf.toString("base64"),
          sizeBytes: buf.length,
        })
        .returning({ id: uploadedImages.id });

      urls.push(`/api/images/${inserted.id}`);
    }

    return NextResponse.json({ ok: true, urls });
  } catch (e) {
    console.error("Image upload error:", e);
    return NextResponse.json(
      { error: "Could not upload image(s). Please try again." },
      { status: 500 },
    );
  }
}
