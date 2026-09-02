import fs from "fs";
import path from "path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "../src/db/schema";
import { products, users, orders } from "../src/db/schema";

const PRODUCT_DATA = [
  {
    slug: "ivory-linen-coord-set",
    name: "Ivory Linen Co-ord Set",
    description: "Our signature two-piece in breathable European flax.",
    details: ["100% washed European flax linen", "Relaxed camp-collar shirt"],
    category: "co-ord-sets",
    price: 2899,
    compareAtPrice: 3999,
    image: "/images/products/ivory-coord-set.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "Bestseller",
    featured: true,
    unitsSold: 86,
  },
  {
    slug: "noir-knit-coord-set",
    name: "Noir Knit Co-ord Set",
    description: "Heavyweight knit tee with matching tailored joggers.",
    details: ["380 GSM combed cotton knit", "Ribbed collar"],
    category: "co-ord-sets",
    price: 2599,
    compareAtPrice: 3499,
    image: "/images/products/black-coord-set.jpg",
    sizes: ["S", "M", "L", "XL"],
    badge: "New",
    featured: true,
    unitsSold: 64,
  }
];

const CUSTOMERS = [
  { name: "Aarav Mehta", email: "aarav.mehta@gmail.com", phone: "9822011234" },
  { name: "Rohan Khanna", email: "rohan.khanna@yahoo.in", phone: "9811455662" },
];

async function main() {
  console.log("Starting PGLite init...");
  const client = new PGlite('./.pglite-data');
  await client.waitReady;
  const db = drizzle(client, { schema });

  const sqlPath = path.join(process.cwd(), 'drizzle', '0000_hard_black_bird.sql');
  const sql = fs.readFileSync(sqlPath, 'utf-8');
  
  console.log("Running migrations...");
  await client.exec(sql);

  console.log("Inserting seed data...");
  await db.insert(products).values(PRODUCT_DATA).onConflictDoNothing();
  await db.insert(users).values(CUSTOMERS.map(c => ({ ...c, passwordHash: 'mock' }))).onConflictDoNothing();

  console.log("Done!");
  process.exit(0);
}

main().catch(console.error);
