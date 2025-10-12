"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const dotenv_1 = __importDefault(require("dotenv"));
const connection_1 = require("./database/connection");
const verificationRoutes_1 = __importDefault(require("./routes/verificationRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3002;
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
}));
app.use((0, morgan_1.default)("combined"));
app.use(express_1.default.json({ limit: "10mb" }));
app.use(express_1.default.urlencoded({ extended: true }));
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        service: "verification-service",
        timestamp: new Date().toISOString(),
    });
});
app.use("/api/v1/verification", verificationRoutes_1.default);
app.use("*", (req, res) => {
    res.status(404).json({
        success: false,
        error: "Not Found",
        message: "The requested resource was not found",
        timestamp: new Date().toISOString(),
    });
});
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({
        success: false,
        error: "Internal Server Error",
        message: "An unexpected error occurred",
        timestamp: new Date().toISOString(),
    });
});
process.on("SIGINT", async () => {
    console.log("\nShutting down verification service...");
    await (0, connection_1.closeDatabase)();
    process.exit(0);
});
process.on("SIGTERM", async () => {
    console.log("\nShutting down verification service...");
    await (0, connection_1.closeDatabase)();
    process.exit(0);
});
const startServer = async () => {
    try {
        app.listen(PORT, () => {
            console.log(`Verification service running on port ${PORT}`);
            console.log(`Health check: http://localhost:${PORT}/health`);
            console.log(`API docs: http://localhost:${PORT}/api/v1/verification`);
        });
    }
    catch (error) {
        console.error("Failed to start verification service:", error);
        process.exit(1);
    }
};
startServer();
//# sourceMappingURL=index.js.map