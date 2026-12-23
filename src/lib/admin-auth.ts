import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

const SESSION_COOKIE = "stayworth_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8;

type AdminSession = {
  email: string;
  expiresAt: number;
};

function getAdminConfig() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;

  if (!email || !password || password.length < 16 || !sessionSecret || sessionSecret.length < 32) {
    return null;
  }

  return { email, password, sessionSecret };
}

export function isAdminAuthConfigured() {
  return getAdminConfig() !== null;
}

function constantTimeEqual(left: string, right: string) {
  const leftDigest = createHash("sha256").update(left).digest();
  const rightDigest = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export function verifyAdminCredentials(email: string, password: string) {
  const config = getAdminConfig();
  if (!config) return false;

  return (
    constantTimeEqual(email.trim().toLowerCase(), config.email) &&
    constantTimeEqual(password, config.password)
  );
}

function signSession(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export async function createAdminSession() {
  const config = getAdminConfig();
  if (!config) {
    throw new Error("Admin authentication is not configured.");
  }

  const session: AdminSession = {
    email: config.email,
    expiresAt: Date.now() + SESSION_TTL_SECONDS * 1000,
  };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  const value = `${payload}.${signSession(payload, config.sessionSecret)}`;
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function getAdminSession(): Promise<AdminSession | null> {
  await connection();

  const config = getAdminConfig();
  if (!config) return null;

  const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!cookie || cookie.length > 2048) return null;

  const [payload, signature, extra] = cookie.split(".");
  if (!payload || !signature || extra !== undefined) return null;

  const expected = Buffer.from(signSession(payload, config.sessionSecret), "base64url");
  const supplied = Buffer.from(signature, "base64url");
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return null;

  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as Partial<AdminSession>;

    if (
      typeof session.email !== "string" ||
      !constantTimeEqual(session.email, config.email) ||
      typeof session.expiresAt !== "number" ||
      session.expiresAt <= Date.now()
    ) {
      return null;
    }

    return { email: session.email, expiresAt: session.expiresAt };
  } catch {
    return null;
  }
}

export async function deleteAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: 0,
  });
}
