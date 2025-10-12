/**
 * Generate a deterministic encrypted credential ID based on Aadhaar number
 * Format: CRED-{encrypted_hash}
 */
export declare function generateCredentialId(aadhaarNumber: string, secretSalt?: string): string;
/**
 * Validate credential ID format
 */
export declare function validateCredentialIdFormat(credentialId: string): boolean;
/**
 * Verify credential ID integrity by regenerating and comparing
 */
export declare function verifyCredentialIdIntegrity(credentialId: string, aadhaarNumber: string, secretSalt?: string): boolean;
//# sourceMappingURL=encryption.d.ts.map