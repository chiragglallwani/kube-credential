"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCredentialRequest = void 0;
const shared_1 = require("@kube-credential/shared");
const validateCredentialRequest = (req, res, next) => {
    try {
        const validatedData = shared_1.credentialRequestSchema.parse(req.body);
        req.body = validatedData;
        next();
    }
    catch (error) {
        console.error("Validation error:", error);
        const response = {
            success: false,
            error: "Validation failed",
            message: error.errors?.map((err) => err.message).join(", ") ||
                "Invalid request data",
            timestamp: new Date().toISOString(),
        };
        res.status(400).json(response);
    }
};
exports.validateCredentialRequest = validateCredentialRequest;
//# sourceMappingURL=validation.js.map