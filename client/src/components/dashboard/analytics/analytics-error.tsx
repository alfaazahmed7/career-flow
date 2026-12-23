import Link from "next/link";
import { FiAlertCircle } from "react-icons/fi";

interface AnalyticsErrorProps {
    message: string;
}

export default function AnalyticsError({ message }: AnalyticsErrorProps) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center dark:border-red-400/20">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
                <FiAlertCircle className="h-6 w-6" />
            </span>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                Unable to load analytics
            </h2>
            <p className="max-w-md text-sm text-neutral-600 dark:text-neutral-400">
                {message}
            </p>
            <Link
                href="/dashboard/analytics"
                className="mt-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
                Reset to last 30 days
            </Link>
        </div>
    );
}