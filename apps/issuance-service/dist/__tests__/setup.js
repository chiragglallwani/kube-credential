"use strict";
global.console = {
    ...console,
    log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
};
process.env.DATABASE_URL = "postgresql://test:test@localhost:5432/test_db";
process.env.WORKER_POD = "test-pod";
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
jest.mock("@kube-credential/shared", () => ({
    generateCredentialId: jest.fn((aadhaarNumber) => `cred_${aadhaarNumber}`),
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
describe("Test Setup", () => {
    it("should have Jest globals available", () => {
        expect(jest).toBeDefined();
        expect(describe).toBeDefined();
        expect(it).toBeDefined();
        expect(expect).toBeDefined();
    });
});
//# sourceMappingURL=setup.js.map