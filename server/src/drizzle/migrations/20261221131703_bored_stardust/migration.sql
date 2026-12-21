CREATE TYPE "interview_outcome" AS ENUM('pending', 'passed', 'failed');--> statement-breakpoint
CREATE TYPE "interview_status" AS ENUM('shceduled', 'completed', 'cancelled', 'reshceduled');--> statement-breakpoint
CREATE TYPE "interview_type" AS ENUM('hr', 'technical', 'screeening', 'behavioral');--> statement-breakpoint
CREATE TABLE "interviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"application_id" uuid NOT NULL,
	"type" "interview_type" NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"time" time NOT NULL,
	"duration_minutes" integer NOT NULL,
	"location" varchar(255),
	"status" "interview_status" DEFAULT 'shceduled'::"interview_status",
	"outcome" "interview_outcome" DEFAULT 'pending'::"interview_outcome",
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "interview_duration_positive" CHECK ("duration_minutes" > 0)
);
--> statement-breakpoint
ALTER TABLE "interviews" ADD CONSTRAINT "interviews_application_id_applications_id_fkey" FOREIGN KEY ("application_id") REFERENCES "applications"("id") ON DELETE CASCADE;