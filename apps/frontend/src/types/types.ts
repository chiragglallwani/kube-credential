import { z } from "zod";
export const AadhaarSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full Name is required")
    .max(28, "Name is tool long, keep only first name and last name"),
  gender: z.enum(["Male", "Female", "Other"], {
    message: "Select gender",
  }),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/i, "Date of Birth is required"),
  aadhaarNumber: z
    .string()
    .transform((v) => v.replace(/\s/g, ""))
    .refine((v) => /^\d{12}$/.test(v), "12 digits required"),
  address: z
    .string()
    .min(10, "Address is required")
    .max(75, "Address is too long"),
});

export type AadhaarFormData = z.infer<typeof AadhaarSchema>;

export const VerificationSchema = z.object({
  aadhaarNumber: z
    .string()
    .transform((v) => v.replace(/\s/g, ""))
    .refine((v) => /^\d{12}$/.test(v), "12 digits required"),
});

export type VerificationFormData = z.infer<typeof VerificationSchema>;

export type ResponseType = {
  success: boolean;
  message: string;
  credential?: {
    issuedAt: string;
    issuedBy: string;
  };
  error?: string;
};
