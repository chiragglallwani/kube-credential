import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@kube-credential/shared/src/database/schema";

// Create the database connection
const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://chiraglalwani@localhost:5432/kube_credential";

// Disable prefetch as it is not supported for "Transaction" pool mode
const client = postgres(connectionString, { prepare: false });
export const db = drizzle(client, { schema });

// Close database connection (useful for graceful shutdown)
export const closeDatabase = async () => {
  await client.end();
};
