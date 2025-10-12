import postgres from "postgres";
import * as schema from "@kube-credential/shared/src/database/schema";
export declare const db: import("drizzle-orm/postgres-js").PostgresJsDatabase<typeof schema> & {
    $client: postgres.Sql<{}>;
};
export declare const closeDatabase: () => Promise<void>;
//# sourceMappingURL=connection.d.ts.map