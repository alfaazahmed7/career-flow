export const APPLICATION_STATUSES = [
    "applied",
    "shortlisted",
    "interview_scheduled",
    "interview_completed",
    "offered",
    "rejected",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const ACTIVE_APPLICATION_STATUSES = [
    "applied",
    "shortlisted",
    "interview_scheduled",
    "interview_completed",
] as const;

export const INTERVIEW_STATUSES = [
    "scheduled",
    "completed",
    "cancelled",
    "rescheduled",
] as const;

export const INTERVIEW_OUTCOMES = ["pending", "passed", "failed"] as const;