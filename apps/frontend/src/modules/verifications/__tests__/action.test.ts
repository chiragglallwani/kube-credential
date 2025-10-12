import { verifyCredentialAction } from "@/modules/verifications/action";
import { verifyCredential } from "@/modules/verifications/service";

// Mock the service
jest.mock("../service");
const mockedVerifyCredential = verifyCredential as jest.MockedFunction<
  typeof verifyCredential
>;

describe("Verify Credential Action", () => {
  beforeEach(() => {
    mockedVerifyCredential.mockClear();
  });

  const mockAadhaarNumber = "123456789012";

  it("should successfully call service and return response", async () => {
    const mockResponse = {
      success: true,
      message: "Credential verified successfully",
      credentialId: "cred-123",
      issuedBy: "worker-pod-1",
      timestamp: "2023-12-25T10:30:00.000Z",
    };

    mockedVerifyCredential.mockResolvedValueOnce(mockResponse);

    const result = await verifyCredentialAction(mockAadhaarNumber);

    expect(mockedVerifyCredential).toHaveBeenCalledWith(mockAadhaarNumber);
    expect(result).toEqual(mockResponse);
  });

  it("should handle credential not found", async () => {
    const mockResponse = {
      success: false,
      message: "Credential not found",
      error: "No credential found for the provided Aadhaar number",
    };

    mockedVerifyCredential.mockResolvedValueOnce(mockResponse);

    const result = await verifyCredentialAction(mockAadhaarNumber);

    expect(mockedVerifyCredential).toHaveBeenCalledWith(mockAadhaarNumber);
    expect(result).toEqual(mockResponse);
  });

  it("should handle service errors", async () => {
    const mockError = {
      success: false,
      error: "Internal server error",
      message: "Failed to verify credential",
    };

    mockedVerifyCredential.mockResolvedValueOnce(mockError);

    const result = await verifyCredentialAction(mockAadhaarNumber);

    expect(mockedVerifyCredential).toHaveBeenCalledWith(mockAadhaarNumber);
    expect(result).toEqual(mockError);
  });

  it("should handle service exceptions", async () => {
    const error = new Error("Network error");
    mockedVerifyCredential.mockRejectedValueOnce(error);

    await expect(verifyCredentialAction(mockAadhaarNumber)).rejects.toThrow(
      "Network error",
    );
    expect(mockedVerifyCredential).toHaveBeenCalledWith(mockAadhaarNumber);
  });

  it("should handle different Aadhaar number formats", async () => {
    const aadhaarWithSpaces = "1234 5678 9012";

    mockedVerifyCredential.mockResolvedValueOnce({ success: true });

    await verifyCredentialAction(aadhaarWithSpaces);

    expect(mockedVerifyCredential).toHaveBeenCalledWith(aadhaarWithSpaces);
  });

  it("should handle empty Aadhaar number", async () => {
    const emptyAadhaar = "";

    mockedVerifyCredential.mockResolvedValueOnce({
      success: false,
      message: "Invalid Aadhaar number",
    });

    const result = await verifyCredentialAction(emptyAadhaar);

    expect(mockedVerifyCredential).toHaveBeenCalledWith(emptyAadhaar);
    expect(result.success).toBe(false);
  });
});
