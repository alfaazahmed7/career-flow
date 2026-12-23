import type {
    AnalyticsStatistics,
    InterviewStatistics,
} from "@/types/analytics.type";

function RowList({
    title,
    rows,
}: {
    title: string;
    rows: { label: string; value: number }[];
}) {
    return (
        <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                {title}
            </p>
            <dl className="mt-2 divide-y divide-black/10 dark:divide-white/10">
                {rows.map((row) => (
                    <div
                        key={row.label}
                        className="flex items-center justify-between gap-4 py-2"
                    >
                        <dt className="text-sm text-neutral-600 dark:text-neutral-400">
                            {row.label}
                        </dt>
                        <dd className="text-sm font-semibold text-neutral-900 dark:text-white">
                            {row.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

export default function ActivitySummary({
    statistics,
    interviewStatistics,
}: {
    statistics: AnalyticsStatistics;
    interviewStatistics: InterviewStatistics;
}) {
    return (
        <section className="rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
            <div className="mb-4">
                <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
                    Activity Snapshot
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    A quick summary of applications and interviews in the selected range.
                </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
                <RowList
                    title="Applications"
                    rows={[
                        { label: "Total applications", value: statistics.totalApplications },
                        { label: "Active", value: statistics.activeApplications },
                        { label: "Shortlisted", value: statistics.shortlistedApplications },
                        { label: "Offers", value: statistics.offersReceived },
                        { label: "Rejected", value: statistics.rejectedApplications },
                    ]}
                />
                <RowList
                    title="Interviews"
                    rows={[
                        { label: "Total interviews", value: interviewStatistics.totalInterviews },
                        { label: "Completed", value: interviewStatistics.completedInterviews },
                        { label: "Upcoming", value: interviewStatistics.upcomingInterviews },
                        { label: "Passed", value: interviewStatistics.passedInterviews },
                        { label: "Failed / rejected", value: interviewStatistics.failedInterviews },
                    ]}
                />
            </div>
        </section>
    );
}