import { z } from "zod";

// Aadhaar Form Data Schema - matches frontend exactly
export const aadhaarFormDataSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full Name is required")
    .max(28, "Name is too long, keep only first name and last name"),
  gender: z.enum(["Male", "Female", "Other"], {
    message: "Select gender",
  }),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/i, "Date of Birth is required"),
  aadhaarNumber: z
    .string()
    .transform((v: string) => v.replace(/\s/g, ""))
    .refine((v: string) => /^\d{12}$/.test(v), "12 digits required"),
  address: z
    .string()
    .min(10, "Address is required")
    .max(75, "Address is too long"),
});

// API Response Schema
export const apiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  error: z.string().optional(),
  message: z.string().optional(),
  timestamp: z.string(),
});

// API Request schema - matches frontend data
export const credentialRequestSchema = z.object({
  aadhaarData: aadhaarFormDataSchema,
  issuedBy: z.string().min(2).max(100).optional(),
});

// Credential Response Schema
export const credentialResponseSchema = z.object({
  message: z.string(),
  credential: z
    .object({
      issuedAt: z.string(),
      issuedBy: z.string(),
    })
    .optional(),
});

export const CredentialFailedResponseSchema = z.object({
  message: z.string(),
  error: z.string(),
});

// Verification Request Schema
export const verificationRequestSchema = z.object({
  aadhaarNumber: z
    .string()
    .transform((v: string) => v.replace(/\s/g, ""))
    .refine((v: string) => /^\d{12}$/.test(v), "12 digits required"),
});

// Verification Response Schema
export const verificationResponseSchema = z.object({
  issuedBy: z.string(),
  message: z.string().optional(),
  timestamp: z.string(),
});

// Type exports
export type AadhaarDBType = {
  id: string;
  credentialId: string;
  issuedAt: Date;
  issuedBy: string;
  gender: string;
  address: string;
  holderName: string;
  dateOfBirth: string;
  createdAt: Date;
};
export type AadhaarFormData = z.infer<typeof aadhaarFormDataSchema>;
export type CredentialRequest = z.infer<typeof credentialRequestSchema>;
export type CredentialResponse = z.infer<typeof credentialResponseSchema>;
export type CredentialFailedResponse = z.infer<
  typeof CredentialFailedResponseSchema
>;
export type VerificationRequest = z.infer<typeof verificationRequestSchema>;
export type ApiResponse<T = any> = z.infer<typeof apiResponseSchema> & {
  data?: T;
};
export type VerificationResponse = z.infer<typeof verificationResponseSchema>;
