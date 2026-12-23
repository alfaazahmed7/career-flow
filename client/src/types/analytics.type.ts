export type AnalyticsRange = "7d" | "30d" | "3m" | "6m" | "12m" | "all" | "custom";

export const ANALYTICS_RANGES: AnalyticsRange[] = [
    "7d",
    "30d",
    "3m",
    "6m",
    "12m",
    "all",
    "custom",
];

export type ApplicationStatus =
    | "applied"
    | "shortlisted"
    | "interview_scheduled"
    | "interview_completed"
    | "offered"
    | "rejected";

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

export function isValidDateOnly(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}