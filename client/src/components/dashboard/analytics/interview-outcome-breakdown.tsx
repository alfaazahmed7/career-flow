import type { InterviewStatistics } from "@/types/analytics.type";

const rows = (statistics: InterviewStatistics) => {
    const total = statistics.totalInterviews;
    const pending = Math.max(0, total - statistics.passedInterviews - statistics.failedInterviews);

    return [
        {
            label: "Passed",
            value: statistics.passedInterviews,
            bar: "bg-emerald-600 dark:bg-emerald-500",
            text: "text-emerald-600 dark:text-emerald-400",
        },
        {
            label: "Failed / Rejected",
            value: statistics.failedInterviews,
            bar: "bg-rose-600 dark:bg-rose-500",
            text: "text-rose-600 dark:text-rose-400",
        },
        {
            label: "Pending",
            value: pending,
            bar: "bg-neutral-500 dark:bg-neutral-400",
            text: "text-neutral-600 dark:text-neutral-400",
        },
    ].map((row) => ({
        ...row,
        percentage: total === 0 ? 0 : Math.round((row.value / total) * 1000) / 10,
    }));
};

export default function InterviewOutcomeBreakdown({
    statistics,
}: {
    statistics: InterviewStatistics;
}) {
    const total = statistics.totalInterviews;

    return (
        <section className="rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
                Outcome Breakdown
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                Interview outcomes for the selected range.
            </p>

            <div className="mt-4 space-y-4">
                {rows(statistics).map((row) => (
                    <div key={row.label}>
                        <div className="flex items-center justify-between gap-4">
                            <span className="text-sm text-neutral-700 dark:text-neutral-300">
                                {row.label}
                            </span>
                            <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                                {row.value} · {row.percentage.toFixed(1)}%
                            </span>
                        </div>
                        <div
                            role="progressbar"
                            aria-label={row.label}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={row.percentage}
                            className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700"
                        >
                            <div
                                className={`h-full rounded-full ${row.bar}`}
                                style={{ width: `${Math.min(100, Math.max(0, row.percentage))}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            {total === 0 && (
                <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
                    No interviews in the selected range.
                </p>
            )}
        </section>
    );
}