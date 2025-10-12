"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.credentialRoutes = void 0;
const express_1 = require("express");
const validation_1 = require("../middleware/validation");
const credentialController_1 = require("../controllers/credentialController");
const credentialController = new credentialController_1.CredentialController();
const router = (0, express_1.Router)();
exports.credentialRoutes = router;
router.post("/issue", validation_1.validateCredentialRequest, credentialController.issueCredential.bind(credentialController));
//# sourceMappingURL=credentialRoutes.js.map