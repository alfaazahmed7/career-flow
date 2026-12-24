import { applications, currentStatus } from "../drizzle/schema.js";

export type createApplicationServiceData = typeof applications.$inferInsert;

export type UpdateApplicationInput = {
    title?: string;
    company_name?: string;
    job_type?: "full_time" | "part_time" | "internship" | "contract";
    workplace_type?: "on_site" | "remote" | "hybrid";
    current_status?:
    | "applied"
    | "shortlisted"
    | "rejected"
    | "offered"
    | "interview_scheduled"
    | "interview_completed";
    url?: string | null;
    date?: Date;
};

export type ApplicationStatus = (typeof currentStatus.enumValues)[number];