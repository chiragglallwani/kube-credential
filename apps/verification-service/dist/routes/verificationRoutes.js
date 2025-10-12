"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const verificationController_1 = require("../controllers/verificationController");
const router = (0, express_1.Router)();
const verificationController = new verificationController_1.VerificationController();
verificationController.initialize().catch(console.error);
router.post("/verify", verificationController.verifyCredential.bind(verificationController));
exports.default = router;
//# sourceMappingURL=verificationRoutes.js.map