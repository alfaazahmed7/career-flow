import { and, count, desc, eq, gte, inArray, asc } from "drizzle-orm";
import { db } from "../config/db.js";
import { applications, interviews } from "../drizzle/schema.js";
import type {
    DashboardOverview,
    UpcomingInterview,
} from "../types/overview.type.js";

const ACTIVE_STATUSES = [
    "applied",
    "shortlisted",
    "interview_scheduled",
    "interview_completed",
] as const;

const UPCOMING_INTERVIEW_STATUSES = ["scheduled", "rescheduled"] as const;

const ALL_STATUSES = [
    "applied",
    "shortlisted",
    "interview_scheduled",
    "interview_completed",
    "offered",
    "rejected",
] as const;

async function getApplicationStatistics(userId: string) {
    const [total, active, shortlisted, offers, rejected, interviewsCount] =
        await Promise.all([
            db
                .select({ count: count() })
                .from(applications)
                .where(eq(applications.user_id, userId)),
            db
                .select({ count: count() })
                .from(applications)
                .where(
                    and(
                        eq(applications.user_id, userId),
                        inArray(applications.current_status, [...ACTIVE_STATUSES])
                    )
                ),
            db
                .select({ count: count() })
                .from(applications)
                .where(
                    and(
                        eq(applications.user_id, userId),
                        eq(applications.current_status, "shortlisted")
                    )
                ),
            db
                .select({ count: count() })
                .from(applications)
                .where(
                    and(
                        eq(applications.user_id, userId),
                        eq(applications.current_status, "offered")
                    )
                ),
            db
                .select({ count: count() })
                .from(applications)
                .where(
                    and(
                        eq(applications.user_id, userId),
                        eq(applications.current_status, "rejected")
                    )
                ),
            db
                .select({ count: count() })
                .from(interviews)
                .where(eq(interviews.user_id, userId)),
        ]);

    return {
        totalApplications: Number(total[0].count),
        activeApplications: Number(active[0].count),
        shortlistedApplications: Number(shortlisted[0].count),
        totalInterviews: Number(interviewsCount[0].count),
        offersReceived: Number(offers[0].count),
        rejectedApplications: Number(rejected[0].count),
    };
}

async function getApplicationStatusOverview(userId: string) {
    const rows = await db
        .select({ status: applications.current_status, count: count() })
        .from(applications)
        .where(eq(applications.user_id, userId))
        .groupBy(applications.current_status);

    const overview = {
        applied: 0,
        shortlisted: 0,
        interview_scheduled: 0,
        interview_completed: 0,
        offered: 0,
        rejected: 0,
    };

    for (const row of rows) {
        overview[row.status] = Number(row.count);
    }

    return overview;
}

async function getRecentApplications(userId: string) {
    return db
        .select()
        .from(applications)
        .where(eq(applications.user_id, userId))
        .orderBy(desc(applications.updated_at))
        .limit(5);
}

async function getUpcomingInterviews(userId: string): Promise<UpcomingInterview[]> {
    const now = new Date();
    const rows = await db
        .select({
            id: interviews.id,
            application_id: interviews.application_id,
            type: interviews.type,
            date: interviews.date,
            time: interviews.time,
            duration_minutes: interviews.duration_minutes,
            location: interviews.location,
            meeting_url: interviews.meeting_url,
            status: interviews.status,
            company_name: applications.company_name,
            title: applications.title,
        })
        .from(interviews)
        .innerJoin(applications, eq(interviews.application_id, applications.id))
        .where(
            and(
                eq(interviews.user_id, userId),
                gte(interviews.date, now),
                inArray(interviews.status, [...UPCOMING_INTERVIEW_STATUSES])
            )
        )
        .orderBy(asc(interviews.date), asc(interviews.time))
        .limit(5);

    return rows.map((row) => ({
        ...row,
        time: String(row.time),
    }));
}

export async function getDashboardOverviewService(
    userId: string
): Promise<DashboardOverview> {
    const [
        statistics,
        applicationStatusOverview,
        recentApplications,
        upcomingInterviews,
    ] = await Promise.all([
        getApplicationStatistics(userId),
        getApplicationStatusOverview(userId),
        getRecentApplications(userId),
        getUpcomingInterviews(userId),
    ]);

    return {
        statistics,
        applicationStatusOverview,
        recentApplications,
        upcomingInterviews,
    };
}