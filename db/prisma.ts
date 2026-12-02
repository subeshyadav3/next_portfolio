import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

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

// In Cloudflare Workers, I/O objects (such as Neon WebSocket pools) cannot be
// shared across requests. Scope one PrismaClient per request ExecutionContext.
const requestClients = new WeakMap<object, PrismaClient>();

function getCloudflareContextIfAvailable(): CloudflareContextLike | undefined {
  return (globalThis as Record<symbol, CloudflareContextLike | undefined>)[
    CLOUDFLARE_CONTEXT_SYMBOL
  ];
}

function buildPrismaClient(connectionString?: string): PrismaClient {
  const log: ("error" | "warn")[] =
    process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"];

  if (connectionString) {
    const adapter = new PrismaNeon({ connectionString });
    return new PrismaClient({ adapter, log });
  }

  // Fallback for build-time / SSG when DATABASE_URL is not set.
  return new PrismaClient({ log });
}

function getPrismaClient(): PrismaClient {
  const cfContext = getCloudflareContextIfAvailable();
  const isWorkersRuntime =
    typeof navigator !== "undefined" &&
    navigator.userAgent === "Cloudflare-Workers";

  if (isWorkersRuntime && cfContext?.ctx) {
    const existing = requestClients.get(cfContext.ctx);
    if (existing) return existing;

    const connectionString =
      cfContext.env?.DATABASE_URL ?? process.env.DATABASE_URL;
    const client = buildPrismaClient(connectionString);
    requestClients.set(cfContext.ctx, client);
    return client;
  }

  if (!globalForPrisma.prisma) {
    // Node build/dev: use the default Prisma engine. The Neon driver adapter
    // requires WebSockets, which are only available in the Workers runtime.
    globalForPrisma.prisma = buildPrismaClient();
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
