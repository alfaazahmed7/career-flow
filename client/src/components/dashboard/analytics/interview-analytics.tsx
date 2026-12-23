import { FiArrowUp, FiCalendar, FiCheckCircle, FiClock, FiXCircle } from "react-icons/fi";
import type { IconType } from "react-icons";
import type { InterviewStatistics } from "@/types/analytics.type";
import AnalyticsStatCard from "./analytics-stat-card";

const cards: {
    key: keyof InterviewStatistics;
    title: string;
    description: string;
    icon: IconType;
    iconClassName?: string;
}[] = [
    {
        key: "totalInterviews",
        title: "Total Interviews",
        description: "Interviews in the selected range",
        icon: FiCalendar,
    },
    {
        key: "completedInterviews",
        title: "Completed",
        description: "Interviews with completed status",
        icon: FiCheckCircle,
    },
    {
        key: "upcomingInterviews",
        title: "Upcoming",
        description: "Scheduled or rescheduled in the future",
        icon: FiClock,
    },
    {
        key: "passedInterviews",
        title: "Passed",
        description: "Interviews with a passed outcome",
        icon: FiArrowUp,
        iconClassName: "bg-emerald-600/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400",
    },
    {
        key: "failedInterviews",
        title: "Failed / Rejected",
        description: "Interviews with a failed outcome",
        icon: FiXCircle,
        iconClassName: "bg-rose-600/10 text-rose-600 dark:bg-rose-400/10 dark:text-rose-400",
    },
];

export default function InterviewAnalytics({
    statistics,
}: {
    statistics: InterviewStatistics;
}) {
    return (
        <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((card) => (
                    <AnalyticsStatCard
                        key={card.key}
                        title={card.title}
                        value={statistics[card.key]}
                        description={card.description}
                        icon={card.icon}
                        iconClassName={card.iconClassName}
                    />
                ))}
            </div>
        </>
    );
}