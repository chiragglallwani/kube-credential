import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { closeDatabase } from "./database/connection";
import verificationRoutes from "./routes/verificationRoutes";

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3002;

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);
app.use(morgan("combined"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "verification-service",
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use("/api/v1/verification", verificationRoutes);

app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    error: "Not Found",
    message: "The requested resource was not found",
    timestamp: new Date().toISOString(),
  });
});

app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error("Unhandled error:", err);

    res.status(500).json({
      success: false,
      error: "Internal Server Error",
      message: "An unexpected error occurred",
      timestamp: new Date().toISOString(),
    });
  }
);

process.on("SIGINT", async () => {
  console.log("\nShutting down verification service...");
  await closeDatabase();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("\nShutting down verification service...");
  await closeDatabase();
  process.exit(0);
});

const startServer = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`Verification service running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error("Failed to start verification service:", error);
    process.exit(1);
  }
};

startServer();
