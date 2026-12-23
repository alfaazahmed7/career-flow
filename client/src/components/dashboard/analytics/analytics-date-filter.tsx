"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FiCalendar } from "react-icons/fi";
import {
    isValidDateOnly,
    type AnalyticsRange,
} from "@/types/analytics.type";

const presets: { value: AnalyticsRange; label: string }[] = [
    { value: "7d", label: "7D" },
    { value: "30d", label: "30D" },
    { value: "3m", label: "3M" },
    { value: "6m", label: "6M" },
    { value: "12m", label: "12M" },
    { value: "all", label: "All Time" },
];

interface AnalyticsDateFilterProps {
    range: AnalyticsRange;
    from?: string;
    to?: string;
    rangeLabel: string;
}

export default function AnalyticsDateFilter({
    range,
    from,
    to,
    rangeLabel,
}: AnalyticsDateFilterProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [customOpen, setCustomOpen] = useState(range === "custom");
    const [customFrom, setCustomFrom] = useState(from ?? "");
    const [customTo, setCustomTo] = useState(to ?? "");
    const [error, setError] = useState("");

    useEffect(() => {
        if (range === "custom") {
            setCustomOpen(true);
            setCustomFrom(from ?? "");
            setCustomTo(to ?? "");
        } else {
            setCustomOpen(false);
        }
    }, [range, from, to]);

    const navigate = (nextRange: AnalyticsRange, nextFrom?: string, nextTo?: string) => {
        const params = new URLSearchParams(window.location.search);
        params.delete("range");
        params.delete("from");
        params.delete("to");

        params.set("range", nextRange);

        if (nextRange === "custom" && nextFrom && nextTo) {
            params.set("from", nextFrom);
            params.set("to", nextTo);
        }

        const query = params.toString();
        const currentParams = new URLSearchParams(window.location.search);
        const currentRange = currentParams.get("range");
        const currentFrom = currentParams.get("from");
        const currentTo = currentParams.get("to");

        const unchanged =
            currentRange === nextRange &&
            (nextRange === "custom"
                ? currentFrom === nextFrom && currentTo === nextTo
                : !currentFrom && !currentTo);

        if (unchanged) return;

        setError("");
        router.push(`${pathname}?${query}`, { scroll: false });
    };

    const applyCustom = () => {
        if (!customFrom || !customTo) {
            setError("Please select both a start and an end date.");
            return;
        }

        if (!isValidDateOnly(customFrom) || !isValidDateOnly(customTo)) {
            setError("Please enter valid dates in YYYY-MM-DD format.");
            return;
        }

        if (customFrom > customTo) {
            setError("Start date must be on or before the end date.");
            return;
        }

        navigate("custom", customFrom, customTo);
    };

    const openCustom = () => {
        if (range === "custom") return;
        setCustomOpen(true);
        setCustomFrom("");
        setCustomTo("");
        setError("");
    };

    const isCustomActive = range === "custom";
    const showCustomInputs = isCustomActive || customOpen;

    return (
        <div className="flex min-w-0 flex-col items-stretch gap-2 sm:items-end">
            <div className="flex flex-wrap items-center gap-1.5">
                {presets.map((preset) => {
                    const active = range === preset.value;

                    return (
                        <button
                            key={preset.value}
                            type="button"
                            onClick={() => navigate(preset.value)}
                            aria-pressed={active}
                            className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                                active
                                    ? "border-indigo-600 bg-indigo-600 text-white"
                                    : "border-black/10 bg-transparent text-neutral-600 hover:bg-black/5 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-white/10"
                            }`}
                        >
                            {preset.label}
                        </button>
                    );
                })}

                <button
                    type="button"
                    onClick={openCustom}
                    aria-pressed={isCustomActive}
                    className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        isCustomActive
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-black/10 bg-transparent text-neutral-600 hover:bg-black/5 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-white/10"
                    }`}
                >
                    <FiCalendar className="h-4 w-4" />
                    Custom
                </button>
            </div>

            {showCustomInputs && (
                <div className="flex flex-col gap-2 rounded-xl border border-black/10 bg-white/60 p-3 dark:border-white/10 dark:bg-[#151a23] sm:flex-row sm:items-end sm:justify-end">
                    <label className="flex flex-col gap-1 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                        Start date
                        <input
                            type="date"
                            value={customFrom}
                            onChange={(event) => setCustomFrom(event.target.value)}
                            className="rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 dark:text-white"
                        />
                    </label>
                    <label className="flex flex-col gap-1 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                        End date
                        <input
                            type="date"
                            value={customTo}
                            onChange={(event) => setCustomTo(event.target.value)}
                            className="rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 dark:text-white"
                        />
                    </label>
                    <button
                        type="button"
                        onClick={applyCustom}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                        Apply
                    </button>
                </div>
            )}

            {error && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400">
                    {error}
                </p>
            )}

            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Showing: {rangeLabel}
            </p>
        </div>
    );
}