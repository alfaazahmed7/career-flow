"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";

interface DeleteAccountModalProps {
    isLoading: boolean;
    onConfirm: (currentPassword: string) => void;
    onClose: () => void;
}

export function DeleteAccountModal({
    isLoading,
    onConfirm,
    onClose,
}: DeleteAccountModalProps) {
    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");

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

    const handleConfirm = (): void => {
        if (!password) {
            setPasswordError("Current password is required.");
            return;
        }
        setPasswordError("");
        onConfirm(password);
    };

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
                aria-labelledby="delete-account-title"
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
                            id="delete-account-title"
                            className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white"
                        >
                            Delete Account
                        </h2>
                        <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                            Deleting your account is permanent. Your applications,
                            interviews, career resources, and uploaded documents will be
                            permanently removed and cannot be recovered.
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

                {/* Body */}
                <div className="flex-1 px-6 py-4">
                    <div className="space-y-3">
                        <div>
                            <label htmlFor="delete-account-password" className="mb-1.5 block text-sm font-medium">
                                Current password
                            </label>
                            <input
                                id="delete-account-password"
                                type="password"
                                autoComplete="current-password"
                                placeholder="Enter your current password"
                                value={password}
                                onChange={(event) => {
                                    setPassword(event.target.value);
                                    setPasswordError("");
                                }}
                                className={`w-full rounded-xl border border-black/10 bg-transparent px-4 py-2.5 text-sm shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 ${passwordError ? "border-red-500" : ""}`}
                                aria-invalid={passwordError ? "true" : "false"}
                            />
                            {passwordError && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                    {passwordError}
                                </p>
                            )}
                        </div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Enter your current password to confirm deletion.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-black/10 px-6 py-4 dark:border-white/10">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                        className="inline-flex items-center justify-center rounded-xl border border-black/10 px-4 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:text-neutral-200 dark:hover:bg-white/10"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleConfirm}
                        disabled={isLoading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none"
                    >
                        {isLoading ? "Deleting account..." : "Delete account"}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}
