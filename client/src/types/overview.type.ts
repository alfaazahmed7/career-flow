import type { Application } from "./application.type";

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

export interface UpcomingInterviewOverview {
    id: string;
    application_id: string;
    type: string;
    date: string;
    time: string;
    duration_minutes: number;
    location: string | null;
    meeting_url: string | null;
    status: string;
    company_name: string;
    title: string;
}

export interface DashboardOverview {
    statistics: DashboardStatistics;
    applicationStatusOverview: ApplicationStatusOverview;
    recentApplications: Application[];
    upcomingInterviews: UpcomingInterviewOverview[];
}

export interface GetDashboardOverviewResponse {
    success: boolean;
    message: string;
    overview: DashboardOverview;
}