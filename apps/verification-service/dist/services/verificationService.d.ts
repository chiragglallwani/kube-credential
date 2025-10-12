import { VerificationResponse } from "@kube-credential/shared";
export declare class VerificationService {
    private cacheService;
    constructor();
    initialize(): Promise<void>;
    verifyCredential(aadhaarNumber: string): Promise<VerificationResponse>;
    invalidateCredential(credentialId: string): Promise<void>;
    getCacheStats(): Promise<{
        isConnected: boolean;
        keyCount: number;
    }>;
    close(): Promise<void>;
}
//# sourceMappingURL=verificationService.d.ts.map