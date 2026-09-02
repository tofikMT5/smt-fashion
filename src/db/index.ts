import * as schema from "./schema";

const INITIAL_PRODUCT_DATA = [
  {
    id: 1,
    slug: "ivory-linen-coord-set",
    name: "Ivory Linen Co-ord Set",
    description: "Our signature two-piece in breathable European flax — the shirt and trouser are cut together so they drape as one. One decision, full outfit.",
    details: ["100% washed European flax linen — 180 GSM", "Relaxed camp-collar shirt + straight-fit trouser", "Natural corozo nut buttons", "Pre-shrunk & bio-washed for zero surprises", "Upper + lower shipped as one set"],
    category: "co-ord-sets",
    price: 2899,
    compareAtPrice: 3999,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [],
    badge: "Bestseller",
    featured: true,
    inStock: true,
    unitsSold: 86,
    createdAt: new Date(),
  },
  {
    id: 2,
    slug: "noir-knit-coord-set",
    name: "Noir Knit Co-ord Set",
    description: "Heavyweight knit tee with matching tailored joggers. All black everything — airport to dinner without a costume change.",
    details: ["380 GSM combed cotton knit", "Ribbed collar that refuses to sag", "Tapered trouser with hidden drawstring", "Colourfast jet black — washed twice", "Upper + lower shipped as one set"],
    category: "co-ord-sets",
    price: 2599,
    compareAtPrice: 3499,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: [],
    badge: "New",
    featured: true,
    inStock: true,
    unitsSold: 64,
    createdAt: new Date(),
  },
  {
    id: 3,
    slug: "sage-utility-overshirt",
    name: "Sage Utility Overshirt",
    description: "A shirt-jacket hybrid in brushed cotton twill. Throw it over a tee, button it up for dinner — it does both jobs quietly well.",
    details: ["Brushed cotton twill — 240 GSM", "Twin chest flap pockets", "Corozo buttons, reinforced placket", "Garment-dyed sage — gets better with age"],
    category: "uppers",
    price: 1799,
    compareAtPrice: 2499,
    image: "https://images.unsplash.com/photo-1434389670869-c8873cb58c85?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [],
    badge: null,
    featured: false,
    inStock: true,
    unitsSold: 41,
    createdAt: new Date(),
  },
  {
    id: 4,
    slug: "everyday-heavyweight-tee-white",
    name: "Everyday Heavyweight Tee — White",
    description: "The white tee, taken seriously. Dense 240 GSM jersey with a dropped shoulder and a collar that keeps its line wash after wash.",
    details: ["240 GSM dense cotton jersey", "Dropped shoulder, boxy fit", "Thick ribbed collar — no bacon neck", "Bio-washed, zero transparency"],
    category: "uppers",
    price: 899,
    compareAtPrice: 1299,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [],
    badge: null,
    featured: false,
    inStock: true,
    unitsSold: 132,
    createdAt: new Date(),
  },
  {
    id: 5,
    slug: "charcoal-tapered-joggers",
    name: "Charcoal Tapered Joggers",
    description: "Tailored enough for a cafe meeting, soft enough for the sofa. Brushed-back cotton with a clean cuffed finish.",
    details: ["Brushed-back loopback cotton — 320 GSM", "Tapered leg with clean cuff", "Flat drawstring, metal tips", "Two deep pockets + hidden phone pocket"],
    category: "lowers",
    price: 1299,
    compareAtPrice: 1899,
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: [],
    badge: null,
    featured: true,
    inStock: true,
    unitsSold: 97,
    createdAt: new Date(),
  },
  {
    id: 6,
    slug: "sand-linen-resort-shirt",
    name: "Sand Linen Resort Shirt",
    description: "Sun-bleached sand linen with a relaxed camp collar. Wears like a sea breeze, even when there isn't one.",
    details: ["Airy open-weave linen — 150 GSM", "Camp collar, straight hem", "Pearl-effect buttons", "Garment washed for softness"],
    category: "uppers",
    price: 1499,
    compareAtPrice: 2199,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ce3?w=800&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: [],
    badge: null,
    featured: true,
    inStock: true,
    unitsSold: 58,
    createdAt: new Date(),
  },
  {
    id: 7,
    slug: "dusty-rose-oversized-hoodie",
    name: "Dusty Rose Oversized Hoodie",
    description: "A muted rose that reads premium, not pink. Oversized drop-shoulder cut in plush loopback fleece.",
    details: ["400 GSM loopback fleece", "Oversized drop-shoulder silhouette", "Double-layer hood, tonal drawcords", "Enzyme washed — buttery hand feel"],
    category: "uppers",
    price: 1699,
    compareAtPrice: 2299,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [],
    badge: "Limited",
    featured: false,
    inStock: true,
    unitsSold: 73,
    createdAt: new Date(),
  },
  {
    id: 8,
    slug: "midnight-waffle-polo",
    name: "Midnight Waffle Knit Polo",
    description: "A knitted polo with a waffle texture you have to touch. Navy, knitted collar, zero logos — the quiet power move.",
    details: ["Waffle-knit cotton — breathable structure", "Knitted ribbed collar & cuffs", "Two-button placket, mother-of-pearl buttons", "Deep navy, reactive dyed"],
    category: "uppers",
    price: 1399,
    compareAtPrice: 1999,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: [],
    badge: null,
    featured: false,
    inStock: true,
    unitsSold: 36,
    createdAt: new Date(),
  },
  {
    id: 9,
    slug: "indigo-denim-trucker",
    name: "Indigo Denim Trucker Jacket",
    description: "Our take on the forever jacket. Mid-wash indigo denim, broken-in from day one, cut to layer over everything you own.",
    details: ["13 oz ring-spun denim", "Stone-washed mid indigo", "Antique copper hardware", "Two chest + two hand pockets"],
    category: "uppers",
    price: 2199,
    compareAtPrice: 2999,
    image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=800&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [],
    badge: "New",
    featured: false,
    inStock: true,
    unitsSold: 29,
    createdAt: new Date(),
  }
];

const globalForDb = globalThis as unknown as { _ORDER_DATA: any[], _USER_DATA: any[], _PRODUCT_DATA: any[] };

if (!globalForDb._PRODUCT_DATA) {
  globalForDb._PRODUCT_DATA = INITIAL_PRODUCT_DATA;
}
const PRODUCT_DATA = globalForDb._PRODUCT_DATA;

if (!globalForDb._USER_DATA) {
  globalForDb._USER_DATA = [
    { id: 1, name: "Aarav Mehta", email: "aarav.mehta@gmail.com", phone: "9822011234", role: "customer", passwordHash: "x", createdAt: new Date() },
    { id: 2, name: "Rohan Khanna", email: "rohan.khanna@yahoo.in", phone: "9811455662", role: "customer", passwordHash: "x", createdAt: new Date() },
  ];
}
const USER_DATA = globalForDb._USER_DATA;


if (!globalForDb._ORDER_DATA) {
  globalForDb._ORDER_DATA = [
    {
      id: 1,
      orderNumber: "ORD-1001",
      userId: 1,
      status: "pending",
      customerName: "Aarav Mehta",
      phone: "9822011234",
      address: "123 Street",
      city: "Mumbai",
      state: "MH",
      pincode: "400001",
      items: [],
      subtotal: 2899,
      shipping: 0,
      total: 2899,
      createdAt: new Date()
    }
  ];
}
const ORDER_DATA = globalForDb._ORDER_DATA;

function createChainableMock(data: any[]) {
  const chain: any = {
    orderBy: () => chain,
    where: () => chain,
    limit: () => chain,
    offset: () => chain,
    leftJoin: () => chain,
    then: (resolve: any) => resolve(data),
    catch: (reject: any) => {}
  };
  return chain;
}

export const db = {
  select: () => ({
    from: (table: any) => {
      if (table === schema.products) return createChainableMock(PRODUCT_DATA);
      if (table === schema.orders) return createChainableMock(ORDER_DATA);
      if (table === schema.users) return createChainableMock(USER_DATA);
      return createChainableMock([]);
    }
  }),
  insert: (table: any) => ({
    values: (data: any) => {
      const inserted = { id: Math.floor(Math.random() * 10000), ...data, createdAt: new Date() };
      if (data.orderNumber) {
        ORDER_DATA.unshift(inserted);
      } else if (data.email && !data.orderNumber) {
        USER_DATA.push(inserted);
      } else if (data.slug && data.category) {
        PRODUCT_DATA.unshift(inserted);
      }
      return {
        onConflictDoNothing: () => Promise.resolve(),
        returning: () => Promise.resolve([inserted])
      };
    }
  }),
  update: () => ({
    set: (data: any) => ({
      where: () => ({
        returning: () => Promise.resolve([{ id: 1, ...data }])
      })
    })
  }),
  delete: () => ({
    where: () => Promise.resolve()
  })
} as any;
