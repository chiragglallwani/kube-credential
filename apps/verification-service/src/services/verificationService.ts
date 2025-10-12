import { eq } from "drizzle-orm";
import { db } from "../database/connection";
import { generateCredentialId } from "@kube-credential/shared";
import { CacheService } from "./cacheService";
import { aadhaarCredentials } from "@kube-credential/shared/src/database/schema";
import { VerificationResponse } from "@kube-credential/shared";

export class VerificationService {
  private cacheService: CacheService;

  constructor() {
    this.cacheService = new CacheService();
  }

  /**
   * Initialize the verification service (connect to cache)
   */
  async initialize(): Promise<void> {
    await this.cacheService.connect();
  }

  /**
   * Verify credential by Aadhaar number
   * First checks cache, then database if cache miss
   */
  async verifyCredential(aadhaarNumber: string): Promise<VerificationResponse> {
    try {
      // Generate credential ID from Aadhaar number
      const credentialId = generateCredentialId(aadhaarNumber);

      if (this.cacheService.isCacheAvailable()) {
        const credential = await this.cacheService.getValue(credentialId);
        if (credential) {
          return {
            message: "Credential Verified Successfully",
            issuedBy: credential.issuedBy,
            timestamp: credential.timestamp,
          };
        }
      }

      // If not in cache, check database
      const result = await db
        .select()
        .from(aadhaarCredentials)
        .where(eq(aadhaarCredentials.credentialId, credentialId))
        .limit(1);
      const credential = result[0];
      if (!credential) {
        return {
          message: "Credential not found",
          issuedBy: "",
          timestamp: "",
        };
      } else {
        console.log("Caching credential in Redis", credential);
        // If found in database, cache it for future requests
        if (credential && this.cacheService.isCacheAvailable()) {
          console.log("Caching credential in Redis", credential);
          await this.cacheService.setCredential(credentialId, {
            issuedBy: credential.issuedBy,
            timestamp: credential.issuedAt.toISOString(),
          });
        }
        return {
          message: "Credential Verified Successfully",
          issuedBy: credential.issuedBy,
          timestamp: credential.issuedAt.toISOString(),
        };
      }
    } catch (error) {
      console.error("Error verifying credential:", error);
      throw new Error("Failed to verify credential");
    }
  }

  /**
   * Invalidate credential from cache
   */
  async invalidateCredential(credentialId: string): Promise<void> {
    try {
      if (this.cacheService.isCacheAvailable()) {
        await this.cacheService.deleteCredential(credentialId);
      }
    } catch (error) {
      console.error("Error invalidating credential:", error);
    }
  }

  /**
   * Get cache statistics
   */
  async getCacheStats(): Promise<{
    isConnected: boolean;
    keyCount: number;
  }> {
    return await this.cacheService.getStats();
  }

  /**
   * Close the verification service
   */
  async close(): Promise<void> {
    await this.cacheService.disconnect();
  }
}
