import { Router } from "express";
import { VerificationController } from "../controllers/verificationController";

const router: Router = Router();
const verificationController = new VerificationController();

verificationController.initialize().catch(console.error);

// Verification routes
router.post(
  "/verify",
  verificationController.verifyCredential.bind(verificationController)
);

export default router;
