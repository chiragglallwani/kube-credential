import { createClient, RedisClientType } from "redis";

export class CacheService {
  private client: RedisClientType;
  private isConnected: boolean = false;

  constructor() {
    this.client = createClient({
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

  /**
   * Connect to Redis
   */
  async connect(): Promise<void> {
    try {
      if (!this.isConnected) {
        await this.client.connect();
      }
    } catch (error) {
      console.error("Failed to connect to Redis:", error);
      throw new Error("Redis connection failed");
    }
  }

  /**
   * Disconnect from Redis
   */
  async disconnect(): Promise<void> {
    try {
      if (this.isConnected) {
        await this.client.disconnect();
      }
    } catch (error) {
      console.error("Failed to disconnect from Redis:", error);
    }
  }

  /**
   * Generate cache key for credential ID
   */
  private generateKey(key: string): string {
    return `key:${key}`;
  }

  /**
   * Get credential from cache
   */
  async getValue(redisKey: string): Promise<Record<string, string> | null> {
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
    } catch (error) {
      console.error("Error getting credential from cache:", error);
      return null;
    }
  }

  /**
   * Set credential in cache
   */
  async setCredential(
    redisKey: string,
    value: Record<string, string>,
    ttlSeconds: number = 3600
  ): Promise<void> {
    try {
      if (!this.isConnected) {
        return;
      }

      const key = this.generateKey(redisKey);
      await this.client.setEx(key, ttlSeconds, JSON.stringify(value));
    } catch (error) {
      console.error("Error setting credential in cache:", error);
    }
  }

  /**
   * Delete credential from cache
   */
  async deleteCredential(redisKey: string): Promise<void> {
    try {
      if (!this.isConnected) {
        return;
      }

      const key = this.generateKey(redisKey);
      await this.client.del(key);
    } catch (error) {
      console.error("Error deleting credential from cache:", error);
    }
  }

  /**
   * Check if cache is available
   */
  isCacheAvailable(): boolean {
    return this.isConnected;
  }

  /**
   * Get cache statistics
   */
  async getStats(): Promise<{
    isConnected: boolean;
    keyCount: number;
  }> {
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
    } catch (error) {
      console.error("Error getting cache stats:", error);
      return {
        isConnected: false,
        keyCount: 0,
      };
    }
  }
}
