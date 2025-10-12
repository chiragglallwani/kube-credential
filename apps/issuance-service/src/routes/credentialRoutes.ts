import { Router } from "express";
import { validateCredentialRequest } from "../middleware/validation";
import { CredentialController } from "../controllers/credentialController";
import { errorHandler } from "../middleware/errorHandler";

const credentialController = new CredentialController();

const router: Router = Router();

// POST /api/v1/credentials/issue - Issue a new credential
router.post(
  "/issue",
  validateCredentialRequest,
  credentialController.issueCredential.bind(credentialController),
  errorHandler
);

export { router as credentialRoutes };
