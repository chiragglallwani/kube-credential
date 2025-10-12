import { Request, Response } from "express";
import { CredentialService } from "@/services/credentialService";
import { CredentialRequest } from "@kube-credential/shared";

export class CredentialController {
  private credentialService: CredentialService;

  constructor() {
    this.credentialService = new CredentialService();
  }

  /**
   * POST /api/v1/credentials/issue
   */
  async issueCredential(req: Request, res: Response): Promise<void> {
    try {
      const requestData: CredentialRequest = req.body;
      // Validate that we have the required data
      if (!requestData?.aadhaarData) {
        res.status(400).json({
          success: false,
          error: "Bad Request",
          message: "Missing required aadhaarData",
          timestamp: new Date().toISOString(),
        });
        return;
      }

      // Race between service call and timeout
      const response = await this.credentialService.createCredential(
        requestData.aadhaarData
      );

      res.status(201).json(response);
    } catch (error: unknown) {
      console.error("Error issuing credential:", error);

      const response = {
        message: `Failed to create Credential ${(error as Error).message}`,
      };

      res.status(500).json(response);
    }
  }
}
