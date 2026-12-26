import { and, count, eq, gte, lte, max, min, sql } from "drizzle-orm";
import { db } from "../config/db.js";
import { applications, interviews } from "../drizzle/schema.js";
import type {
    AnalyticsRange,
    AnalyticsRangeInfo,
    ApplicationPerformanceMetric,
    ApplicationStatusDistribution,
    ApplicationStatusDistributionItem,
    InterviewStatistics,
    JobSearchAnalytics,
    TrendPoint,
} from "../types/analytics.type.js";
import {
    ACTIVE_APPLICATION_STATUSES,
    APPLICATION_STATUSES,
} from "../utils/application.constants.js";
import AppError from "../utils/AppError.js";

const DAY_MS = 24 * 60 * 60 * 1000;

const RANGE_DAY_COUNTS: Partial<Record<Exclude<AnalyticsRange, "custom" | "all">, number>> = {
    "7d": 7,
    "30d": 30,
    "3m": 92,
    "6m": 183,
    "12m": 365,
};

const RANGE_LABELS: Record<Exclude<AnalyticsRange, "custom" | "all">, string> = {
    "7d": "Last 7 days",
    "30d": "Last 30 days",
    "3m": "Last 3 months",
    "6m": "Last 6 months",
    "12m": "Last 12 months",
};

const STATUS_LABELS: Record<(typeof APPLICATION_STATUSES)[number], string> = {
    applied: "Applied",
    shortlisted: "Shortlisted",
    interview_scheduled: "Interview Scheduled",
    interview_completed: "Interview Completed",
    offered: "Offered",
    rejected: "Rejected",
};

const SHORT_LISTED_AND_LATER = [
    "shortlisted",
    "interview_scheduled",
    "interview_completed",
    "offered",
] as const;

type Grouping = "day" | "week" | "month";

interface ResolvedRange {
    start: Date | null;
    end: Date | null;
    info: AnalyticsRangeInfo;
}

function formatDateOnly(date: Date): string {
    return date.toISOString().slice(0, 10);
}

function toUtcDate(date: Date): Date {
    return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function addDays(date: Date, days: number): Date {
    return new Date(date.getTime() + days * DAY_MS);
}

function addMonths(date: Date, months: number): Date {
    return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1));
}

function startOfWeekUtc(date: Date): Date {
    const utcDate = toUtcDate(date);
    const daysSinceMonday = (utcDate.getUTCDay() + 6) % 7;
    return addDays(utcDate, -daysSinceMonday);
}

function getBucketStart(date: Date, grouping: Grouping): Date {
    if (grouping === "week") return startOfWeekUtc(date);
    if (grouping === "month") {
        return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
    }
    return toUtcDate(date);
}

function getNextBucket(date: Date, grouping: Grouping): Date {
    if (grouping === "week") return addDays(date, 7);
    if (grouping === "month") return addMonths(date, 1);
    return addDays(date, 1);
}

function getBucketKey(date: Date): string {
    return date.toISOString().slice(0, 10);
}

function getBucketLabel(bucketKey: string, grouping: Grouping): string {
    const date = new Date(`${bucketKey}T00:00:00.000Z`);
    if (grouping === "month") {
        return date.toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
            timeZone: "UTC",
        });
    }
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
    });
}

function resolveAnalyticsRange(
    range: AnalyticsRange,
    from?: string,
    to?: string
): ResolvedRange {
    if (range === "custom") {
        if (!from || !to) {
            throw new AppError("from and to are required when range=custom.", 400);
        }

        const start = new Date(`${from}T00:00:00.000Z`);
        const end = new Date(`${to}T23:59:59.999Z`);

        if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
            throw new AppError("Invalid from or to date. Use YYYY-MM-DD.", 400);
        }

        if (start > end) {
            throw new AppError("from must be earlier than or equal to to.", 400);
        }

        return {
            start,
            end,
            info: {
                range,
                from,
                to,
                startDate: from,
                endDate: to,
                label: `Custom range (${from} to ${to})`,
            },
        };
    }

    if (range === "all") {
        return {
            start: null,
            end: null,
            info: {
                range,
                from: null,
                to: null,
                startDate: null,
                endDate: null,
                label: "All time",
            },
        };
    }

    const now = new Date();

    const bdOffset = 6 * 60 * 60 * 1000;

    const bdNow = new Date(now.getTime() + bdOffset);

    const end = new Date(
        Date.UTC(
            bdNow.getUTCFullYear(),
            bdNow.getUTCMonth(),
            bdNow.getUTCDate(),
            23, 59, 59, 999
        ) - bdOffset
    );

    const days = RANGE_DAY_COUNTS[range] ?? 30;
    const start = toUtcDate(addDays(end, -(days - 1)));

    return {
        start,
        end,
        info: {
            range,
            from: null,
            to: null,
            startDate: formatDateOnly(start),
            endDate: formatDateOnly(end),
            label: RANGE_LABELS[range] ?? "Last 30 days",
        },
    };
}

function getGrouping(range: AnalyticsRange, start: Date | null, end: Date | null): Grouping {
    if (range === "all") return "month";

    if (range === "custom") {
        if (!start || !end) return "month";
        const spanDays = (end.getTime() - start.getTime()) / DAY_MS;
        if (spanDays <= 7) return "day";
        if (spanDays <= 183) return "week";
        return "month";
    }

    if (range === "7d" || range === "30d") return "day";
    if (range === "3m" || range === "6m") return "week";
    return "month";
}

function roundPercentage(numerator: number, denominator: number): number {
    if (denominator === 0) return 0;
    return Math.round((numerator / denominator) * 1000) / 10;
}

async function getApplicationStatusCounts(
    userId: string,
    start: Date | null,
    end: Date | null
): Promise<Record<(typeof APPLICATION_STATUSES)[number], number>> {
    const conditions = [eq(applications.user_id, userId)];

    if (start && end) {
        conditions.push(gte(applications.date, start), lte(applications.date, end));
    }

    return db
        .select({
            status: applications.current_status,
            count: count(),
        })
        .from(applications)
        .where(and(...conditions))
        .groupBy(applications.current_status)
        .then((rows) => {
            const counts = Object.fromEntries(
                APPLICATION_STATUSES.map((status) => [status, 0])
            ) as Record<(typeof APPLICATION_STATUSES)[number], number>;

            for (const row of rows) {
                counts[row.status] = Number(row.count);
            }

            return counts;
        });
}

async function getApplicationsWithInterviews(
    userId: string,
    start: Date | null,
    end: Date | null
): Promise<number> {
    const conditions = [eq(applications.user_id, userId)];

    if (start && end) {
        conditions.push(gte(applications.date, start), lte(applications.date, end));
    }

    return db
        .select({ count: sql<number>`count(distinct ${applications.id})` })
        .from(interviews)
        .innerJoin(applications, eq(interviews.application_id, applications.id))
        .where(and(...conditions))
        .then((rows) => Number(rows[0]?.count ?? 0));
}

async function getInterviewStatistics(
    userId: string,
    start: Date | null,
    end: Date | null,
    now: Date
): Promise<InterviewStatistics> {
    const conditions = [eq(interviews.user_id, userId)];

    if (start && end) {
        conditions.push(gte(interviews.date, start), lte(interviews.date, end));
    }

    return db
        .select({
            total: count(),
            completed: sql<number>`count(*) filter (where ${interviews.status} = 'completed')`,
            upcoming: sql<number>`count(*) filter (where ${interviews.status} in ('scheduled', 'rescheduled') and ${interviews.date} >= ${now})`,
            passed: sql<number>`count(*) filter (where ${interviews.outcome} = 'passed')`,
            failed: sql<number>`count(*) filter (where ${interviews.outcome} = 'failed')`,
        })
        .from(interviews)
        .where(and(...conditions))
        .then((rows) => {
            const row = rows[0];
            return {
                totalInterviews: Number(row?.total ?? 0),
                completedInterviews: Number(row?.completed ?? 0),
                upcomingInterviews: Number(row?.upcoming ?? 0),
                passedInterviews: Number(row?.passed ?? 0),
                failedInterviews: Number(row?.failed ?? 0),
            };
        });
}

async function getBounds(
    table: typeof applications | typeof interviews,
    userId: string
): Promise<{ min: Date; max: Date } | null> {
    const column = table === applications ? applications.date : interviews.date;

    return db
        .select({
            min: min(column),
            max: max(column),
        })
        .from(table)
        .where(eq(table.user_id, userId))
        .then((rows) => {
            const row = rows[0];
            if (!row?.min || !row?.max) return null;
            return {
                min: new Date(row.min),
                max: new Date(row.max),
            };
        });
}

function getTrendBucketExpression(
    dateColumn: typeof applications.date | typeof interviews.date,
    grouping: Grouping
) {
    return sql<string>`to_char(date_trunc('${sql.raw(grouping)}', ${dateColumn} AT TIME ZONE 'UTC'), 'YYYY-MM-DD')`;
}

function buildTrendPoints(
    rows: { bucket: string; count: number }[],
    grouping: Grouping,
    bucketStart: Date,
    bucketEnd: Date
): TrendPoint[] {
    const counts = new Map<string, number>();
    for (const row of rows) {
        counts.set(row.bucket, Number(row.count));
    }

    const points: TrendPoint[] = [];
    let cursor = bucketStart;

    while (cursor <= bucketEnd) {
        const key = getBucketKey(cursor);
        points.push({
            label: getBucketLabel(key, grouping),
            date: key,
            count: counts.get(key) ?? 0,
        });
        cursor = getNextBucket(cursor, grouping);
    }

    return points;
}

async function getApplicationTrends(
    userId: string,
    range: AnalyticsRange,
    start: Date | null,
    end: Date | null
): Promise<TrendPoint[]> {
    const grouping = getGrouping(range, start, end);

    const run = async (queryStart: Date, queryEnd: Date, bucketStart: Date, bucketEnd: Date) => {
        const bucket = getTrendBucketExpression(applications.date, grouping);
        const rows = await db
            .select({ bucket, count: count() })
            .from(applications)
            .where(
                and(
                    eq(applications.user_id, userId),
                    gte(applications.date, queryStart),
                    lte(applications.date, queryEnd)
                )
            )
            .groupBy(bucket)
            .orderBy(bucket);

        return buildTrendPoints(rows, grouping, bucketStart, bucketEnd);
    };

    if (range === "all") {
        return getBounds(applications, userId).then((bounds) => {
            if (!bounds) return [];
            return run(
                bounds.min,
                bounds.max,
                getBucketStart(bounds.min, grouping),
                getBucketStart(bounds.max, grouping)
            );
        });
    }

    return run(
        start!,
        end!,
        getBucketStart(start!, grouping),
        getBucketStart(end!, grouping)
    );
}

async function getInterviewTrends(
    userId: string,
    range: AnalyticsRange,
    start: Date | null,
    end: Date | null
): Promise<TrendPoint[]> {
    const grouping = getGrouping(range, start, end);

    const run = async (queryStart: Date, queryEnd: Date, bucketStart: Date, bucketEnd: Date) => {
        const bucket = getTrendBucketExpression(interviews.date, grouping);
        const rows = await db
            .select({ bucket, count: count() })
            .from(interviews)
            .where(
                and(
                    eq(interviews.user_id, userId),
                    gte(interviews.date, queryStart),
                    lte(interviews.date, queryEnd)
                )
            )
            .groupBy(bucket)
            .orderBy(bucket);

        return buildTrendPoints(rows, grouping, bucketStart, bucketEnd);
    };

    if (range === "all") {
        return getBounds(interviews, userId).then((bounds) => {
            if (!bounds) return [];
            return run(
                bounds.min,
                bounds.max,
                getBucketStart(bounds.min, grouping),
                getBucketStart(bounds.max, grouping)
            );
        });
    }

    return run(
        start!,
        end!,
        getBucketStart(start!, grouping),
        getBucketStart(end!, grouping)
    );
}

function buildApplicationPerformance(
    statusCounts: Record<(typeof APPLICATION_STATUSES)[number], number>,
    applicationsWithInterviews: number
): ApplicationPerformanceMetric[] {
    const total = APPLICATION_STATUSES.reduce((sum, status) => sum + statusCounts[status], 0);
    const qualifying = SHORT_LISTED_AND_LATER.reduce(
        (sum, status) => sum + statusCounts[status],
        0
    );

    return [
        {
            key: "shortlisting",
            name: "Shortlisting Rate",
            description: "Applications that reached the shortlisted stage or later.",
            percentage: roundPercentage(qualifying, total),
            numerator: qualifying,
            denominator: total,
        },
        {
            key: "interview",
            name: "Interview Rate",
            description: "Applications with at least one interview.",
            percentage: roundPercentage(applicationsWithInterviews, total),
            numerator: applicationsWithInterviews,
            denominator: total,
        },
        {
            key: "offer",
            name: "Offer Rate",
            description: "Applications currently marked as offered.",
            percentage: roundPercentage(statusCounts.offered, total),
            numerator: statusCounts.offered,
            denominator: total,
        },
        {
            key: "rejection",
            name: "Rejection Rate",
            description: "Applications currently marked as rejected.",
            percentage: roundPercentage(statusCounts.rejected, total),
            numerator: statusCounts.rejected,
            denominator: total,
        },
    ];
}

function buildStatusDistribution(
    statusCounts: Record<(typeof APPLICATION_STATUSES)[number], number>
): ApplicationStatusDistribution {
    const total = APPLICATION_STATUSES.reduce((sum, status) => sum + statusCounts[status], 0);
    const items: ApplicationStatusDistributionItem[] = APPLICATION_STATUSES.map((status) => ({
        status,
        label: STATUS_LABELS[status],
        count: statusCounts[status],
        percentage: roundPercentage(statusCounts[status], total),
    }));

    return { total, items };
}

export async function getJobSearchAnalyticsService(
    userId: string,
    range: AnalyticsRange,
    from?: string,
    to?: string
): Promise<JobSearchAnalytics> {
    const { start, end, info } = resolveAnalyticsRange(range, from, to);
    const now = new Date();

    const [
        statusCounts,
        interviewStats,
        applicationsWithInterviews,
        applicationTrends,
        interviewTrends,
    ] = await Promise.all([
        getApplicationStatusCounts(userId, start, end),
        getInterviewStatistics(userId, start, end, now),
        getApplicationsWithInterviews(userId, start, end),
        getApplicationTrends(userId, range, start, end),
        getInterviewTrends(userId, range, start, end),
    ]);

    const totalApplications = APPLICATION_STATUSES.reduce(
        (sum, status) => sum + statusCounts[status],
        0
    );

    const statistics = {
        totalApplications,
        activeApplications: ACTIVE_APPLICATION_STATUSES.reduce(
            (sum, status) => sum + statusCounts[status],
            0
        ),
        shortlistedApplications: statusCounts.shortlisted,
        totalInterviews: interviewStats.totalInterviews,
        offersReceived: statusCounts.offered,
        rejectedApplications: statusCounts.rejected,
    };

    return {
        rangeInfo: info,
        statistics,
        applicationPerformance: buildApplicationPerformance(
            statusCounts,
            applicationsWithInterviews
        ),
        applicationTrends,
        applicationStatusDistribution: buildStatusDistribution(statusCounts),
        interviewStatistics: interviewStats,
        interviewTrends,
    };
}