import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const sessionLifetime = 8 * 60 * 60;
export const sessionCookieName = "sockh_admin";

function password() {
  const value = process.env.ADMIN_PASSWORD;
  return value && value.length >= 20 ? value : null;
}

export function isAdminConfigured() {
  return password() !== null;
}

function hash(text) {
  return createHash("sha256").update(text).digest();
}

export function verifyPassword(candidate) {
  const secret = password();
  if (!secret || typeof candidate !== "string" || candidate.length > 512) return false;
  return timingSafeEqual(hash(candidate), hash(secret));
}

function signature(value, secret) {
  return createHmac("sha256", secret).update(`sockh-admin-session:${value}`).digest("base64url");
}

export function createSession() {
  const secret = password();
  if (!secret) throw new Error("Admin login is not configured.");
  const expires = Math.floor(Date.now() / 1_000) + sessionLifetime;
  return `${expires}.${signature(expires, secret)}`;
}

export function verifySession(token) {
  const secret = password();
  if (!secret || typeof token !== "string" || !/^\d{1,12}\.[A-Za-z0-9_-]{43}$/.test(token)) return false;
  const [expires, provided] = token.split(".");
  if (Number(expires) <= Math.floor(Date.now() / 1_000)) return false;
  return timingSafeEqual(Buffer.from(provided), Buffer.from(signature(expires, secret)));
}

export function loginBucket(client) {
  return hash(client).toString("hex");
}
