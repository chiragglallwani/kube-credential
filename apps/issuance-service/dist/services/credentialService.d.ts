import { AadhaarFormData, CredentialResponse, AadhaarDBType } from "@kube-credential/shared";
export declare class CredentialService {
    checkCredentialExists(aadhaarNumber: string): Promise<AadhaarDBType | null>;
    createCredential(aadhaarData: AadhaarFormData): Promise<CredentialResponse>;
    getEncryptedData(aadhaarData: AadhaarFormData): {
        credentialId: string;
        aadhaarData: AadhaarFormData;
    };
}
//# sourceMappingURL=credentialService.d.ts.map