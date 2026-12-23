import type { ApplicationPerformanceMetric } from "@/types/analytics.type";

const tones: Record<
    ApplicationPerformanceMetric["key"],
    { bar: string; text: string }
> = {
    shortlisting: {
        bar: "bg-indigo-600 dark:bg-indigo-500",
        text: "text-indigo-600 dark:text-indigo-400",
    },
    interview: {
        bar: "bg-violet-600 dark:bg-violet-500",
        text: "text-violet-600 dark:text-violet-400",
    },
    offer: {
        bar: "bg-emerald-600 dark:bg-emerald-500",
        text: "text-emerald-600 dark:text-emerald-400",
    },
    rejection: {
        bar: "bg-rose-600 dark:bg-rose-500",
        text: "text-rose-600 dark:text-rose-400",
    },
};

export default function ApplicationPerformance({
    metrics,
}: {
    metrics: ApplicationPerformanceMetric[];
}) {
    return (
        <section className="rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
            <div className="mb-4">
                <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
                    Application Performance
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    How your applications move through the pipeline.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                {metrics.map((metric) => {
                    const tone = tones[metric.key];
                    const width = `${Math.min(100, Math.max(0, metric.percentage))}%`;

                    return (
                        <div
                            key={metric.key}
                            className="rounded-xl border border-black/10 p-4 dark:border-white/10"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                                        {metric.name}
                                    </h3>
                                    <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                                        {metric.description}
                                    </p>
                                </div>
                                <span className={`shrink-0 text-xl font-bold ${tone.text}`}>
                                    {metric.percentage.toFixed(1)}%
                                </span>
                            </div>

                            <div
                                role="progressbar"
                                aria-label={metric.name}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={metric.percentage}
                                className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700"
                            >
                                <div
                                    className={`h-full rounded-full ${tone.bar}`}
                                    style={{ width }}
                                />
                            </div>

                            <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
                                {metric.numerator} of {metric.denominator} applications
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}