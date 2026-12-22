"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FiX, FiCalendar, FiClock, FiExternalLink, FiLink2, FiMapPin } from "react-icons/fi";
import { InterviewListingItem } from "@/types/interview.type";
import Link from "next/link";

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

function toReadableLabel(value: string) {
    return value
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function StatusBadge({ value }: { value: string }) {
    const options = [
        { value: "scheduled", label: "Scheduled", badgeClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
        { value: "completed", label: "Completed", badgeClass: "bg-green-500/10 text-green-600 dark:text-green-400" },
        { value: "cancelled", label: "Cancelled", badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400" },
        { value: "rescheduled", label: "Rescheduled", badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
    ];
    const status = options.find((option) => option.value === value);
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
    const options = [
        { value: "pending", label: "Pending", badgeClass: "bg-neutral-500/10 text-neutral-600 dark:text-neutral-400" },
        { value: "passed", label: "Passed", badgeClass: "bg-green-500/10 text-green-600 dark:text-green-400" },
        { value: "failed", label: "Failed", badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400" },
    ];
    const outcome = options.find((option) => option.value === value);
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

function DetailItem({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="rounded-xl border border-black/10 bg-black/[0.02] px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
            <p className="text-xs font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                {label}
            </p>
            <div className="mt-1.5 text-sm font-medium text-neutral-800 dark:text-neutral-100">
                {children}
            </div>
        </div>
    );
}

export function InterviewDetailsModal({
    interview,
    onClose,
}: {
    interview: InterviewListingItem;
    onClose: () => void;
}) {
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [onClose]);

    const companyInitial =
        interview.company_name?.trim().charAt(0).toUpperCase() || "?";

    const hasMeetingUrl =
        interview.meeting_url?.trim() ??
        false;
    const hasLocation =
        interview.location?.trim() ??
        false;

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-md dark:bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="interview-details-title"
                className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-[#151a23]"
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex shrink-0 items-start justify-between gap-4 border-b border-black/10 px-6 py-5 dark:border-white/10">
                    <div className="flex min-w-0 items-start gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600/10 text-base font-semibold text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                            {companyInitial}
                        </span>
                        <div className="min-w-0">
                            <h2
                                id="interview-details-title"
                                className="truncate text-lg font-semibold tracking-tight text-neutral-900 dark:text-white"
                            >
                                {interview.job_title}
                            </h2>
                            <p className="mt-0.5 truncate text-sm text-neutral-600 dark:text-neutral-400">
                                {interview.company_name}
                            </p>
                            <div className="mt-2">
                                <StatusBadge value={interview.status} />
                                <OutcomeBadge value={interview.outcome} />
                            </div>
                        </div>
                    </div>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={onClose}
                        title="Close"
                        aria-label="Close"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-black/5 hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                        <FiX className="h-5 w-5" />
                    </button>
                </div>

                <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-5">
                    <section>
                        <h3 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                            Interview Information
                        </h3>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                            <DetailItem label="Interview Type">
                                {toReadableLabel(interview.type)}
                            </DetailItem>
                            <DetailItem label="Interview Date">
                                <span className="inline-flex items-center gap-2">
                                    <FiCalendar className="h-4 w-4 shrink-0" />
                                    {formatDate(interview.date)}
                                </span>
                            </DetailItem>
                            <DetailItem label="Interview Time">
                                <span className="inline-flex items-center gap-2">
                                    <FiClock className="h-4 w-4 shrink-0" />
                                    {formatTime(interview.time)}
                                </span>
                            </DetailItem>
                            <DetailItem label="Duration">
                                <span>{interview.duration_minutes} minutes</span>
                            </DetailItem>
                        </div>
                    </section>

                    {hasMeetingUrl || hasLocation ? (
                        <section>
                            <h3 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                                Meeting Details
                            </h3>
                            <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                {hasMeetingUrl ? (
                                    <DetailItem label="Meeting URL">
                                        <a
                                            href={interview.meeting_url!}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex max-w-full items-center gap-1.5 text-indigo-600 hover:underline dark:text-indigo-400"
                                        >
                                            <FiLink2 className="h-4 w-4 shrink-0" />
                                            <span className="truncate">{interview.meeting_url}</span>
                                            <FiExternalLink className="h-3.5 w-3.5 shrink-0" />
                                        </a>
                                    </DetailItem>
                                ) : null}
                                {hasLocation ? (
                                    <DetailItem label="Location">
                                        <span className="inline-flex items-center gap-2">
                                            <FiMapPin className="h-4 w-4 shrink-0" />
                                            {interview.location}
                                        </span>
                                    </DetailItem>
                                ) : null}
                            </div>
                        </section>
                    ) : null}
                </div>

                <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-black/10 px-6 py-4 dark:border-white/10">
                    <Link
                        href={`/dashboard/interviews/new?applicationId=${interview.application_id}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none"
                    >
                        <FiCalendar className="h-4 w-4" />
                        Schedule another
                    </Link>
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center justify-center rounded-xl border border-black/10 px-4 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none dark:border-white/10 dark:text-neutral-200 dark:hover:bg-white/10"
                    >
                        Close
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}
