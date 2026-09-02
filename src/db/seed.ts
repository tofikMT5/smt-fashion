import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import bcrypt from "bcryptjs";
import * as schema from "./schema";
import { products, users, orders, type OrderItem } from "./schema";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool, { schema });

const PRODUCT_DATA = [
  {
    slug: "ivory-linen-coord-set",
    name: "Ivory Linen Co-ord Set",
    description:
      "Our signature two-piece in breathable European flax — the shirt and trouser are cut together so they drape as one. One decision, full outfit.",
    details: [
      "100% washed European flax linen — 180 GSM",
      "Relaxed camp-collar shirt + straight-fit trouser",
      "Natural corozo nut buttons",
      "Pre-shrunk & bio-washed for zero surprises",
      "Upper + lower shipped as one set",
    ],
    category: "co-ord-sets",
    price: 2899,
    compareAtPrice: 3999,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "Bestseller",
    featured: true,
    unitsSold: 86,
  },
  {
    slug: "noir-knit-coord-set",
    name: "Noir Knit Co-ord Set",
    description:
      "Heavyweight knit tee with matching tailored joggers. All black everything — airport to dinner without a costume change.",
    details: [
      "380 GSM combed cotton knit",
      "Ribbed collar that refuses to sag",
      "Tapered trouser with hidden drawstring",
      "Colourfast jet black — washed twice",
      "Upper + lower shipped as one set",
    ],
    category: "co-ord-sets",
    price: 2599,
    compareAtPrice: 3499,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    sizes: ["S", "M", "L", "XL"],
    badge: "New",
    featured: true,
    unitsSold: 64,
  },
  {
    slug: "sage-utility-overshirt",
    name: "Sage Utility Overshirt",
    description:
      "A shirt-jacket hybrid in brushed cotton twill. Throw it over a tee, button it up for dinner — it does both jobs quietly well.",
    details: [
      "Brushed cotton twill — 240 GSM",
      "Twin chest flap pockets",
      "Corozo buttons, reinforced placket",
      "Garment-dyed sage — gets better with age",
    ],
    category: "uppers",
    price: 1799,
    compareAtPrice: 2499,
    image: "https://images.unsplash.com/photo-1434389670869-c8873cb58c85?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: null,
    featured: false,
    unitsSold: 41,
  },
  {
    slug: "everyday-heavyweight-tee-white",
    name: "Everyday Heavyweight Tee — White",
    description:
      "The white tee, taken seriously. Dense 240 GSM jersey with a dropped shoulder and a collar that keeps its line wash after wash.",
    details: [
      "240 GSM dense cotton jersey",
      "Dropped shoulder, boxy fit",
      "Thick ribbed collar — no bacon neck",
      "Bio-washed, zero transparency",
    ],
    category: "uppers",
    price: 899,
    compareAtPrice: 1299,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: null,
    featured: false,
    unitsSold: 132,
  },
  {
    slug: "charcoal-tapered-joggers",
    name: "Charcoal Tapered Joggers",
    description:
      "Tailored enough for a cafe meeting, soft enough for the sofa. Brushed-back cotton with a clean cuffed finish.",
    details: [
      "Brushed-back loopback cotton — 320 GSM",
      "Tapered leg with clean cuff",
      "Flat drawstring, metal tips",
      "Two deep pockets + hidden phone pocket",
    ],
    category: "lowers",
    price: 1299,
    compareAtPrice: 1899,
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80",
    sizes: ["S", "M", "L", "XL"],
    badge: null,
    featured: true,
    unitsSold: 97,
  },
  {
    slug: "sand-linen-resort-shirt",
    name: "Sand Linen Resort Shirt",
    description:
      "Sun-bleached sand linen with a relaxed camp collar. Wears like a sea breeze, even when there isn't one.",
    details: [
      "Airy open-weave linen — 150 GSM",
      "Camp collar, straight hem",
      "Pearl-effect buttons",
      "Garment washed for softness",
    ],
    category: "uppers",
    price: 1499,
    compareAtPrice: 2199,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ce3?w=800&q=80",
    sizes: ["S", "M", "L", "XL"],
    badge: null,
    featured: true,
    unitsSold: 58,
  },
  {
    slug: "dusty-rose-oversized-hoodie",
    name: "Dusty Rose Oversized Hoodie",
    description:
      "A muted rose that reads premium, not pink. Oversized drop-shoulder cut in plush loopback fleece.",
    details: [
      "400 GSM loopback fleece",
      "Oversized drop-shoulder silhouette",
      "Double-layer hood, tonal drawcords",
      "Enzyme washed — buttery hand feel",
    ],
    category: "uppers",
    price: 1699,
    compareAtPrice: 2299,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "Limited",
    featured: false,
    unitsSold: 73,
  },
  {
    slug: "midnight-waffle-polo",
    name: "Midnight Waffle Knit Polo",
    description:
      "A knitted polo with a waffle texture you have to touch. Navy, knitted collar, zero logos — the quiet power move.",
    details: [
      "Waffle-knit cotton — breathable structure",
      "Knitted ribbed collar & cuffs",
      "Two-button placket, mother-of-pearl buttons",
      "Deep navy, reactive dyed",
    ],
    category: "uppers",
    price: 1399,
    compareAtPrice: 1999,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80",
    sizes: ["S", "M", "L", "XL"],
    badge: null,
    featured: false,
    unitsSold: 36,
  },
  {
    slug: "indigo-denim-trucker",
    name: "Indigo Denim Trucker Jacket",
    description:
      "Our take on the forever jacket. Mid-wash indigo denim, broken-in from day one, cut to layer over everything you own.",
    details: [
      "13 oz ring-spun denim",
      "Stone-washed mid indigo",
      "Antique copper hardware",
      "Two chest + two hand pockets",
    ],
    category: "uppers",
    price: 2199,
    compareAtPrice: 2999,
    image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "New",
    featured: false,
    unitsSold: 29,
  },
];

const CUSTOMERS = [
  { name: "Aarav Mehta", email: "aarav.mehta@gmail.com", phone: "9822011234" },
  { name: "Rohan Khanna", email: "rohan.khanna@yahoo.in", phone: "9811455662" },
  { name: "Priya Sharma", email: "priya.sharma@gmail.com", phone: "9922334451" },
  { name: "Kabir Singh", email: "kabir.s@outlook.com", phone: "9733445566" },
  { name: "Ananya Iyer", email: "ananya.iyer@gmail.com", phone: "9655110099" },
  { name: "Dev Patel", email: "dev.patel@gmail.com", phone: "9422108765" },
];

const ORDER_SEED: Array<{
  customerIdx: number;
  city: string;
  state: string;
  address: string;
  pincode: string;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  daysAgo: number;
  items: Array<{ slug: string; size: string; qty: number }>;
}> = [
  { customerIdx: 0, city: "Jaipur", state: "Rajasthan", address: "B-42, Shastri Nagar, near City Mall", pincode: "302016", status: "delivered", daysAgo: 13, items: [{ slug: "ivory-linen-coord-set", size: "L", qty: 1 }] },
  { customerIdx: 1, city: "Delhi", state: "Delhi", address: "H.No 118, Lajpat Nagar II", pincode: "110024", status: "delivered", daysAgo: 12, items: [{ slug: "everyday-heavyweight-tee-white", size: "M", qty: 2 }, { slug: "charcoal-tapered-joggers", size: "M", qty: 1 }] },
  { customerIdx: 2, city: "Mumbai", state: "Maharashtra", address: "704, Sea Breeze CHS, Bandra West", pincode: "400050", status: "delivered", daysAgo: 11, items: [{ slug: "sand-linen-resort-shirt", size: "L", qty: 1 }] },
  { customerIdx: 0, city: "Jaipur", state: "Rajasthan", address: "B-42, Shastri Nagar, near City Mall", pincode: "302016", status: "shipped", daysAgo: 8, items: [{ slug: "noir-knit-coord-set", size: "L", qty: 1 }] },
  { customerIdx: 3, city: "Chandigarh", state: "Punjab", address: "SCO 22, Sector 17-C", pincode: "160017", status: "shipped", daysAgo: 6, items: [{ slug: "dusty-rose-oversized-hoodie", size: "XL", qty: 1 }, { slug: "midnight-waffle-polo", size: "L", qty: 1 }] },
  { customerIdx: 4, city: "Bengaluru", state: "Karnataka", address: "3rd Cross, HSR Layout Sector 2", pincode: "560102", status: "confirmed", daysAgo: 4, items: [{ slug: "sage-utility-overshirt", size: "M", qty: 1 }] },
  { customerIdx: 5, city: "Ahmedabad", state: "Gujarat", address: "18, Sunrise Bungalows, Satellite", pincode: "380015", status: "confirmed", daysAgo: 3, items: [{ slug: "indigo-denim-trucker", size: "L", qty: 1 }] },
  { customerIdx: 1, city: "Delhi", state: "Delhi", address: "H.No 118, Lajpat Nagar II", pincode: "110024", status: "pending", daysAgo: 1, items: [{ slug: "ivory-linen-coord-set", size: "M", qty: 1 }, { slug: "everyday-heavyweight-tee-white", size: "M", qty: 1 }] },
  { customerIdx: 4, city: "Bengaluru", state: "Karnataka", address: "3rd Cross, HSR Layout Sector 2", pincode: "560102", status: "pending", daysAgo: 0, items: [{ slug: "charcoal-tapered-joggers", size: "L", qty: 1 }] },
  { customerIdx: 2, city: "Mumbai", state: "Maharashtra", address: "704, Sea Breeze CHS, Bandra West", pincode: "400050", status: "cancelled", daysAgo: 9, items: [{ slug: "midnight-waffle-polo", size: "S", qty: 1 }] },
];

async function main() {
  console.log("Seeding SMT FASHION database…");

  // wipe existing (dev seed)
  await db.delete(orders);
  await db.delete(products);
  await db.delete(users);

  // super admin
  const adminEmail = process.env.ADMIN_EMAIL || "owner@smtfashion.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "SMT@Fashion2026";
  await db.insert(users).values({
    name: "Store Owner",
    email: adminEmail,
    phone: "8529201446",
    passwordHash: await bcrypt.hash(adminPassword, 10),
    role: "admin",
  });
  console.log(`✓ Admin: ${adminEmail} / ${adminPassword}`);

  // products
  const inserted = await db.insert(products).values(PRODUCT_DATA).returning();
  console.log(`✓ ${inserted.length} products`);
  const bySlug = new Map(inserted.map((p) => [p.slug, p]));

  // customers
  const customersInserted = [];
  for (const c of CUSTOMERS) {
    const [u] = await db
      .insert(users)
      .values({
        name: c.name,
        email: c.email,
        phone: c.phone,
        passwordHash: await bcrypt.hash("demo1234", 10),
        role: "customer",
      })
      .returning();
    customersInserted.push(u);
  }
  console.log(`✓ ${customersInserted.length} demo customers`);

  // orders
  let n = 0;
  for (const o of ORDER_SEED) {
    const user = customersInserted[o.customerIdx];
    const items: OrderItem[] = o.items.map((i) => {
      const p = bySlug.get(i.slug)!;
      return {
        productId: p.id,
        name: p.name,
        image: p.image,
        size: i.size,
        qty: i.qty,
        price: p.price,
      };
    });
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - o.daysAgo);
    createdAt.setHours(11 + (n % 8), (n * 17) % 60, 0, 0);

    await db.insert(orders).values({
      orderNumber: `SMT-${(1000 + n * 7).toString(36).toUpperCase()}${String.fromCharCode(65 + n)}`,
      userId: user.id,
      status: o.status,
      customerName: user.name,
      phone: user.phone,
      address: o.address,
      city: o.city,
      state: o.state,
      pincode: o.pincode,
      items,
      subtotal,
      shipping: 0,
      total: subtotal,
      createdAt,
    });
    n++;
  }
  console.log(`✓ ${n} demo orders`);
  console.log("Done.");
  await pool.end();
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
