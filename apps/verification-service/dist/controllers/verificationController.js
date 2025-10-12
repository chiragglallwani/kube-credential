"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VerificationController = void 0;
const verificationService_1 = require("../services/verificationService");
const shared_1 = require("@kube-credential/shared");
class VerificationController {
    verificationService;
    constructor() {
        this.verificationService = new verificationService_1.VerificationService();
    }
    async initialize() {
        await this.verificationService.initialize();
    }
    async verifyCredential(req, res) {
        try {
            const validationResult = shared_1.verificationRequestSchema.safeParse(req.body);
            if (!validationResult.success) {
                const response = {
                    success: false,
                    error: "Invalid request data",
                    message: validationResult.error.issues
                        .map((e) => e.message)
                        .join(", "),
                    timestamp: new Date().toISOString(),
                };
                res.status(400).json(response);
                return;
            }
            const { aadhaarNumber } = validationResult.data;
            const verificationResult = await this.verificationService.verifyCredential(aadhaarNumber);
            const response = {
                success: true,
                issuedBy: verificationResult.issuedBy,
                timestamp: verificationResult.issuedAt,
            };
            res.status(200).json(response);
        }
        catch (error) {
            console.error("Error in verifyCredential controller:", error);
            const response = {
                success: false,
                error: "Internal server error",
                message: "Failed to verify credential",
                timestamp: new Date().toISOString(),
            };
            res.status(500).json(response);
        }
    }
    async close() {
        await this.verificationService.close();
    }
}
exports.VerificationController = VerificationController;
//# sourceMappingURL=verificationController.js.map