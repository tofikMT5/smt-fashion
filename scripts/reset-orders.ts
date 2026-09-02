import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { orders, users } from "../src/db/schema";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool, { schema });

async function main() {
  console.log("Resetting all fake orders and customers...");

  // Delete all orders
  const deletedOrders = await db.delete(orders).returning();
  console.log(`✓ Deleted ${deletedOrders.length} orders`);

  // Delete all customers (keep the admin)
  const deletedUsers = await db.delete(users).where(eq(users.role, "customer")).returning();
  console.log(`✓ Deleted ${deletedUsers.length} customers`);

  console.log("Dashboard is now reset to 0!");
  await pool.end();
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
