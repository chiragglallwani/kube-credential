"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (error, req, res, next) => {
    console.error("Unhandled error:", error);
    const response = {
        success: false,
        error: "Internal server error",
        message: process.env.NODE_ENV === "development"
            ? error.message
            : "Something went wrong",
        timestamp: new Date().toISOString(),
    };
    res.status(500).json(response);
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map