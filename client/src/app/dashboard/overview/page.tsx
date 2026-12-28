import { getDashboardOverview } from "@/services/overview.server.service";
import OverviewContent from "@/components/dashboard/overview/overview-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard – CareerFlow",
  description:
    "Get an overview of your job search activity, application progress, upcoming interviews, and career statistics.",
};

export default async function OverviewPage() {
    try {
        const response = await getDashboardOverview();
        return <OverviewContent overview={response.overview} />;
    } catch (error) {
        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                Failed to load dashboard overview. Please try again later.
            </div>
        );
    }
}