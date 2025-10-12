import { verifyCredential } from "../service";

// Mock fetch globally
global.fetch = jest.fn();

describe("Verify Credential Service", () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  const mockAadhaarNumber = "123456789012";

  it("should successfully verify credential", async () => {
    const mockResponse = {
      success: true,
      message: "Credential verified successfully",
      credentialId: "cred-123",
      issuedBy: "worker-pod-1",
      timestamp: "2023-12-25T10:30:00.000Z",
    };

    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve(mockResponse),
    });

    const result = await verifyCredential(mockAadhaarNumber);

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:3002/api/v1/verification/verify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ aadhaarNumber: mockAadhaarNumber }),
      },
    );

    expect(result).toEqual(mockResponse);
  });

  it("should handle credential not found", async () => {
    const mockResponse = {
      success: false,
      message: "Credential not found",
      error: "No credential found for the provided Aadhaar number",
    };

    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve(mockResponse),
    });

    const result = await verifyCredential(mockAadhaarNumber);

    expect(result).toEqual(mockResponse);
  });

  it("should handle server errors", async () => {
    const mockError = {
      success: false,
      error: "Internal server error",
      message: "Failed to verify credential",
    };

    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve(mockError),
    });

    const result = await verifyCredential(mockAadhaarNumber);

    expect(result).toEqual(mockError);
  });

  it("should handle network errors", async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error("Network error"));

    await expect(verifyCredential(mockAadhaarNumber)).rejects.toThrow(
      "Network error",
    );
  });

  it("should handle invalid response", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.reject(new Error("Invalid JSON")),
    });

    await expect(verifyCredential(mockAadhaarNumber)).rejects.toThrow(
      "Invalid JSON",
    );
  });

  it("should use correct environment variable for URL", async () => {
    const originalEnv = process.env.NEXT_PUBLIC_VERIFICATION_SERVICE_URL;
    process.env.NEXT_PUBLIC_VERIFICATION_SERVICE_URL =
      "https://custom-verification-api.com";
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve({ success: true }),
    });

    await verifyCredential(mockAadhaarNumber);

    expect(fetch).toHaveBeenCalledWith(
      "https://custom-verification-api.com/api/v1/verification/verify",
      expect.any(Object),
    );

    // Restore original environment variable
    process.env.NEXT_PUBLIC_VERIFICATION_SERVICE_URL = originalEnv;
  });

  it("should handle different Aadhaar number formats", async () => {
    const aadhaarWithSpaces = "1234 5678 9012";

    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve({ success: true }),
    });

    await verifyCredential(aadhaarWithSpaces);

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:3002/api/v1/verification/verify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ aadhaarNumber: aadhaarWithSpaces }),
      },
    );
  });
});
