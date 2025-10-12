"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CredentialService = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const shared_1 = require("@kube-credential/shared");
const schema_1 = require("@kube-credential/shared/src/database/schema");
const connection_1 = require("@/database/connection");
const workerPod = process.env.WORKER_POD || "system-pod";
class CredentialService {
    async checkCredentialExists(aadhaarNumber) {
        try {
            const credentialId = (0, shared_1.generateCredentialId)(aadhaarNumber);
            const result = await connection_1.db
                .select()
                .from(schema_1.aadhaarCredentials)
                .where((0, drizzle_orm_1.eq)(schema_1.aadhaarCredentials.credentialId, credentialId))
                .limit(1);
            return result[0] || null;
        }
        catch (error) {
            console.error("Error checking credential existence:", error);
            throw new Error("Failed to check credential existence");
        }
    }
    async createCredential(aadhaarData) {
        try {
            const existingCredential = await this.checkCredentialExists(aadhaarData.aadhaarNumber);
            if (existingCredential) {
                return {
                    message: "Credential Already Exist",
                    credential: {
                        issuedAt: existingCredential.issuedAt.toISOString(),
                        issuedBy: existingCredential.issuedBy,
                    },
                };
            }
            const credentialId = (0, shared_1.generateCredentialId)(aadhaarData.aadhaarNumber);
            const newCredential = {
                credentialId,
                holderName: aadhaarData.fullName,
                gender: aadhaarData.gender,
                dateOfBirth: aadhaarData.dob,
                address: aadhaarData.address,
                issuedBy: workerPod,
            };
            const result = await connection_1.db
                .insert(schema_1.aadhaarCredentials)
                .values(newCredential)
                .returning();
            if (!result[0]) {
                throw new Error("Failed to create credential");
            }
            return {
                message: "Credential created successfully",
                credential: {
                    issuedAt: result[0].issuedAt.toISOString(),
                    issuedBy: result[0].issuedBy,
                },
            };
        }
        catch (error) {
            console.error("Error creating credential:", error);
            throw new Error("Failed to create credential");
        }
    }
    getEncryptedData(aadhaarData) {
        const credentialId = (0, shared_1.generateCredentialId)(aadhaarData.aadhaarNumber);
        return {
            credentialId,
            aadhaarData,
        };
    }
}
exports.CredentialService = CredentialService;
//# sourceMappingURL=credentialService.js.map