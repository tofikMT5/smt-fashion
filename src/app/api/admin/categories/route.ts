import { NextResponse } from "next/server";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { slugify } from "@/lib/utils";

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const b = await req.json();
    const name = String(b.name ?? "").trim();
    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    let slug = slugify(b.slug ? String(b.slug) : name);
    if (!slug) slug = `category-${Date.now()}`;
    const existing = await db.select().from(categories);
    if (existing.some((c) => c.slug === slug)) slug = `${slug}-${Date.now().toString(36)}`;

    const [category] = await db
      .insert(categories)
      .values({
        name,
        slug,
        image: String(b.image ?? "/images/products/white-tee.jpg"),
      })
      .returning();

    return NextResponse.json({ ok: true, category });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not create category." }, { status: 500 });
  }
}
