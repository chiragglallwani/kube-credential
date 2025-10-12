CREATE TABLE IF NOT EXISTS "aadhaar_credentials" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"credential_id" varchar(50) NOT NULL,
	"holder_name" varchar(100) NOT NULL,
	"gender" varchar(10) NOT NULL,
	"date_of_birth" varchar(10) NOT NULL,
	"address" text NOT NULL,
	"issued_at" timestamp DEFAULT now() NOT NULL,
	"issued_by" varchar(100) DEFAULT 'system-pod' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "aadhaar_credentials_credential_id_unique" UNIQUE("credential_id")
);
