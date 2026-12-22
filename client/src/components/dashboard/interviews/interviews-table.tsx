"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { InterviewListingItem } from "@/types/interview.type";
import { InterviewDetailsModal } from "@/components/dashboard/interviews/interview-details-modal";
import { FiEye, FiEdit2, FiTrash2 } from "react-icons/fi";

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
    });
}

function formatTime(time: string) {
    if (!time) return time;
    const parts = String(time).split(":");
    return `${parts[0]}:${parts[1]}`;
}

const interviewStatusOptions = [
    { value: "scheduled", label: "Scheduled", badgeClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
    { value: "completed", label: "Completed", badgeClass: "bg-green-500/10 text-green-600 dark:text-green-400" },
    { value: "cancelled", label: "Cancelled", badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400" },
    { value: "rescheduled", label: "Rescheduled", badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
];

const interviewOutcomeOptions = [
    { value: "pending", label: "Pending", badgeClass: "bg-neutral-500/10 text-neutral-600 dark:text-neutral-400" },
    { value: "passed", label: "Passed", badgeClass: "bg-green-500/10 text-green-600 dark:text-green-400" },
    { value: "failed", label: "Failed", badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400" },
];

function getStatusOption(value: string) {
    return interviewStatusOptions.find((option) => option.value === value);
}

function getOutcomeOption(value: string) {
    return interviewOutcomeOptions.find((option) => option.value === value);
}

function StatusBadge({ value }: { value: string }) {
    const status = getStatusOption(value);
    if (!status) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-500/10 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-neutral-600 dark:text-neutral-400">
                {value}
            </span>
        );
    }
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${status.badgeClass}`}>
            {status.label}
        </span>
    );
}

function OutcomeBadge({ value }: { value: string }) {
    const outcome = getOutcomeOption(value);
    if (!outcome) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-500/10 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-neutral-600 dark:text-neutral-400">
                {value}
            </span>
        );
    }
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${outcome.badgeClass}`}>
            {outcome.label}
        </span>
    );
}

function ActionButtons({
    onView,
    onEdit,
    onDelete,
}: {
    onView: () => void;
    onEdit: () => void;
    onDelete: () => void;
}) {
    return (
        <div className="flex items-center justify-end gap-1">
            <button
                type="button"
                onClick={onView}
                title="View details"
                aria-label="View details"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
                <FiEye className="h-4 w-4" />
            </button>
            <button
                type="button"
                onClick={onEdit}
                title="Edit"
                aria-label="Edit"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
                <FiEdit2 className="h-4 w-4" />
            </button>
            <button
                type="button"
                onClick={onDelete}
                title="Delete"
                aria-label="Delete"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-red-500/10 hover:text-red-600 dark:text-neutral-400 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
                <FiTrash2 className="h-4 w-4" />
            </button>
        </div>
    );
}

export function InterviewsTable({ interviews }: { interviews: InterviewListingItem[] }) {
    const [selectedInterview, setSelectedInterview] = useState<InterviewListingItem | null>(null);

    const handleView = (interview: InterviewListingItem) => {
        setSelectedInterview(interview);
    };

    const handleEdit = () => {
        toast.info("Edit interview is coming soon.");
    };

    const handleDelete = () => {
        toast.info("Delete interview is coming soon.");
    };

    if (interviews.length === 0) {
        return null;
    }

    return (
        <>
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="bg-black/[0.03] dark:bg-white/[0.05]">
                            <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Company</th>
                            <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Job Title</th>
                            <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Interview Date</th>
                            <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Interview Time</th>
                            <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Status</th>
                            <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Outcome</th>
                            <th className="px-5 py-3 align-middle text-center text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {interviews.map((interview) => (
                            <tr
                                key={interview.id}
                                className="border-t border-black/10 dark:border-white/10 transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                            >
                                <td className="px-5 py-4 align-middle">
                                    <div className="flex items-center gap-2">
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600/10 text-xs font-semibold text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                                            {interview.company_name.charAt(0).toUpperCase()}
                                        </span>
                                        <span className="truncate font-medium">{interview.company_name}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-4 align-middle">
                                    <span className="block max-w-[260px] truncate text-neutral-700 dark:text-neutral-300">
                                        {interview.job_title}
                                    </span>
                                </td>
                                <td className="px-5 py-4 align-middle whitespace-nowrap text-neutral-600 dark:text-neutral-400">
                                    {formatDate(interview.date)}
                                </td>
                                <td className="px-5 py-4 align-middle whitespace-nowrap text-neutral-600 dark:text-neutral-400">
                                    {formatTime(interview.time)}
                                </td>
                                <td className="px-5 py-4 align-middle">
                                    <StatusBadge value={interview.status} />
                                </td>
                                <td className="px-5 py-4 align-middle">
                                    <OutcomeBadge value={interview.outcome} />
                                </td>
                                <td className="px-5 py-4 align-middle">
                                    <ActionButtons
                                        onView={() => handleView(interview)}
                                        onEdit={handleEdit}
                                        onDelete={handleDelete}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="md:hidden divide-y divide-black/10 dark:divide-white/10">
                {interviews.map((interview) => (
                    <div key={interview.id} className="p-4">
                        <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-semibold">{interview.job_title}</span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600/10 text-xs font-semibold text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                                {interview.company_name.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                            <span className="truncate text-sm text-neutral-700 dark:text-neutral-300">{interview.company_name}</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="text-xs text-neutral-600 dark:text-neutral-400">{formatDate(interview.date)}</span>
                            <span className="text-xs text-neutral-600 dark:text-neutral-400">{formatTime(interview.time)}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                            <StatusBadge value={interview.status} />
                            <OutcomeBadge value={interview.outcome} />
                        </div>
                        <div className="mt-3 flex justify-end">
                            <ActionButtons
                                onView={() => handleView(interview)}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {selectedInterview && (
                    <InterviewDetailsModal
                        interview={selectedInterview}
                        onClose={() => setSelectedInterview(null)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
