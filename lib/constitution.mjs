import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

const directory = join(process.cwd(), ".data");
const localFile = join(directory, "constitution.json");
const documentKey = "sockh:constitution";
const emptyDocument = Object.freeze({ body: "", revision: "", updatedAt: null });
const localAttempts = new Map();
export const bodyLimit = 100_000;

export function storageMode() {
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token, VERCEL } = process.env;
  if (url && token) return "redis";
  if (url || token || VERCEL === "1") return "missing";
  return "local";
}

async function redis(command) {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error("Redis request failed.");
  const data = await response.json();
  if (data.error) throw new Error("Redis command failed.");
  return data.result;
}

function readLocal() {
  try {
    return JSON.parse(readFileSync(localFile, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return emptyDocument;
    throw error;
  }
}

export async function getConstitution() {
  const mode = storageMode();
  if (mode === "missing") return emptyDocument;
  if (mode === "local") return readLocal();
  const value = await redis(["GET", documentKey]);
  return value === null ? emptyDocument : JSON.parse(value);
}

const compareAndSet = `
local current = redis.call("GET", KEYS[1])
local revision = ""
if current then revision = cjson.decode(current).revision end
if revision ~= ARGV[1] then return 0 end
redis.call("SET", KEYS[1], ARGV[2])
return 1
`;

export async function saveConstitution(body, revision) {
  const mode = storageMode();
  if (mode === "missing") throw new Error("Persistent storage is not configured.");
  if (typeof body !== "string" || body.length > bodyLimit) throw new Error("Invalid document.");

  const next = {
    body: body.trim() ? body : "",
    revision: randomUUID(),
    updatedAt: new Date().toISOString(),
  };

  if (mode === "redis") {
    const saved = await redis(["EVAL", compareAndSet, "1", documentKey, revision, JSON.stringify(next)]);
    return saved === 1 ? next : null;
  }

  if (readLocal().revision !== revision) return null;
  mkdirSync(directory, { recursive: true });
  const nextFile = join(directory, `constitution-${next.revision}.tmp`);
  writeFileSync(nextFile, JSON.stringify(next), { mode: 0o600, flag: "wx" });
  renameSync(nextFile, localFile);
  return next;
}

const recordAttempt = `
local attempts = redis.call("INCR", KEYS[1])
if attempts == 1 then redis.call("EXPIRE", KEYS[1], ARGV[1]) end
return attempts
`;

export async function allowLogin(bucket) {
  const windowSeconds = 15 * 60;
  const attemptLimit = 10;
  if (storageMode() === "redis") {
    const attempts = await redis(["EVAL", recordAttempt, "1", `sockh:login:${bucket}`, String(windowSeconds)]);
    return attempts <= attemptLimit;
  }

  const now = Date.now();
  for (const [key, entry] of localAttempts) {
    if (entry.expiresAt <= now) localAttempts.delete(key);
  }
  const entry = localAttempts.get(bucket) ?? { count: 0, expiresAt: now + windowSeconds * 1_000 };
  entry.count += 1;
  localAttempts.set(bucket, entry);
  return entry.count <= attemptLimit;
}
