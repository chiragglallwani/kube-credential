"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verificationResponseSchema = exports.apiResponseSchema = exports.verificationRequestSchema = exports.aadhaarFormDataSchema = exports.aadhaarCredentials = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
const shared_1 = require("@kube-credential/shared");
Object.defineProperty(exports, "aadhaarFormDataSchema", { enumerable: true, get: function () { return shared_1.aadhaarFormDataSchema; } });
Object.defineProperty(exports, "verificationRequestSchema", { enumerable: true, get: function () { return shared_1.verificationRequestSchema; } });
Object.defineProperty(exports, "apiResponseSchema", { enumerable: true, get: function () { return shared_1.apiResponseSchema; } });
Object.defineProperty(exports, "verificationResponseSchema", { enumerable: true, get: function () { return shared_1.verificationResponseSchema; } });
exports.aadhaarCredentials = (0, pg_core_1.pgTable)("aadhaar_credentials", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    credentialId: (0, pg_core_1.varchar)("credential_id", { length: 50 }).notNull().unique(),
    holderName: (0, pg_core_1.varchar)("holder_name", { length: 100 }).notNull(),
    gender: (0, pg_core_1.varchar)("gender", { length: 10 }).notNull(),
    dateOfBirth: (0, pg_core_1.varchar)("date_of_birth", { length: 10 }).notNull(),
    address: (0, pg_core_1.text)("address").notNull(),
    issuedAt: (0, pg_core_1.timestamp)("issued_at").notNull().defaultNow(),
    issuedBy: (0, pg_core_1.varchar)("issued_by", { length: 100 })
        .notNull()
        .default("system-pod"),
    createdAt: (0, pg_core_1.timestamp)("created_at").notNull().defaultNow(),
});
//# sourceMappingURL=schema.js.map