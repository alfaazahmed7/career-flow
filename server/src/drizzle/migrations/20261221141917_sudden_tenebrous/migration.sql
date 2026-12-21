ALTER TABLE "interviews" ALTER COLUMN "status" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "interviews" ALTER COLUMN "status" DROP DEFAULT;--> statement-breakpoint
DROP TYPE "interview_status";--> statement-breakpoint
CREATE TYPE "interview_status" AS ENUM('scheduled', 'completed', 'cancelled', 'rescheduled');--> statement-breakpoint
ALTER TABLE "interviews" ALTER COLUMN "status" SET DATA TYPE "interview_status" USING "status"::"interview_status";--> statement-breakpoint
ALTER TABLE "interviews" ALTER COLUMN "status" SET DEFAULT 'scheduled'::"interview_status";--> statement-breakpoint
ALTER TABLE "interviews" ALTER COLUMN "type" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "interview_type";--> statement-breakpoint
CREATE TYPE "interview_type" AS ENUM('hr', 'technical', 'screening', 'behavioral');--> statement-breakpoint
ALTER TABLE "interviews" ALTER COLUMN "type" SET DATA TYPE "interview_type" USING "type"::"interview_type";