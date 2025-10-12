import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/database/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://kube_credential:kube_credential_assignment@localhost:5432/kube_credential",
  },
  verbose: true,
  strict: true,
});
