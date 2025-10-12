// Jest globals are available without import
import { Request, Response, NextFunction } from "express";
import { validateCredentialRequest } from "../../middleware/validation";

// Mock the shared package
jest.mock("@kube-credential/shared", () => ({
  credentialRequestSchema: {
    parse: jest.fn(),
  },
  ApiResponse: {},
}));

describe("Validation Middleware", () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    jest.clearAllMocks();

    mockRequest = {
      body: {
        aadhaarData: {
          fullName: "John Doe",
          gender: "Male",
          dob: "1990-01-01",
          aadhaarNumber: "123456789012",
          address: "123 Main Street, City, State - 12345",
        },
      },
    };

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    mockNext = jest.fn();
  });

  it("should pass validation with valid data", () => {
    const { credentialRequestSchema } = require("@kube-credential/shared");
    const validatedData = {
      aadhaarData: {
        fullName: "John Doe",
        gender: "Male",
        dob: "1990-01-01",
        aadhaarNumber: "123456789012",
        address: "123 Main Street, City, State - 12345",
      },
    };

    credentialRequestSchema.parse.mockReturnValueOnce(validatedData);

    validateCredentialRequest(
      mockRequest as Request,
      mockResponse as Response,
      mockNext
    );

    expect(credentialRequestSchema.parse).toHaveBeenCalledWith(
      mockRequest.body
    );
    expect(mockRequest.body).toEqual(validatedData);
    expect(mockNext).toHaveBeenCalled();
    expect(mockResponse.status).not.toHaveBeenCalled();
    expect(mockResponse.json).not.toHaveBeenCalled();
  });

  it("should return validation error for invalid data", () => {
    const { credentialRequestSchema } = require("@kube-credential/shared");
    const validationError = {
      errors: [
        { message: "Full Name is required" },
        { message: "12 digits required" },
      ],
    };

    credentialRequestSchema.parse.mockImplementationOnce(() => {
      throw validationError;
    });

    validateCredentialRequest(
      mockRequest as Request,
      mockResponse as Response,
      mockNext
    );

    expect(credentialRequestSchema.parse).toHaveBeenCalledWith(
      mockRequest.body
    );
    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: "Validation failed",
      message: "Full Name is required, 12 digits required",
      timestamp: expect.any(String),
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should handle validation error without specific error messages", () => {
    const { credentialRequestSchema } = require("@kube-credential/shared");
    const validationError = new Error("Validation failed");

    credentialRequestSchema.parse.mockImplementationOnce(() => {
      throw validationError;
    });

    validateCredentialRequest(
      mockRequest as Request,
      mockResponse as Response,
      mockNext
    );

    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: "Validation failed",
      message: "Invalid request data",
      timestamp: expect.any(String),
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should handle empty error object", () => {
    const { credentialRequestSchema } = require("@kube-credential/shared");
    const validationError = {};

    credentialRequestSchema.parse.mockImplementationOnce(() => {
      throw validationError;
    });

    validateCredentialRequest(
      mockRequest as Request,
      mockResponse as Response,
      mockNext
    );

    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: "Validation failed",
      message: "Invalid request data",
      timestamp: expect.any(String),
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should include timestamp in error response", () => {
    const { credentialRequestSchema } = require("@kube-credential/shared");
    const validationError = {
      errors: [{ message: "Test error" }],
    };

    credentialRequestSchema.parse.mockImplementationOnce(() => {
      throw validationError;
    });

    const beforeTime = new Date().toISOString();

    validateCredentialRequest(
      mockRequest as Request,
      mockResponse as Response,
      mockNext
    );

    const afterTime = new Date().toISOString();
    const responseCall = (mockResponse.json as jest.Mock).mock.calls[0][0];

    expect(responseCall.timestamp).toBeDefined();
    expect(new Date(responseCall.timestamp).getTime()).toBeGreaterThanOrEqual(
      new Date(beforeTime).getTime()
    );
    expect(new Date(responseCall.timestamp).getTime()).toBeLessThanOrEqual(
      new Date(afterTime).getTime()
    );
  });
});
