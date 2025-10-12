import { z } from "zod";
export declare const aadhaarFormDataSchema: z.ZodObject<{
    fullName: z.ZodString;
    gender: z.ZodEnum<{
        Male: "Male";
        Female: "Female";
        Other: "Other";
    }>;
    dob: z.ZodString;
    aadhaarNumber: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    address: z.ZodString;
}, z.core.$strip>;
export declare const apiResponseSchema: z.ZodObject<{
    success: z.ZodBoolean;
    data: z.ZodOptional<z.ZodAny>;
    error: z.ZodOptional<z.ZodString>;
    message: z.ZodOptional<z.ZodString>;
    timestamp: z.ZodString;
}, z.core.$strip>;
export declare const credentialRequestSchema: z.ZodObject<{
    aadhaarData: z.ZodObject<{
        fullName: z.ZodString;
        gender: z.ZodEnum<{
            Male: "Male";
            Female: "Female";
            Other: "Other";
        }>;
        dob: z.ZodString;
        aadhaarNumber: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        address: z.ZodString;
    }, z.core.$strip>;
    issuedBy: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const credentialResponseSchema: z.ZodObject<{
    message: z.ZodString;
    credential: z.ZodOptional<z.ZodObject<{
        issuedAt: z.ZodString;
        issuedBy: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const CredentialFailedResponseSchema: z.ZodObject<{
    message: z.ZodString;
    error: z.ZodString;
}, z.core.$strip>;
export declare const verificationRequestSchema: z.ZodObject<{
    aadhaarNumber: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
}, z.core.$strip>;
export declare const verificationResponseSchema: z.ZodObject<{
    issuedBy: z.ZodString;
    message: z.ZodOptional<z.ZodString>;
    timestamp: z.ZodString;
}, z.core.$strip>;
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
export type CredentialFailedResponse = z.infer<typeof CredentialFailedResponseSchema>;
export type VerificationRequest = z.infer<typeof verificationRequestSchema>;
export type ApiResponse<T = any> = z.infer<typeof apiResponseSchema> & {
    data?: T;
};
export type VerificationResponse = z.infer<typeof verificationResponseSchema>;
//# sourceMappingURL=credential.d.ts.map