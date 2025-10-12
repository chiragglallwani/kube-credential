"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CredentialController = void 0;
const credentialService_1 = require("@/services/credentialService");
class CredentialController {
    credentialService;
    constructor() {
        this.credentialService = new credentialService_1.CredentialService();
    }
    async issueCredential(req, res) {
        try {
            const requestData = req.body;
            const response = await this.credentialService.createCredential(requestData.aadhaarData);
            res.status(201).json(response);
        }
        catch (error) {
            console.error("Error issuing credential:", error);
            const response = {
                message: `Failed to create Credential ${error.message}`,
            };
            res.status(500).json(response);
        }
    }
}
exports.CredentialController = CredentialController;
//# sourceMappingURL=credentialController.js.map