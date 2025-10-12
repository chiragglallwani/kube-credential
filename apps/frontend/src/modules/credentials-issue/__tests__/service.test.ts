import { issueCredential } from "../service";

// Mock fetch globally
global.fetch = jest.fn();

describe("Issue Credential Service", () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  const mockAadhaarData = {
    fullName: "John Doe",
    gender: "Male" as const,
    dob: "1990-01-01",
    aadhaarNumber: "123456789012",
    address: "123 Main Street, City, State - 12345",
  };

  it("should successfully issue credential", async () => {
    const mockResponse = {
      success: true,
      message: "Credential created successfully",
      credential: {
        credentialId: "cred-123",
        issuedAt: "2023-12-25T10:30:00.000Z",
        issuedBy: "worker-pod-1",
      },
    };

    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve(mockResponse),
    });

    const result = await issueCredential(mockAadhaarData);

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:3001/api/v1/credentials/issue",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ aadhaarData: mockAadhaarData }),
      },
    );

    expect(result).toEqual(mockResponse);
  });

  it("should handle credential already exists", async () => {
    const mockResponse = {
      success: false,
      message: "Credential Already Exist",
    };

    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve(mockResponse),
    });

    const result = await issueCredential(mockAadhaarData);

    expect(result).toEqual(mockResponse);
  });

  it("should handle server errors", async () => {
    const mockError = {
      success: false,
      error: "Internal server error",
      message: "Failed to create credential",
    };

    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve(mockError),
    });

    const result = await issueCredential(mockAadhaarData);

    expect(result).toEqual(mockError);
  });

  it("should handle network errors", async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error("Network error"));

    await expect(issueCredential(mockAadhaarData)).rejects.toThrow(
      "Network error",
    );
  });

  it("should handle invalid response", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.reject(new Error("Invalid JSON")),
    });

    await expect(issueCredential(mockAadhaarData)).rejects.toThrow(
      "Invalid JSON",
    );
  });

  it("should use correct environment variable for URL", async () => {
    const originalEnv = process.env.NEXT_PUBLIC_ISSUANCE_SERVICE_URL;
    process.env.NEXT_PUBLIC_ISSUANCE_SERVICE_URL = "https://custom-api.com";
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve({ success: true }),
    });

    await issueCredential(mockAadhaarData);

    expect(fetch).toHaveBeenCalledWith(
      "https://custom-api.com/api/v1/credentials/issue",
      expect.any(Object),
    );

    // Restore original environment variable
    process.env.NEXT_PUBLIC_ISSUANCE_SERVICE_URL = originalEnv;
  });
});
