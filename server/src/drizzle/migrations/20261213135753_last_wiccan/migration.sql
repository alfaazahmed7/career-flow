CREATE TYPE "current_status" AS ENUM('applied', 'shortlisted', 'rejected', 'offered', 'interview_scheduled', 'interview_completed');--> statement-breakpoint
CREATE TYPE "job_type" AS ENUM('full_time', 'part_time', 'internship', 'contract');--> statement-breakpoint
CREATE TYPE "workplace_type" AS ENUM('on_site', 'remote', 'hybrid');--> statement-breakpoint
CREATE TABLE "applications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"user_id" uuid NOT NULL,
	"title" varchar(255) NOT NULL,
	"company_name" varchar(255) NOT NULL,
	"job_type" "job_type" NOT NULL,
	"workplace_type" "workplace_type" NOT NULL,
	"current_status" "current_status" DEFAULT 'applied'::"current_status" NOT NULL,
	"url" text,
	"date" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "applications" ADD CONSTRAINT "applications_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE;