import { applications, interviews } from "../drizzle/schema.js";

export type ApplicationRecord = typeof applications.$inferSelect;
export type InterviewRecord = typeof interviews.$inferSelect;

export interface DashboardStatistics {
    totalApplications: number;
    activeApplications: number;
    shortlistedApplications: number;
    totalInterviews: number;
    offersReceived: number;
    rejectedApplications: number;
}

export interface ApplicationStatusOverview {
    applied: number;
    shortlisted: number;
    interview_scheduled: number;
    interview_completed: number;
    offered: number;
    rejected: number;
}

export interface UpcomingInterview {
    id: string;
    application_id: string;
    type: InterviewRecord["type"];
    date: Date;
    time: string;
    duration_minutes: number;
    location: string | null;
    meeting_url: string | null;
    status: InterviewRecord["status"];
    company_name: string;
    title: string;
}

export interface DashboardOverview {
    statistics: DashboardStatistics;
    applicationStatusOverview: ApplicationStatusOverview;
    recentApplications: ApplicationRecord[];
    upcomingInterviews: UpcomingInterview[];
}