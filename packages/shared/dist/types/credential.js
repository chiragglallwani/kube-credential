"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verificationResponseSchema = exports.verificationRequestSchema = exports.CredentialFailedResponseSchema = exports.credentialResponseSchema = exports.credentialRequestSchema = exports.apiResponseSchema = exports.aadhaarFormDataSchema = void 0;
const zod_1 = require("zod");
// Aadhaar Form Data Schema - matches frontend exactly
exports.aadhaarFormDataSchema = zod_1.z.object({
    fullName: zod_1.z
        .string()
        .min(2, "Full Name is required")
        .max(28, "Name is too long, keep only first name and last name"),
    gender: zod_1.z.enum(["Male", "Female", "Other"], {
        message: "Select gender",
    }),
    dob: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/i, "Date of Birth is required"),
    aadhaarNumber: zod_1.z
        .string()
        .transform((v) => v.replace(/\s/g, ""))
        .refine((v) => /^\d{12}$/.test(v), "12 digits required"),
    address: zod_1.z
        .string()
        .min(10, "Address is required")
        .max(75, "Address is too long"),
});
// API Response Schema
exports.apiResponseSchema = zod_1.z.object({
    success: zod_1.z.boolean(),
    data: zod_1.z.any().optional(),
    error: zod_1.z.string().optional(),
    message: zod_1.z.string().optional(),
    timestamp: zod_1.z.string(),
});
// API Request schema - matches frontend data
exports.credentialRequestSchema = zod_1.z.object({
    aadhaarData: exports.aadhaarFormDataSchema,
    issuedBy: zod_1.z.string().min(2).max(100).optional(),
});
// Credential Response Schema
exports.credentialResponseSchema = zod_1.z.object({
    message: zod_1.z.string(),
    credential: zod_1.z
        .object({
        issuedAt: zod_1.z.string(),
        issuedBy: zod_1.z.string(),
    })
        .optional(),
});
exports.CredentialFailedResponseSchema = zod_1.z.object({
    message: zod_1.z.string(),
    error: zod_1.z.string(),
});
// Verification Request Schema
exports.verificationRequestSchema = zod_1.z.object({
    aadhaarNumber: zod_1.z
        .string()
        .transform((v) => v.replace(/\s/g, ""))
        .refine((v) => /^\d{12}$/.test(v), "12 digits required"),
});
// Verification Response Schema
exports.verificationResponseSchema = zod_1.z.object({
    issuedBy: zod_1.z.string(),
    message: zod_1.z.string().optional(),
    timestamp: zod_1.z.string(),
});
//# sourceMappingURL=credential.js.map