import crypto from "crypto";

/**
 * Generate a deterministic encrypted credential ID based on Aadhaar number
 * Format: CRED-{encrypted_hash}
 */
export function generateCredentialId(
  aadhaarNumber: string,
  secretSalt?: string
): string {
  // Create a deterministic seed using Aadhaar number and a secret salt
  const salt =
    secretSalt || process.env.CREDENTIAL_SALT || "kube-credential-salt-2024";
  const seed = `${aadhaarNumber}-${salt}`;

  // Create multiple hash layers for better security
  const hash1 = crypto.createHash("sha256").update(seed).digest("hex");
  const hash2 = crypto
    .createHash("sha512")
    .update(hash1 + aadhaarNumber)
    .digest("hex");

  // Take first 32 characters and format as credential ID
  const encryptedId = hash2.substring(0, 32).toUpperCase();

  // Add checksum for integrity
  const checksum = crypto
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
export function validateCredentialIdFormat(credentialId: string): boolean {
  const pattern = /^CRED-[A-F0-9]{32}-[A-F0-9]{8}$/;
  return pattern.test(credentialId);
}

/**
 * Verify credential ID integrity by regenerating and comparing
 */
export function verifyCredentialIdIntegrity(
  credentialId: string,
  aadhaarNumber: string,
  secretSalt?: string
): boolean {
  if (!validateCredentialIdFormat(credentialId)) {
    return false;
  }

  const expectedId = generateCredentialId(aadhaarNumber, secretSalt);
  return credentialId === expectedId;
}
