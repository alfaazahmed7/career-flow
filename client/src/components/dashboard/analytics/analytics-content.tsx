"use client";

import { useState } from "react";
import type { JobSearchAnalytics } from "@/types/analytics.type";
import AnalyticsHeader from "./analytics-header";
import AnalyticsTabs from "./analytics-tabs";
import AnalyticsStatistics from "./analytics-statistics";
import ApplicationPerformance from "./application-performance";
import ActivitySummary from "./activity-summary";
import ApplicationTrends from "./application-trends";
import ApplicationStatusDistribution from "./application-status-distribution";
import InterviewAnalytics from "./interview-analytics";
import InterviewOutcomeBreakdown from "./interview-outcome-breakdown";
import InterviewTrends from "./interview-trends";

type Tab = "overview" | "applications" | "interviews";

interface AnalyticsContentProps {
    analytics: JobSearchAnalytics;
    range: JobSearchAnalytics["rangeInfo"]["range"];
    from?: string;
    to?: string;
}

export default function AnalyticsContent({
    analytics,
    range,
    from,
    to,
}: AnalyticsContentProps) {
    const [activeTab, setActiveTab] = useState<Tab>("overview");

    return (
        <div className="space-y-6">
            <AnalyticsHeader
                rangeInfo={analytics.rangeInfo}
                range={range}
                from={from}
                to={to}
            />

            <AnalyticsTabs activeTab={activeTab} onChange={setActiveTab} />

            <div
                role="tabpanel"
                id={`analytics-panel-${activeTab}`}
                aria-labelledby={`analytics-tab-${activeTab}`}
                tabIndex={0}
                className="focus:outline-none"
            >
                <div className="space-y-6">
                    {activeTab === "overview" && (
                        <>
                            <AnalyticsStatistics statistics={analytics.statistics} />
                            <ApplicationPerformance
                                metrics={analytics.applicationPerformance}
                            />
                            <ActivitySummary
                                statistics={analytics.statistics}
                                interviewStatistics={analytics.interviewStatistics}
                            />
                        </>
                    )}

                    {activeTab === "applications" && (
                        <>
                            <ApplicationTrends
                                data={analytics.applicationTrends}
                                rangeLabel={analytics.rangeInfo.label}
                            />
                            <ApplicationStatusDistribution
                                distribution={analytics.applicationStatusDistribution}
                            />
                            <ApplicationPerformance
                                metrics={analytics.applicationPerformance}
                            />
                        </>
                    )}

                    {activeTab === "interviews" && (
                        <>
                            <InterviewAnalytics
                                statistics={analytics.interviewStatistics}
                            />
                            <div className="grid gap-4 lg:grid-cols-3">
                                <div className="lg:col-span-2">
                                    <InterviewTrends
                                        data={analytics.interviewTrends}
                                        rangeLabel={analytics.rangeInfo.label}
                                    />
                                </div>
                                <InterviewOutcomeBreakdown
                                    statistics={analytics.interviewStatistics}
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}