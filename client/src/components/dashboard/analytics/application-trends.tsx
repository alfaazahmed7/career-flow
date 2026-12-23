"use client";

import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { FiInbox } from "react-icons/fi";
import type { TrendPoint } from "@/types/analytics.type";

const tooltipStyle = {
    backgroundColor: "#111827",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "0.75rem",
    color: "#f9fafb",
};

export default function ApplicationTrends({
    data,
    rangeLabel,
}: {
    data: TrendPoint[];
    rangeLabel: string;
}) {
    const hasData = data.some((point) => point.count > 0);

    return (
        <section className="rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
                        Application Trends
                    </h2>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Applications submitted over time · {rangeLabel}
                    </p>
                </div>
            </div>

            <div className="mt-4 h-[320px] w-full text-neutral-500 dark:text-neutral-400">
                {hasData ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
                        >
                            <defs>
                                <linearGradient
                                    id="applicationTrendFill"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#6366f1"
                                        stopOpacity={0.35}
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor="#6366f1"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="currentColor"
                                strokeOpacity={0.12}
                            />
                            <XAxis
                                dataKey="label"
                                tick={{ fill: "currentColor", fontSize: 12 }}
                                stroke="currentColor"
                                strokeOpacity={0.2}
                                interval="preserveStartEnd"
                                minTickGap={24}
                            />
                            <YAxis
                                allowDecimals={false}
                                tick={{ fill: "currentColor", fontSize: 12 }}
                                stroke="currentColor"
                                strokeOpacity={0.2}
                                width={40}
                            />
                            <Tooltip
                                contentStyle={tooltipStyle}
                                labelStyle={{ color: "#f9fafb" }}
                                formatter={(value) => [`${value}`, "Applications"]}
                            />
                            <Area
                                type="monotone"
                                dataKey="count"
                                name="Applications"
                                stroke="#6366f1"
                                strokeWidth={2.5}
                                fill="url(#applicationTrendFill)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <EmptyState message="No applications in the selected range." />
                )}
            </div>
        </section>
    );
}

function EmptyState({ message }: { message: string }) {
    return (
        <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                <FiInbox className="h-6 w-6" />
            </span>
            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                {message}
            </p>
            <p className="max-w-xs text-xs text-neutral-500 dark:text-neutral-400">
                Data for this period will appear here once you add applications.
            </p>
        </div>
    );
}