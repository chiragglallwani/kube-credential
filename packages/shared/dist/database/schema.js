"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aadhaarCredentials = void 0;
// Aadhaar Credentials Table - Simplified based on requirements
const pg_core_1 = require("drizzle-orm/pg-core");
exports.aadhaarCredentials = (0, pg_core_1.pgTable)("aadhaar_credentials", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    credentialId: (0, pg_core_1.varchar)("credential_id", { length: 50 }).notNull().unique(),
    // Individual fields for easy querying (no JSON storage)
    holderName: (0, pg_core_1.varchar)("holder_name", { length: 100 }).notNull(),
    gender: (0, pg_core_1.varchar)("gender", { length: 10 }).notNull(),
    dateOfBirth: (0, pg_core_1.varchar)("date_of_birth", { length: 10 }).notNull(),
    address: (0, pg_core_1.text)("address").notNull(),
    // Only required timestamp
    issuedAt: (0, pg_core_1.timestamp)("issued_at").notNull().defaultNow(),
    // Worker pod information
    issuedBy: (0, pg_core_1.varchar)("issued_by", { length: 100 }).notNull(),
    // System fields
    createdAt: (0, pg_core_1.timestamp)("created_at").notNull().defaultNow(),
});
//# sourceMappingURL=schema.js.map