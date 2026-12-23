import type { IconType } from "react-icons";

interface AnalyticsStatCardProps {
    title: string;
    value: number;
    description: string;
    icon: IconType;
    iconClassName?: string;
}

export default function AnalyticsStatCard({
    title,
    value,
    description,
    icon: Icon,
    iconClassName = "bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400",
}: AnalyticsStatCardProps) {
    return (
        <div className="flex items-start gap-4 rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}>
                <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    {title}
                </p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                    {value}
                </p>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    {description}
                </p>
            </div>
        </div>
    );
}