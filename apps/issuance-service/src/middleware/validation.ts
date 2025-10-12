import { Request, Response, NextFunction } from "express";
import { credentialRequestSchema } from "@kube-credential/shared";
import { ApiResponse } from "@kube-credential/shared";

export const validateCredentialRequest = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Check if request body exists
    if (!req.body || typeof req.body !== "object") {
      const response: ApiResponse = {
        success: false,
        error: "Validation failed",
        message: "Request body is required and must be an object",
        timestamp: new Date().toISOString(),
      };
      res.status(400).json(response);
      return;
    }

    // Validate the request body against the schema
    const validatedData = credentialRequestSchema.parse(req.body);

    // Replace the request body with validated data
    req.body = validatedData;

    next();
  } catch (error: any) {
    console.error("Validation error:", error);

    const response: ApiResponse = {
      success: false,
      error: "Validation failed",
      message:
        error.errors?.map((err: any) => err.message).join(", ") ||
        "Invalid request data",
      timestamp: new Date().toISOString(),
    };

    res.status(400).json(response);
  }
};
