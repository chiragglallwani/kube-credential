export declare class CacheService {
    private client;
    private isConnected;
    constructor();
    connect(): Promise<void>;
    disconnect(): Promise<void>;
    private generateKey;
    getValue(redisKey: string): Promise<Record<string, string> | null>;
    setCredential(redisKey: string, value: Record<string, string>, ttlSeconds?: number): Promise<void>;
    deleteCredential(redisKey: string): Promise<void>;
    isCacheAvailable(): boolean;
    getStats(): Promise<{
        isConnected: boolean;
        keyCount: number;
    }>;
}
//# sourceMappingURL=cacheService.d.ts.map