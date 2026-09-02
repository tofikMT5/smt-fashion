import { NextResponse } from "next/server";
import { createSession } from "@/lib/session";
import { db } from "@/db";
import { users } from "@/db/schema";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const phone = String(body.phone ?? "").trim();
    const password = String(body.password ?? "");

    if (!name || !email || password.length < 6) {
      return NextResponse.json(
        { error: "Please fill all fields. Password must be 6+ characters." },
        { status: 400 },
      );
    }

    // For Demo: Insert into global memory to get a real ID
    const [user] = await db
      .insert(users)
      .values({ 
        name, 
        email, 
        phone, 
        role: "customer",
        passwordHash: await bcrypt.hash(password, 10) 
      })
      .returning();

    await createSession({
      uid: user.id,
      role: "customer",
      name: user.name,
      email: user.email,
      phone: user.phone,
    });

    return NextResponse.json({ ok: true, role: "customer" });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
