import { eq } from "drizzle-orm";
import {
  generateCredentialId,
  AadhaarFormData,
  CredentialResponse,
  AadhaarDBType,
} from "@kube-credential/shared";
import { aadhaarCredentials } from "@kube-credential/shared/src/database/schema";
import { db } from "@/database/connection";

const workerPod = process.env.WORKER_POD || "system-pod";

export class CredentialService {
  /**
   * Check if credential already exists by generating credential ID from Aadhaar number
   */
  async checkCredentialExists(
    aadhaarNumber: string
  ): Promise<AadhaarDBType | null> {
    try {
      // Generate the credential ID from Aadhaar number
      const credentialId = generateCredentialId(aadhaarNumber);

      // Check if credential with this ID exists
      const result = await db
        .select()
        .from(aadhaarCredentials)
        .where(eq(aadhaarCredentials.credentialId, credentialId))
        .limit(1);

      return result[0] || null;
    } catch (error) {
      console.error("Error checking credential existence:", error);
      throw new Error("Failed to check credential existence");
    }
  }

  /**
   * Create a new credential
   */
  async createCredential(
    aadhaarData: AadhaarFormData
  ): Promise<CredentialResponse> {
    try {
      // Check if credential already exists
      const existingCredential = await this.checkCredentialExists(
        aadhaarData.aadhaarNumber
      );
      if (existingCredential) {
        return {
          message: "Credential Already Exist",
          credential: {
            issuedAt: existingCredential.issuedAt.toISOString(),
            issuedBy: existingCredential.issuedBy,
          },
        };
      }

      // Generate deterministic credential ID based on Aadhaar number
      const credentialId = generateCredentialId(aadhaarData.aadhaarNumber);

      const newCredential: typeof aadhaarCredentials.$inferInsert = {
        credentialId,
        holderName: aadhaarData.fullName,
        gender: aadhaarData.gender,
        dateOfBirth: aadhaarData.dob,
        address: aadhaarData.address,
        issuedBy: workerPod,
      };

      const result = await db
        .insert(aadhaarCredentials)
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
    } catch (error) {
      console.error("Error creating credential:", error);
      throw new Error("Failed to create credential");
    }
  }

  /**
   * Generate encrypted credential ID for Aadhaar data without storing in database
   */
  getEncryptedData(aadhaarData: AadhaarFormData): {
    credentialId: string;
    aadhaarData: AadhaarFormData;
  } {
    const credentialId = generateCredentialId(aadhaarData.aadhaarNumber);

    return {
      credentialId,
      aadhaarData,
    };
  }
}
