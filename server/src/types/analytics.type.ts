import type { ApplicationStatus } from "../utils/application.constants.js";

export type AnalyticsRange =
    | "7d"
    | "30d"
    | "3m"
    | "6m"
    | "12m"
    | "all"
    | "custom";

export interface AnalyticsRangeInfo {
    range: AnalyticsRange;
    from: string | null;
    to: string | null;
    startDate: string | null;
    endDate: string | null;
    label: string;
}

export interface AnalyticsStatistics {
    totalApplications: number;
    activeApplications: number;
    shortlistedApplications: number;
    totalInterviews: number;
    offersReceived: number;
    rejectedApplications: number;
}

export interface ApplicationPerformanceMetric {
    key: "shortlisting" | "interview" | "offer" | "rejection";
    name: string;
    description: string;
    percentage: number;
    numerator: number;
    denominator: number;
}

export interface TrendPoint {
    label: string;
    date: string;
    count: number;
}

export interface ApplicationStatusDistributionItem {
    status: ApplicationStatus;
    label: string;
    count: number;
    percentage: number;
}

export interface ApplicationStatusDistribution {
    total: number;
    items: ApplicationStatusDistributionItem[];
}

export interface InterviewStatistics {
    totalInterviews: number;
    completedInterviews: number;
    upcomingInterviews: number;
    passedInterviews: number;
    failedInterviews: number;
}

export interface JobSearchAnalytics {
    rangeInfo: AnalyticsRangeInfo;
    statistics: AnalyticsStatistics;
    applicationPerformance: ApplicationPerformanceMetric[];
    applicationTrends: TrendPoint[];
    applicationStatusDistribution: ApplicationStatusDistribution;
    interviewStatistics: InterviewStatistics;
    interviewTrends: TrendPoint[];
}

export interface GetJobSearchAnalyticsResponse {
    success: boolean;
    message: string;
    analytics: JobSearchAnalytics;
}