"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";

export function InterviewDeleteModal({
    interview,
    isLoading,
    onConfirm,
    onClose,
}: {
    interview: { id: string; company_name: string; job_title: string };
    isLoading: boolean;
    onConfirm: () => void;
    onClose: () => void;
}) {
    // Close on Escape and lock background scrolling while the modal is open.
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        document.addEventListener("keydown", handleKeyDown);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [onClose]);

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
                aria-labelledby="delete-interview-title"
                className="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-[#151a23]"
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={(event) => event.stopPropagation()}
            >
                {/* Header */}
                <div className="flex shrink-0 items-start justify-between gap-4 border-b border-black/10 px-6 py-5 dark:border-white/10">
                    <div className="min-w-0">
                        <h2
                            id="delete-interview-title"
                            className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white"
                        >
                            Delete interview
                        </h2>
                        <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                            Are you sure you want to delete the interview for{" "}
                            <strong>{interview.job_title}</strong> at{" "}
                            <strong>{interview.company_name}</strong>? This cannot be undone.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        title="Close"
                        aria-label="Close"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-black/5 hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                        <FiX className="h-5 w-5" />
                    </button>
                </div>

                {/* Footer */}
                <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-black/10 px-6 py-4 dark:border-white/10">
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center justify-center rounded-xl border border-black/10 px-4 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none dark:border-white/10 dark:text-neutral-200 dark:hover:bg-white/10"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isLoading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none"
                    >
                        {isLoading ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}
