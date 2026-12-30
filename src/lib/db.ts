import "server-only";
import { neon } from "@neondatabase/serverless";

let client: ReturnType<typeof neon> | null = null;

export function isDbConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

/** Runs a parameterised query ($1, $2, ...) and returns the rows. */
export async function query<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  client ??= neon(url);
  return (await client.query(text, params)) as T[];
}
