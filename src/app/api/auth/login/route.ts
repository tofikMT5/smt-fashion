import { NextResponse } from "next/server";
import { createSession } from "@/lib/session";
import { db } from "@/db";
import { users } from "@/db/schema";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim().toLowerCase();
    
    // For Demo: Admin login bypass
    const isAdmin = email.includes("admin");
    
    let targetUid = isAdmin ? 99 : 1;
    let targetName = isAdmin ? "Admin User" : "Demo Customer";
    let targetPhone = undefined;

    if (!isAdmin) {
      // Find the user from mock DB to preserve their signup data
      const allUsers = await db.select().from(users);
      const found = allUsers.find((u: any) => u.email === email);
      if (found) {
        targetUid = found.id;
        targetName = found.name;
        targetPhone = found.phone;
      }
    }
    
    await createSession({
      uid: targetUid,
      role: isAdmin ? "admin" : "customer",
      name: targetName,
      email: email || "customer@demo.com",
      phone: targetPhone,
    });

    return NextResponse.json({ ok: true, role: isAdmin ? "admin" : "customer" });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
