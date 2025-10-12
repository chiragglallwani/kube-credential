import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "@kube-credential/shared";

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("Unhandled error:", error);

  const response: ApiResponse = {
    success: false,
    error: "Internal server error",
    message:
      process.env.NODE_ENV === "development"
        ? error.message
        : "Something went wrong",
    timestamp: new Date().toISOString(),
  };

  res.status(500).json(response);
};
