// Jest globals are available without import
import { Request, Response, NextFunction } from "express";
import { errorHandler } from "../../middleware/errorHandler";

describe("Error Handler Middleware", () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    jest.clearAllMocks();

    mockRequest = {
      method: "POST",
      url: "/api/v1/credentials/issue",
      body: {},
    };

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    mockNext = jest.fn();
  });

  it("should handle errors in development mode", () => {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = "development";

    const error = new Error("Test error message");

    errorHandler(
      error,
      mockRequest as Request,
      mockResponse as Response,
      mockNext
    );

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: "Internal server error",
      message: "Test error message",
      timestamp: expect.any(String),
    });

    process.env.NODE_ENV = originalEnv;
  });

  it("should handle errors in production mode", () => {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = "production";

    const error = new Error("Test error message");

    errorHandler(
      error,
      mockRequest as Request,
      mockResponse as Response,
      mockNext
    );

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: "Internal server error",
      message: "Something went wrong",
      timestamp: expect.any(String),
    });

    process.env.NODE_ENV = originalEnv;
  });

  it("should handle errors without message", () => {
    const error = new Error();
    error.message = "";

    errorHandler(
      error,
      mockRequest as Request,
      mockResponse as Response,
      mockNext
    );

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: "Internal server error",
      message: expect.any(String),
      timestamp: expect.any(String),
    });
  });

  it("should include timestamp in response", () => {
    const error = new Error("Test error");
    const beforeTime = new Date().toISOString();

    errorHandler(
      error,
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
