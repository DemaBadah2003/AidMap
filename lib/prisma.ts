import service from "../service.mjs";
import type { PostgresClient } from "@prisma/orm-postgres/runtime";
import type { Contract } from "@/prisma/client/contract";

type DbClient = PostgresClient<Contract>;

let cached: DbClient | null = null;

/**
 * The Prisma ORM 8 client, loaded once from the service declaration
 * (`service.load()` caches its result, so this is safe per request).
 */
export function getDb(): DbClient {
  if (!cached) {
    cached = (service.load().db as { client: DbClient }).client;
  }
  return cached;
}

/**
 * Lazy proxy over the Prisma 8 client: the client is built on first property
 * access (never at module scope, so `next build` can import route modules
 * without the runtime environment).
 */
const db: DbClient = new Proxy({} as DbClient, {
  get(_target, prop) {
    return Reflect.get(getDb(), prop);
  },
});

export default db;
