import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

export const SESSION_COOKIE = "smt_session";

const secret = new TextEncoder().encode(
  process.env.AUTH_SECRET || "smt-fashion-local-dev-secret-change-in-production",
);

export type SessionUser = {
  uid: number;
  role: "customer" | "admin";
  name: string;
  email: string;
  phone?: string;
};

export async function createSession(user: SessionUser) {
  const token = await new SignJWT({ ...user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret);

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return {
      uid: Number(payload.uid),
      role: payload.role === "admin" ? "admin" : "customer",
      name: String(payload.name ?? ""),
      email: String(payload.email ?? ""),
      phone: payload.phone ? String(payload.phone) : undefined,
    };
  } catch {
    return null;
  }
}

export async function destroySession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export const hashPassword = (password: string) => bcrypt.hash(password, 10);

export const verifyPassword = (password: string, hash: string) =>
  bcrypt.compare(password, hash);

/** Returns the admin session or null — use for guarding admin APIs */
export async function requireAdmin(): Promise<SessionUser | null> {
  const session = await getSession();
  return session && session.role === "admin" ? session : null;
}
