import { PrismaClient } from "@prisma/client";
import { PrismaClient as WasmPrismaClient } from "@prisma/client/wasm";
import { PrismaNeonHTTP } from "@prisma/adapter-neon";

const CLOUDFLARE_CONTEXT_SYMBOL = Symbol.for("__cloudflare-context__");

type CloudflareContextLike = {
  env?: { DATABASE_URL?: string };
  ctx?: object;
};

// In dev, Next.js hot-reloads modules and would create one PrismaClient
// per reload — quickly exhausting the DB connection pool. Cache the
// instance on globalThis to survive HMR.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Cache one stateless HTTP-backed client per connectionString in Workers.
const workerClients = new Map<string, PrismaClient>();

function getCloudflareContextIfAvailable(): CloudflareContextLike | undefined {
  return (globalThis as Record<symbol, CloudflareContextLike | undefined>)[
    CLOUDFLARE_CONTEXT_SYMBOL
  ];
}

function getPrismaClient(): PrismaClient {
  const cfContext = getCloudflareContextIfAvailable();
  const isWorkersRuntime =
    typeof navigator !== "undefined" &&
    navigator.userAgent === "Cloudflare-Workers";

  const log: ("error" | "warn")[] =
    process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"];

  if (isWorkersRuntime) {
    const rawConnectionString =
      cfContext?.env?.DATABASE_URL ?? process.env.DATABASE_URL;
    const connectionString = rawConnectionString
      ?.trim()
      .replace(/^(['"])(.*)\1$/, "$2");
    if (!connectionString) {
      throw new Error("DATABASE_URL is not configured in Cloudflare Workers env");
    }
    const existing = workerClients.get(connectionString);
    if (existing) return existing;

    const adapter = new PrismaNeonHTTP(connectionString, {});
    const client = new WasmPrismaClient({
      adapter,
      log,
    }) as unknown as PrismaClient;
    workerClients.set(connectionString, client);
    return client;
  }

  if (!globalForPrisma.prisma) {
    // Node build/dev: use the default native Prisma engine.
    globalForPrisma.prisma = new PrismaClient({ log });
  }

  return globalForPrisma.prisma;
}

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
