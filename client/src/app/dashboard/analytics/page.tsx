import AnalyticsContent from "@/components/dashboard/analytics/analytics-content";
import AnalyticsError from "@/components/dashboard/analytics/analytics-error";
import { getJobSearchAnalytics } from "@/services/analytics.server.service";
import {
    ANALYTICS_RANGES,
    isValidDateOnly,
    type AnalyticsRange,
} from "@/types/analytics.type";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Search Analytics – CareerFlow",
  description:
    "View insights into your job search, including application activity, interview trends, and progress over time.",
};

interface AnalyticsPageProps {
    searchParams: Promise<{
        range?: string;
        from?: string;
        to?: string;
    }>;
}

export default async function AnalyticsPage({
    searchParams,
}: AnalyticsPageProps) {
    const params = await searchParams;
    const rawRange = params.range ?? "30d";
    const range: AnalyticsRange = ANALYTICS_RANGES.includes(
        rawRange as AnalyticsRange
    )
        ? (rawRange as AnalyticsRange)
        : "30d";

    const from = params.from;
    const to = params.to;

    if (range === "custom") {
        const isValidRange =
            !!from &&
            !!to &&
            isValidDateOnly(from) &&
            isValidDateOnly(to) &&
            from <= to;

        if (!isValidRange) {
            return (
                <AnalyticsError message="The custom date range is invalid. Please choose a start date on or before an end date." />
            );
        }
    }

    try {
        const response = await getJobSearchAnalytics(
            range,
            range === "custom" ? from : undefined,
            range === "custom" ? to : undefined
        );

        if (!response.success) {
            return (
                <AnalyticsError
                    message={response.message || "Could not load analytics."}
                />
            );
        }

        return (
            <AnalyticsContent
                analytics={response.analytics}
                range={range}
                from={range === "custom" ? from : undefined}
                to={range === "custom" ? to : undefined}
            />
        );
    } catch (error) {
        const message =
            error instanceof Error
                ? error.message
                : "Could not load analytics. Please try again.";

        return <AnalyticsError message={message} />;
    }
}