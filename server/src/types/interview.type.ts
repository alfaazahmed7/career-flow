import { interviews } from "../drizzle/schema.js";

export type CreateInterviewServiceData = typeof interviews.$inferInsert;

export type UpdateInterviewServiceData = {
    type?: "hr" | "technical" | "screening" | "behavioral";
    date?: Date;
    time?: string;
    duration_minutes?: number;
    location?: string | null;
    meeting_url?: string | null;
    status?: "scheduled" | "completed" | "cancelled" | "rescheduled";
    outcome?: "pending" | "passed" | "failed";
};
