import prisma from "@/lib/prisma";
import { SystemSetting } from '@/app/models/system';

type FilteredModel = {
  where(...args: unknown[]): unknown;
  first(...args: unknown[]): Promise<unknown | null>;
};

/**
 * Checks if a record is unique in a Prisma table.
 * @param table - Model name in the contract (PascalCase, e.g. `User`).
 * @param fields - Fields to check for uniqueness.
 * @param exclude - Fields to exclude from the check.
 * @returns - `true` if unique, otherwise `false`.
 * @throws - Error if the table does not exist.
 */
export async function isUnique(
  table: string,
  fields: Record<string, unknown>,
  exclude?: Record<string, unknown>,
): Promise<boolean> {
  const models = prisma.orm.public as unknown as Record<
    string,
    FilteredModel
  >;
  if (!(table in models)) {
    throw new Error(`Table '${table}' does not exist in Prisma Client.`);
  }

  // Build the `where` clauses: one chained `.where(...)` per field, and one
  // per excluded field (negated), so every clause AND-composes.
  let model: FilteredModel = models[table];
  for (const [key, value] of Object.entries(fields)) {
    model = model.where((row: Record<string, { eq(value: unknown): unknown }>) =>
      row[key].eq(value),
    ) as FilteredModel;
  }
  if (exclude) {
    for (const [key, value] of Object.entries(exclude)) {
      model = model.where(
        (row: Record<string, { neq(value: unknown): unknown }>) =>
          row[key].neq(value),
      ) as FilteredModel;
    }
  }

  const record = await model.first();

  return !record;
}

/**
 * Fetches the first record from the `SystemSetting` table.
 * @returns - Settings with related `role` data or `null`.
 */
export async function getSettings(): Promise<SystemSetting | null> {
  const settings = await prisma.orm.public.SystemSetting.first();

  return (settings as SystemSetting | null) ?? null;
}
