import { promises as fs } from "fs";
import path from "path";

// ============================================================================
// Small storage abstraction used by every scraper/cron route.
//
// In production (Vercel), this reads/writes Redis via Upstash — the
// current recommended key-value store on Vercel (Vercel KV itself was
// deprecated and migrated to Upstash Redis). Set it up once: Vercel
// dashboard → Storage → Marketplace → Upstash → Redis → Connect to
// Project. That injects UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN
// automatically — nothing else to configure.
//
// Locally (`next dev`), with nothing connected, it falls back to JSON
// files under `.data/` so the whole system can be developed and tested
// without any external service. `.data/` is gitignored and never used in
// production.
// ============================================================================

type KVLike = {
  get: <T>(key: string) => Promise<T | null>;
  set: (key: string, value: unknown) => Promise<unknown>;
  keys: (pattern: string) => Promise<string[]>;
};

let kvClient: KVLike | null | undefined; // undefined = not checked yet

async function getKv(): Promise<KVLike | null> {
  if (kvClient !== undefined) return kvClient;

  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    kvClient = null;
    return kvClient;
  }

  try {
    const { Redis } = await import("@upstash/redis");
    const redis = Redis.fromEnv();
    kvClient = {
      get: (key) => redis.get(key),
      set: (key, value) => redis.set(key, value),
      keys: (pattern) => redis.keys(pattern),
    };
  } catch {
    // @upstash/redis not installed / import failed — fall back to local store.
    kvClient = null;
  }
  return kvClient;
}

const LOCAL_DIR = path.join(process.cwd(), ".data");

function fileFor(key: string): string {
  return path.join(LOCAL_DIR, `${encodeURIComponent(key)}.json`);
}

async function localGet<T>(key: string): Promise<T | null> {
  try {
    const raw = await fs.readFile(fileFor(key), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function localSet(key: string, value: unknown): Promise<void> {
  await fs.mkdir(LOCAL_DIR, { recursive: true });
  await fs.writeFile(fileFor(key), JSON.stringify(value, null, 2), "utf8");
}

async function localKeys(prefix: string): Promise<string[]> {
  try {
    const files = await fs.readdir(LOCAL_DIR);
    return files
      .filter((f) => f.endsWith(".json"))
      .map((f) => decodeURIComponent(f.replace(/\.json$/, "")))
      .filter((k) => k.startsWith(prefix));
  } catch {
    return [];
  }
}

export const store = {
  async get<T>(key: string): Promise<T | null> {
    const client = await getKv();
    if (client) return client.get<T>(key);
    return localGet<T>(key);
  },

  async set(key: string, value: unknown): Promise<void> {
    const client = await getKv();
    if (client) {
      await client.set(key, value);
      return;
    }
    await localSet(key, value);
  },

  /** Returns every stored key starting with `prefix` (e.g. "necta:"). */
  async keys(prefix: string): Promise<string[]> {
    const client = await getKv();
    if (client) return client.keys(`${prefix}*`);
    return localKeys(prefix);
  },
};
