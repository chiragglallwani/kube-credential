// Aadhaar Credentials Table - Simplified based on requirements
import { pgTable, uuid, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const aadhaarCredentials = pgTable("aadhaar_credentials", {
  id: uuid("id").primaryKey().defaultRandom(),
  credentialId: varchar("credential_id", { length: 50 }).notNull().unique(),

  // Individual fields for easy querying (no JSON storage)
  holderName: varchar("holder_name", { length: 100 }).notNull(),
  gender: varchar("gender", { length: 10 }).notNull(),
  dateOfBirth: varchar("date_of_birth", { length: 10 }).notNull(),
  address: text("address").notNull(),

  // Only required timestamp
  issuedAt: timestamp("issued_at").notNull().defaultNow(),

  // Worker pod information
  issuedBy: varchar("issued_by", { length: 100 }).notNull(),

  // System fields
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
