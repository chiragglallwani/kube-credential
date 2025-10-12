// Jest globals are available without import

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Mock environment variables
process.env.DATABASE_URL = "postgresql://chiraglalwani@localhost:5432/test_db";
process.env.WORKER_POD = "test-pod";

// Mock drizzle-orm
jest.mock("drizzle-orm/postgres-js", () => ({
  drizzle: jest.fn(() => ({
    select: jest.fn().mockReturnThis(),
    from: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    insert: jest.fn().mockReturnThis(),
    values: jest.fn().mockReturnThis(),
    returning: jest.fn().mockReturnThis(),
  })),
}));

jest.mock("drizzle-orm/postgres-js/migrator", () => ({
  migrate: jest.fn(),
}));

jest.mock("postgres", () => {
  return jest.fn(() => ({
    end: jest.fn(),
  }));
});

// Mock the shared package
jest.mock("@kube-credential/shared", () => ({
  generateCredentialId: jest.fn(
    (aadhaarNumber: string) => `cred_${aadhaarNumber}`
  ),
  aadhaarCredentials: {
    credentialId: "credential_id",
    holderName: "holder_name",
    gender: "gender",
    dateOfBirth: "date_of_birth",
    address: "address",
    issuedAt: "issued_at",
    issuedBy: "issued_by",
    $inferInsert: {},
  },
}));

// Mock the database schema
jest.mock("@kube-credential/shared/src/database/schema", () => ({
  aadhaarCredentials: {
    credentialId: "credential_id",
    holderName: "holder_name",
    gender: "gender",
    dateOfBirth: "date_of_birth",
    address: "address",
    issuedAt: "issued_at",
    issuedBy: "issued_by",
  },
}));

// Add a simple test to avoid "no tests" error
describe("Test Setup", () => {
  it("should have Jest globals available", () => {
    expect(jest).toBeDefined();
    expect(describe).toBeDefined();
    expect(it).toBeDefined();
    expect(expect).toBeDefined();
  });
});
