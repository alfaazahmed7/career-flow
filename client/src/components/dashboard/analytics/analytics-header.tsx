"use client";

import type {
    AnalyticsRange,
    AnalyticsRangeInfo,
} from "@/types/analytics.type";
import AnalyticsDateFilter from "./analytics-date-filter";

interface AnalyticsHeaderProps {
    rangeInfo: AnalyticsRangeInfo;
    range: AnalyticsRange;
    from?: string;
    to?: string;
}

export default function AnalyticsHeader({
    rangeInfo,
    range,
    from,
    to,
}: AnalyticsHeaderProps) {
    return (
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="min-w-0">
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                    Job Search Analytics
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
                    Track your application performance, pipeline, and interview
                    outcomes over time.
                </p>
            </div>

            <AnalyticsDateFilter
                range={range}
                from={from}
                to={to}
                rangeLabel={rangeInfo.label}
            />
        </div>
    );
}