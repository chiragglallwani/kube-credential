import { Request, Response } from "express";
export declare class VerificationController {
    private verificationService;
    constructor();
    initialize(): Promise<void>;
    verifyCredential(req: Request, res: Response): Promise<void>;
    close(): Promise<void>;
}
//# sourceMappingURL=verificationController.d.ts.map