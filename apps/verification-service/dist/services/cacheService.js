"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheService = void 0;
const redis_1 = require("redis");
class CacheService {
    client;
    isConnected = false;
    constructor() {
        this.client = (0, redis_1.createClient)({
            url: process.env.REDIS_URL || "redis://localhost:6379",
            socket: {
                connectTimeout: 5000,
            },
        });
        this.client.on("error", (err) => {
            console.error("Redis Client Error:", err);
            this.isConnected = false;
        });
        this.client.on("connect", () => {
            console.log("Redis connected successfully");
            this.isConnected = true;
        });
        this.client.on("disconnect", () => {
            console.log("Redis disconnected");
            this.isConnected = false;
        });
    }
    async connect() {
        try {
            if (!this.isConnected) {
                await this.client.connect();
            }
        }
        catch (error) {
            console.error("Failed to connect to Redis:", error);
            throw new Error("Redis connection failed");
        }
    }
    async disconnect() {
        try {
            if (this.isConnected) {
                await this.client.disconnect();
            }
        }
        catch (error) {
            console.error("Failed to disconnect from Redis:", error);
        }
    }
    generateKey(key) {
        return `key:${key}`;
    }
    async getValue(redisKey) {
        try {
            if (!this.isConnected) {
                return null;
            }
            const key = this.generateKey(redisKey);
            const cachedData = await this.client.get(key);
            if (!cachedData) {
                return null;
            }
            return JSON.parse(cachedData);
        }
        catch (error) {
            console.error("Error getting credential from cache:", error);
            return null;
        }
    }
    async setCredential(redisKey, value, ttlSeconds = 3600) {
        try {
            if (!this.isConnected) {
                return;
            }
            const key = this.generateKey(redisKey);
            await this.client.setEx(key, ttlSeconds, JSON.stringify(value));
        }
        catch (error) {
            console.error("Error setting credential in cache:", error);
        }
    }
    async deleteCredential(redisKey) {
        try {
            if (!this.isConnected) {
                return;
            }
            const key = this.generateKey(redisKey);
            await this.client.del(key);
        }
        catch (error) {
            console.error("Error deleting credential from cache:", error);
        }
    }
    isCacheAvailable() {
        return this.isConnected;
    }
    async getStats() {
        try {
            if (!this.isConnected) {
                return {
                    isConnected: false,
                    keyCount: 0,
                };
            }
            const info = await this.client.info("keyspace");
            const keyCount = info.match(/keys=(\d+)/)?.[1]
                ? parseInt(info.match(/keys=(\d+)/)?.[1] || "0")
                : 0;
            return {
                isConnected: true,
                keyCount,
            };
        }
        catch (error) {
            console.error("Error getting cache stats:", error);
            return {
                isConnected: false,
                keyCount: 0,
            };
        }
    }
}
exports.CacheService = CacheService;
//# sourceMappingURL=cacheService.js.map