"use client";

import { useRef } from "react";
import { FiBriefcase, FiCalendar, FiGrid } from "react-icons/fi";
import type { IconType } from "react-icons";

type Tab = "overview" | "applications" | "interviews";

const tabs: { id: Tab; label: string; icon: IconType }[] = [
    { id: "overview", label: "Overview", icon: FiGrid },
    { id: "applications", label: "Applications", icon: FiBriefcase },
    { id: "interviews", label: "Interviews", icon: FiCalendar },
];

interface AnalyticsTabsProps {
    activeTab: Tab;
    onChange: (tab: Tab) => void;
}

export default function AnalyticsTabs({ activeTab, onChange }: AnalyticsTabsProps) {
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const handleKeyDown = (
        event: React.KeyboardEvent<HTMLButtonElement>,
        index: number
    ) => {
        let nextIndex: number | null = null;

        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = tabs.length - 1;
        }

        if (nextIndex === null) return;

        event.preventDefault();
        onChange(tabs[nextIndex].id);
        tabRefs.current[nextIndex]?.focus();
    };

    return (
        <div
            role="tablist"
            aria-label="Analytics sections"
            className="max-w-[800px] mx-auto flex flex-wrap gap-1 rounded-xl border border-black/10 bg-black/[0.02] p-1 dark:border-white/10 dark:bg-white/[0.03]"
        >
            {tabs.map((tab, index) => {
                const active = tab.id === activeTab;
                const Icon = tab.icon;

                return (
                    <button
                        key={tab.id}
                        ref={(element) => {
                            tabRefs.current[index] = element;
                        }}
                        type="button"
                        role="tab"
                        id={`analytics-tab-${tab.id}`}
                        aria-selected={active}
                        aria-controls={`analytics-panel-${tab.id}`}
                        tabIndex={active ? 0 : -1}
                        onClick={() => onChange(tab.id)}
                        onKeyDown={(event) => handleKeyDown(event, index)}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                            active
                                ? "bg-white text-indigo-600 shadow-sm dark:bg-[#1d2430] dark:text-indigo-400"
                                : "text-neutral-600 hover:bg-black/5 dark:text-neutral-400 dark:hover:bg-white/10"
                        }`}
                    >
                        <Icon className="h-4 w-4" />
                        {tab.label}
                    </button>
                );
            })}
        </div>
    );
}