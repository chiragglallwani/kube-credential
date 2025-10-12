"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCredentialId = generateCredentialId;
exports.validateCredentialIdFormat = validateCredentialIdFormat;
exports.verifyCredentialIdIntegrity = verifyCredentialIdIntegrity;
const crypto_1 = __importDefault(require("crypto"));
/**
 * Generate a deterministic encrypted credential ID based on Aadhaar number
 * Format: CRED-{encrypted_hash}
 */
function generateCredentialId(aadhaarNumber, secretSalt) {
    // Create a deterministic seed using Aadhaar number and a secret salt
    const salt = secretSalt || process.env.CREDENTIAL_SALT || "kube-credential-salt-2024";
    const seed = `${aadhaarNumber}-${salt}`;
    // Create multiple hash layers for better security
    const hash1 = crypto_1.default.createHash("sha256").update(seed).digest("hex");
    const hash2 = crypto_1.default
        .createHash("sha512")
        .update(hash1 + aadhaarNumber)
        .digest("hex");
    // Take first 32 characters and format as credential ID
    const encryptedId = hash2.substring(0, 32).toUpperCase();
    // Add checksum for integrity
    const checksum = crypto_1.default
        .createHash("md5")
        .update(encryptedId)
        .digest("hex")
        .substring(0, 8)
        .toUpperCase();
    return `CRED-${encryptedId}-${checksum}`;
}
/**
 * Validate credential ID format
 */
function validateCredentialIdFormat(credentialId) {
    const pattern = /^CRED-[A-F0-9]{32}-[A-F0-9]{8}$/;
    return pattern.test(credentialId);
}
/**
 * Verify credential ID integrity by regenerating and comparing
 */
function verifyCredentialIdIntegrity(credentialId, aadhaarNumber, secretSalt) {
    if (!validateCredentialIdFormat(credentialId)) {
        return false;
    }
    const expectedId = generateCredentialId(aadhaarNumber, secretSalt);
    return credentialId === expectedId;
}
//# sourceMappingURL=encryption.js.map