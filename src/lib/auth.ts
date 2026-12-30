import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isDbConfigured, query } from "./db";

const COOKIE = "admin_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7; // 7 days
const MAX_FAILURES = 5;
const LOCK_MINUTES = 15;

function password() {
  return process.env.ADMIN_PASSWORD ?? "";
}

export function isAdminConfigured() {
  return password().length > 0;
}

// The signing key is derived from the password, so changing
// ADMIN_PASSWORD invalidates every existing session.
function signingKey() {
  return createHash("sha256").update(`admin-session-v1:${password()}`).digest();
}

function sign(expiresAt: number) {
  return createHmac("sha256", signingKey()).update(`admin:${expiresAt}`).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export async function isAdmin(): Promise<boolean> {
  // Wait for the real request: the expiry check below reads the clock,
  // and auth must never be baked into a prerendered page.
  await connection();
  const value = (await cookies()).get(COOKIE)?.value;
  if (!isAdminConfigured() || !value) return false;
  const [exp, sig] = value.split(".");
  const expiresAt = Number(exp);
  if (!Number.isFinite(expiresAt) || !sig) return false;
  if (expiresAt * 1000 < Date.now()) return false;
  return safeEqual(sig, sign(expiresAt));
}

/** Use at the top of every admin page, action and route handler. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function startSession() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  (await cookies()).set(COOKIE, `${expiresAt}.${sign(expiresAt)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/* ---------------- login attempts ---------------- */

async function clientKey() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  return `ip:${ip}`;
}

/** Returns minutes left on a lockout, or 0 if the caller may try. */
async function lockedMinutes(key: string) {
  if (!isDbConfigured()) return 0;
  const rows = await query<{ failures: number; mins_left: number }>(
    `SELECT failures,
            CEIL(EXTRACT(EPOCH FROM (first_failed_at + make_interval(mins => $2) - now())) / 60)::int AS mins_left
       FROM admin_login_attempts WHERE key = $1`,
    [key, LOCK_MINUTES],
  );
  const row = rows[0];
  if (!row || row.mins_left <= 0) return 0;
  return row.failures >= MAX_FAILURES ? row.mins_left : 0;
}

async function recordFailure(key: string) {
  if (!isDbConfigured()) return;
  await query(
    `INSERT INTO admin_login_attempts (key, failures, first_failed_at)
     VALUES ($1, 1, now())
     ON CONFLICT (key) DO UPDATE SET
       failures = CASE WHEN admin_login_attempts.first_failed_at < now() - make_interval(mins => $2)
                       THEN 1 ELSE admin_login_attempts.failures + 1 END,
       first_failed_at = CASE WHEN admin_login_attempts.first_failed_at < now() - make_interval(mins => $2)
                       THEN now() ELSE admin_login_attempts.first_failed_at END`,
    [key, LOCK_MINUTES],
  );
}

async function clearFailures(key: string) {
  if (!isDbConfigured()) return;
  await query(`DELETE FROM admin_login_attempts WHERE key = $1`, [key]);
}

export async function checkPassword(
  attempt: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isAdminConfigured()) {
    return { ok: false, error: "ADMIN_PASSWORD is not set in your environment." };
  }
  const key = await clientKey();
  const mins = await lockedMinutes(key);
  if (mins > 0) {
    return { ok: false, error: `Too many attempts. Try again in ${mins} minute${mins === 1 ? "" : "s"}.` };
  }
  if (attempt && safeEqual(attempt, password())) {
    await clearFailures(key);
    return { ok: true };
  }
  await recordFailure(key);
  await new Promise((r) => setTimeout(r, 600)); // slow down guessing
  return { ok: false, error: "Wrong password." };
}
