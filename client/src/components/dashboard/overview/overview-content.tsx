"use client";

import { DashboardOverview } from "@/types/overview.type";

export default function OverviewContent({ overview }: { overview: DashboardOverview }) {
    const { statistics, applicationStatusOverview, recentApplications, upcomingInterviews } = overview;

    const total = Object.values(applicationStatusOverview).reduce((a, b) => a + b, 0);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Summary of your job-search activities.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                {[
                    { label: "Total Applications", value: statistics.totalApplications },
                    { label: "Active Applications", value: statistics.activeApplications },
                    { label: "Shortlisted", value: statistics.shortlistedApplications },
                    { label: "Total Interviews", value: statistics.totalInterviews },
                    { label: "Offers Received", value: statistics.offersReceived },
                    { label: "Rejected", value: statistics.rejectedApplications },
                ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
                        <p className="text-xs text-neutral-500">{s.label}</p>
                        <p className="text-2xl font-bold">{s.value}</p>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
                <h2 className="mb-3 font-semibold">Application Status</h2>
                {Object.entries(applicationStatusOverview).map(([status, count]) => (
                    <div key={status} className="mb-2">
                        <div className="flex justify-between text-sm">
                            <span>{status}</span>
                            <span>{count}</span>
                        </div>
                        <div className="h-2 rounded bg-neutral-200 dark:bg-neutral-700">
                            <div
                                className="h-2 rounded bg-blue-500"
                                style={{ width: total ? `${(count / total) * 100}%` : "0%" }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
                <h2 className="mb-3 font-semibold">Recent Applications</h2>
                {recentApplications.length === 0 ? (
                    <p className="text-sm text-neutral-500">No applications yet.</p>
                ) : (
                    <ul className="space-y-2">
                        {recentApplications.map((app) => (
                            <li key={app.id} className="flex justify-between text-sm">
                                <span>{app.title} — {app.company_name}</span>
                                <span>{app.current_status}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
                <h2 className="mb-3 font-semibold">Upcoming Activities</h2>

                {upcomingInterviews.length === 0 ? (
                    <p className="text-sm text-neutral-500">
                        No upcoming activities. You&apos;re all caught up!
                    </p>
                ) : (
                    <ul className="space-y-2 text-sm">
                        {upcomingInterviews.map((i) => (
                            <li key={i.id}>
                                {i.title} — {i.company_name} interview on{" "}
                                <span className="font-medium">
                                    {new Date(i.date).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                    })}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="flex flex-wrap gap-3">
                <a href="/dashboard/applications/new" className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white">Add New Application</a>
                <a href="/dashboard/resources/new" className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white">Add Career Resource</a>
                <a href="/dashboard/applications" className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white">Schedule Interview</a>
            </div>
        </div>
    );
}