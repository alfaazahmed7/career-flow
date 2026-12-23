import { FiActivity, FiAward, FiBriefcase, FiCalendar, FiUserCheck, FiXCircle } from "react-icons/fi";
import type { IconType } from "react-icons";
import type { AnalyticsStatistics } from "@/types/analytics.type";
import AnalyticsStatCard from "./analytics-stat-card";

const cards: {
    key: keyof AnalyticsStatistics;
    title: string;
    description: string;
    icon: IconType;
}[] = [
    {
        key: "totalApplications",
        title: "Total Applications",
        description: "All applications in the selected range",
        icon: FiBriefcase,
    },
    {
        key: "activeApplications",
        title: "Active Applications",
        description: "Applied, shortlisted, or in an interview",
        icon: FiActivity,
    },
    {
        key: "shortlistedApplications",
        title: "Shortlisted",
        description: "Reached the shortlisted stage",
        icon: FiUserCheck,
    },
    {
        key: "totalInterviews",
        title: "Total Interviews",
        description: "Interviews in the selected range",
        icon: FiCalendar,
    },
    {
        key: "offersReceived",
        title: "Offers Received",
        description: "Currently marked as offered",
        icon: FiAward,
    },
    {
        key: "rejectedApplications",
        title: "Rejected",
        description: "Currently marked as rejected",
        icon: FiXCircle,
    },
];

export default function AnalyticsStatistics({
    statistics,
}: {
    statistics: AnalyticsStatistics;
}) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map((card) => (
                <AnalyticsStatCard
                    key={card.key}
                    title={card.title}
                    value={statistics[card.key]}
                    description={card.description}
                    icon={card.icon}
                />
            ))}
        </div>
    );
}