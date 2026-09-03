import { db } from "../src/db/index";
import { categories } from "../src/db/schema";
import { eq } from "drizzle-orm";

async function run() {
  const defaults = [
    {
      slug: "co-ord-sets",
      name: "Co-ord Sets",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&h=200&fit=crop",
    },
    {
      slug: "uppers",
      name: "Uppers",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ce3?w=200&h=200&fit=crop",
    },
    {
      slug: "lowers",
      name: "Lowers",
      image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=200&h=200&fit=crop",
    },
  ];

  for (const c of defaults) {
    const existing = await db.select().from(categories).where(eq(categories.slug, c.slug));
    if (existing.length === 0) {
      await db.insert(categories).values(c);
      console.log(`Seeded category: ${c.name}`);
    }
  }
  console.log("Done");
}

run();
