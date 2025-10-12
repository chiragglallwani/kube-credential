"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VerificationService = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const connection_1 = require("../database/connection");
const shared_1 = require("@kube-credential/shared");
const cacheService_1 = require("./cacheService");
const schema_1 = require("@kube-credential/shared/src/database/schema");
class VerificationService {
    cacheService;
    constructor() {
        this.cacheService = new cacheService_1.CacheService();
    }
    async initialize() {
        await this.cacheService.connect();
    }
    async verifyCredential(aadhaarNumber) {
        try {
            const credentialId = (0, shared_1.generateCredentialId)(aadhaarNumber);
            if (this.cacheService.isCacheAvailable()) {
                const credential = await this.cacheService.getValue(credentialId);
                if (credential) {
                    return {
                        message: "Credential verified successfully",
                        issuedBy: credential.issuedBy,
                        issuedAt: credential.issuedAt,
                    };
                }
            }
            const result = await connection_1.db
                .select()
                .from(schema_1.aadhaarCredentials)
                .where((0, drizzle_orm_1.eq)(schema_1.aadhaarCredentials.credentialId, credentialId))
                .limit(1);
            if (!result) {
                return {
                    message: "Credential not found",
                    issuedBy: "",
                    issuedAt: "",
                };
            }
            else {
                const credential = result[0];
                if (credential && this.cacheService.isCacheAvailable()) {
                    await this.cacheService.setCredential(credentialId, {
                        issuedBy: credential.issuedBy,
                        issuedAt: credential.issuedAt.toISOString(),
                    });
                }
                return {
                    message: "Credential Verified Successfully",
                    issuedBy: credential.issuedBy,
                    issuedAt: credential.issuedAt.toISOString(),
                };
            }
        }
        catch (error) {
            console.error("Error verifying credential:", error);
            throw new Error("Failed to verify credential");
        }
    }
    async invalidateCredential(credentialId) {
        try {
            if (this.cacheService.isCacheAvailable()) {
                await this.cacheService.deleteCredential(credentialId);
            }
        }
        catch (error) {
            console.error("Error invalidating credential:", error);
        }
    }
    async getCacheStats() {
        return await this.cacheService.getStats();
    }
    async close() {
        await this.cacheService.disconnect();
    }
}
exports.VerificationService = VerificationService;
//# sourceMappingURL=verificationService.js.map