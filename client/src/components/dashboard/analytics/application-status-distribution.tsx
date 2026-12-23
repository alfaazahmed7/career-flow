"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { FiInbox } from "react-icons/fi";
import type {
    ApplicationStatus,
    ApplicationStatusDistribution,
} from "@/types/analytics.type";

const COLORS: Record<ApplicationStatus, string> = {
    applied: "#3b82f6",
    shortlisted: "#f59e0b",
    interview_scheduled: "#8b5cf6",
    interview_completed: "#6366f1",
    offered: "#10b981",
    rejected: "#ef4444",
};

const tooltipStyle = {
    backgroundColor: "#111827",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "0.75rem",
    color: "#f9fafb",
};

export default function ApplicationStatusDistribution({
    distribution,
}: {
    distribution: ApplicationStatusDistribution;
}) {
    const { total, items } = distribution;

    return (
        <section className="rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
                        Application Status Distribution
                    </h2>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Where applications stand across all six statuses.
                    </p>
                </div>
            </div>

            {total === 0 ? (
                <div className="mt-4">
                    <EmptyState />
                </div>
            ) : (
                <div className="mt-4 grid items-center gap-6 lg:grid-cols-2">
                    <div className="relative mx-auto h-[260px] w-full max-w-sm text-neutral-500 dark:text-neutral-400">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={items}
                                    dataKey="count"
                                    nameKey="label"
                                    innerRadius="62%"
                                    outerRadius="88%"
                                    paddingAngle={2}
                                    stroke="none"
                                >
                                    {items.map((item) => (
                                        <Cell
                                            key={item.status}
                                            fill={COLORS[item.status]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={tooltipStyle}
                                    labelStyle={{ color: "#f9fafb" }}
                                    formatter={(value, name) => [
                                        `${value} applications`,
                                        name as string,
                                    ]}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                                {total}
                            </span>
                            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                                Applications
                            </span>
                        </div>
                    </div>

                    <ul className="space-y-3">
                        {items.map((item) => (
                            <li
                                key={item.status}
                                className="flex items-center gap-3 rounded-xl border border-black/10 px-3 py-2.5 dark:border-white/10"
                            >
                                <span
                                    className="h-3 w-3 shrink-0 rounded-full"
                                    style={{ backgroundColor: COLORS[item.status] }}
                                />
                                <span className="flex-1 text-sm text-neutral-700 dark:text-neutral-300">
                                    {item.label}
                                </span>
                                <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                                    {item.count}
                                </span>
                                <span className="w-14 text-right text-xs text-neutral-500 dark:text-neutral-400">
                                    {item.percentage.toFixed(1)}%
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                <FiInbox className="h-6 w-6" />
            </span>
            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                No applications in the selected range
            </p>
            <p className="max-w-xs text-xs text-neutral-500 dark:text-neutral-400">
                The status distribution will appear here once you have applications.
            </p>
        </div>
    );
}