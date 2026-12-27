import {
  createHash,
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
  randomUUID,
} from "node:crypto";
import { mkdir, readFile, rename, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import {
  deleteCookie,
  getCookie,
  getRequest,
  getRequestIP,
  setCookie,
  setResponseHeader,
} from "@tanstack/react-start/server";

import type { CourseInput, StoredCourse } from "./course-schema";
import { courses } from "./site-content";

const COOKIE = "portfolio_admin";
const SESSION_MS = 8 * 60 * 60 * 1000;
const LIMIT_MS = 15 * 60 * 1000;

type Credentials = { salt: string; hash: string };
type State = {
  sessions: Map<string, { expires: number; credential: string }>;
  attempts: Map<string, { count: number; reset: number }>;
  queue: Promise<unknown>;
};

const globalState = globalThis as typeof globalThis & { __portfolioCourses?: State };
const state: State = (globalState.__portfolioCourses ??= {
  sessions: new Map(),
  attempts: new Map(),
  queue: Promise.resolve(),
});

function directory() {
  return path.resolve(process.env["COURSE_STORAGE_DIR"] || path.join(process.cwd(), ".local-data"));
}

async function readJson<T>(name: string): Promise<T | undefined> {
  try {
    return JSON.parse(await readFile(path.join(directory(), name), "utf8")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
}

async function writeJson(name: string, value: unknown) {
  await mkdir(directory(), { recursive: true });
  const target = path.join(directory(), name);
  const temp = `${target}.${randomUUID()}.tmp`;
  try {
    await writeFile(temp, JSON.stringify(value, null, 2), { encoding: "utf8", mode: 0o600 });
    await rename(temp, target);
  } finally {
    await unlink(temp).catch(() => {});
  }
}

function serialized<T>(action: () => Promise<T>): Promise<T> {
  const result = state.queue.then(action, action);
  state.queue = result.catch(() => {});
  return result;
}

export async function readCourses(): Promise<StoredCourse[]> {
  const stored = await readJson<StoredCourse[]>("courses.json");
  if (stored) return stored;
  return courses.map((course, index) => ({ ...course, id: `initial-${index + 1}` }));
}

export function saveCourse(input: CourseInput, id?: string) {
  return serialized(async () => {
    const list = await readCourses();
    if (id) {
      const index = list.findIndex((course) => course.id === id);
      if (index === -1) return undefined;
      list[index] = { id, ...input };
    } else {
      list.unshift({ id: randomUUID(), ...input });
    }
    await writeJson("courses.json", list);
    return list;
  });
}

export function removeCourse(id: string) {
  return serialized(async () => {
    const list = await readCourses();
    if (!list.some((course) => course.id === id)) return undefined;
    const next = list.filter((course) => course.id !== id);
    await writeJson("courses.json", next);
    return next;
  });
}

function derive(password: string, salt: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scryptCallback(password, salt, 64, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

async function credential() {
  const env = process.env["ADMIN_PASSWORD"];
  if (env) return { env, stored: undefined, version: digest(`env:${env}`).toString("hex") };
  const stored = await readJson<Credentials>("admin.json");
  if (stored) return { env: undefined, stored, version: digest(stored.hash).toString("hex") };
  return undefined;
}

function clientIp() {
  try {
    return getRequestIP() ?? "unknown";
  } catch {
    return "unknown";
  }
}

function canSetup() {
  const ip = clientIp().replace(/^::ffff:/, "");
  const host = new URL(getRequest().url).hostname;
  const localHost = ["localhost", "127.0.0.1", "[::1]"].includes(host);
  return localHost && (ip === "::1" || ip === "127.0.0.1");
}

export async function isAdmin() {
  const token = getCookie(COOKIE);
  if (!token) return false;
  const session = state.sessions.get(token);
  if (!session) return false;
  const current = await credential();
  if (!current || session.expires <= Date.now() || session.credential !== current.version) {
    state.sessions.delete(token);
    return false;
  }
  return true;
}

export async function adminStatus() {
  setResponseHeader("Cache-Control", "no-store");
  const authenticated = await isAdmin();
  const configured = Boolean(await credential());
  return {
    authenticated,
    configured,
    canSetup: !configured && canSetup(),
  };
}

function startSession(version: string) {
  const previous = getCookie(COOKIE);
  if (previous) state.sessions.delete(previous);
  for (const [token, session] of state.sessions) {
    if (session.expires <= Date.now()) state.sessions.delete(token);
  }
  const token = randomBytes(32).toString("hex");
  state.sessions.set(token, { expires: Date.now() + SESSION_MS, credential: version });
  setCookie(COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: new URL(getRequest().url).protocol === "https:",
    path: "/",
    maxAge: SESSION_MS / 1000,
  });
  setResponseHeader("Cache-Control", "no-store");
}

export function setupAdmin(password: string) {
  return serialized(async () => {
    if (await credential()) return "configured" as const;
    if (!canSetup()) return "unavailable" as const;
    const salt = randomBytes(16).toString("hex");
    const hash = (await derive(password, salt)).toString("hex");
    await writeJson("admin.json", { salt, hash });
    startSession(digest(hash).toString("hex"));
    return "ok" as const;
  });
}

export async function loginAdmin(password: string) {
  const now = Date.now();
  for (const [key, attempt] of state.attempts) {
    if (attempt.reset <= now) state.attempts.delete(key);
  }
  const key = clientIp();
  const attempt = state.attempts.get(key) ?? { count: 0, reset: now + LIMIT_MS };
  if (attempt.count >= 10) return "limited" as const;
  attempt.count += 1;
  state.attempts.set(key, attempt);

  const current = await credential();
  let valid = false;
  if (current?.env) {
    valid = timingSafeEqual(digest(password), digest(current.env));
  } else if (current?.stored) {
    const actual = await derive(password, current.stored.salt);
    const expected = Buffer.from(current.stored.hash, "hex");
    valid = actual.length === expected.length && timingSafeEqual(actual, expected);
  }
  if (!valid || !current) return "invalid" as const;
  state.attempts.delete(key);
  startSession(current.version);
  return "ok" as const;
}

export function logoutAdmin() {
  const token = getCookie(COOKIE);
  if (token) state.sessions.delete(token);
  deleteCookie(COOKIE, { path: "/" });
}
