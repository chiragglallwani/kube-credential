import { issueCredentialAction } from "../action";
import { issueCredential } from "../service";

// Mock the service
jest.mock("../service");
const mockedIssueCredential = issueCredential as jest.MockedFunction<
  typeof issueCredential
>;

describe("Issue Credential Action", () => {
  beforeEach(() => {
    mockedIssueCredential.mockClear();
  });

  const mockAadhaarData = {
    fullName: "John Doe",
    gender: "Male" as const,
    dob: "1990-01-01",
    aadhaarNumber: "123456789012",
    address: "123 Main Street, City, State - 12345",
  };

  it("should successfully call service and return response", async () => {
    const mockResponse = {
      success: true,
      message: "Credential created successfully",
      credential: {
        credentialId: "cred-123",
        issuedAt: "2023-12-25T10:30:00.000Z",
        issuedBy: "worker-pod-1",
      },
    };

    mockedIssueCredential.mockResolvedValueOnce(mockResponse);

    const result = await issueCredentialAction(mockAadhaarData);

    expect(mockedIssueCredential).toHaveBeenCalledWith(mockAadhaarData);
    expect(result).toEqual(mockResponse);
  });

  it("should handle service errors", async () => {
    const mockError = {
      success: false,
      error: "Internal server error",
      message: "Failed to create credential",
    };

    mockedIssueCredential.mockResolvedValueOnce(mockError);

    const result = await issueCredentialAction(mockAadhaarData);

    expect(mockedIssueCredential).toHaveBeenCalledWith(mockAadhaarData);
    expect(result).toEqual(mockError);
  });

  it("should handle service exceptions", async () => {
    const error = new Error("Network error");
    mockedIssueCredential.mockRejectedValueOnce(error);

    await expect(issueCredentialAction(mockAadhaarData)).rejects.toThrow(
      "Network error",
    );
    expect(mockedIssueCredential).toHaveBeenCalledWith(mockAadhaarData);
  });

  it("should handle credential already exists response", async () => {
    const mockResponse = {
      success: false,
      message: "Credential Already Exist",
    };

    mockedIssueCredential.mockResolvedValueOnce(mockResponse);

    const result = await issueCredentialAction(mockAadhaarData);

    expect(result).toEqual(mockResponse);
  });

  it("should pass through different Aadhaar data formats", async () => {
    const dataWithSpaces = {
      ...mockAadhaarData,
      aadhaarNumber: "1234 5678 9012",
    };

    mockedIssueCredential.mockResolvedValueOnce({ success: true });

    await issueCredentialAction(dataWithSpaces);

    expect(mockedIssueCredential).toHaveBeenCalledWith(dataWithSpaces);
  });
});
