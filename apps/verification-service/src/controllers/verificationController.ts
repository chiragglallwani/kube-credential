import { Request, Response } from "express";
import { VerificationService } from "../services/verificationService";
import {
  verificationRequestSchema,
  VerificationRequest,
  ApiResponse,
} from "@kube-credential/shared";

export class VerificationController {
  private verificationService: VerificationService;

  constructor() {
    this.verificationService = new VerificationService();
  }

  /**
   * Initialize the controller
   */
  async initialize(): Promise<void> {
    await this.verificationService.initialize();
  }

  /**
   * POST /api/v1/verification/verify
   */
  async verifyCredential(req: Request, res: Response): Promise<void> {
    try {
      // Validate request body
      const validationResult = verificationRequestSchema.safeParse(req.body);
      if (!validationResult.success) {
        const response: ApiResponse = {
          success: false,
          error: "Invalid request data",
          message: validationResult.error.issues
            .map((e) => e.message)
            .join(", "),
          timestamp: new Date().toISOString(),
        };
        res.status(400).json(response);
        return;
      }

      const { aadhaarNumber }: VerificationRequest = validationResult.data;

      // Verify credential
      const verificationResult =
        await this.verificationService.verifyCredential(aadhaarNumber);

      const response = {
        message: verificationResult.message,
        issuedBy: verificationResult.issuedBy,
        timestamp: verificationResult.timestamp,
      };

      res.status(200).json(response);
    } catch (error) {
      console.error("Error in verifyCredential controller:", error);

      const response: ApiResponse = {
        success: false,
        error: "Internal server error",
        message: "Failed to verify credential",
        timestamp: new Date().toISOString(),
      };

      res.status(500).json(response);
    }
  }

  /**
   * Close the controller
   */
  async close(): Promise<void> {
    await this.verificationService.close();
  }
}
