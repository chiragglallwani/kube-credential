import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@kube-credential/shared";
import { migrate } from "drizzle-orm/postgres-js/migrator";

// Create the database connection
const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://chiraglalwani@localhost:5432/kube_credential";

// Disable prefetch as it is not supported for "Transaction" pool mode
const client = postgres(connectionString, { prepare: false });
export const db = drizzle(client, { schema });

// Run migrations
export const runMigrations = async () => {
  try {
    await migrate(db, { migrationsFolder: "./drizzle" });
    console.log("Database migrations completed successfully");
  } catch (error) {
    console.error("Database migration failed:", error);
    throw error;
  }
};

// Initialize database tables
export const initializeDatabase = async () => {
  try {
    // Create tables if they don't exist
    await client`
      CREATE TABLE IF NOT EXISTS aadhaar_credentials (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        credential_id VARCHAR(50) NOT NULL UNIQUE,
        holder_name VARCHAR(100) NOT NULL,
        gender VARCHAR(10) NOT NULL,
        date_of_birth VARCHAR(10) NOT NULL,
        address TEXT NOT NULL,
        issued_at TIMESTAMP NOT NULL DEFAULT NOW(),
        issued_by VARCHAR(100) NOT NULL DEFAULT 'system-pod',
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `;

    console.log("Database tables initialized successfully");
  } catch (error) {
    console.error("Database initialization failed:", error);
    throw error;
  }
};

// Close database connection
export const closeDatabase = async () => {
  await client.end();
};
