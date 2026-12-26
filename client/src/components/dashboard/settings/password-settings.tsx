"use client";

import { useState } from "react";
import { FiEye, FiEyeOff, FiKey, FiLock } from "react-icons/fi";
import { validateRegisterPassword } from "@/lib/auth-validation";

interface PasswordSettingsProps {
    onChangePassword: (data: {
        currentPassword: string;
        newPassword: string;
    }) => Promise<void>;
    isLoading: boolean;
}

export default function PasswordSettings({
    onChangePassword,
    isLoading,
}: PasswordSettingsProps) {
    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const toggleVisibility = (field: "current" | "new" | "confirm"): void => {
        if (field === "current") setShowCurrent((prev) => !prev);
        if (field === "new") setShowNew((prev) => !prev);
        if (field === "confirm") setShowConfirm((prev) => !prev);
    };

    const validate = (): boolean => {
        const newErrors = {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        };
        let valid = true;

        if (!formData.currentPassword) {
            newErrors.currentPassword = "Current password is required.";
            valid = false;
        }

        const passwordError = validateRegisterPassword(formData.newPassword);
        if (passwordError) {
            newErrors.newPassword = passwordError;
            valid = false;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match.";
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();

        if (!validate()) return;
        if (submitting) return;

        setSubmitting(true);
        try {
            await onChangePassword({
                currentPassword: formData.currentPassword,
                newPassword: formData.newPassword,
            });
            setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
            setErrors({ currentPassword: "", newPassword: "", confirmPassword: "" });
        } catch {
            // Error is surfaced by the calling layer.
        } finally {
            setSubmitting(false);
        }
    };

    const inputClass = (hasError: boolean): string =>
        `w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 pl-11 ${
            hasError ? "border-red-500" : "border-black/10"
        }`;

    return (
        <section className="rounded-xl border border-black/10 bg-white/60 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold tracking-tight">Password &amp; Security</h2>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Change your account password to keep it secure.
                    </p>
                </div>
            </div>

            <form noValidate onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                    <label htmlFor="settings-current-password" className="mb-1.5 block text-sm font-medium">
                        Current password
                    </label>
                    <div className="relative">
                        <FiLock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                        <input
                            id="settings-current-password"
                            name="currentPassword"
                            type={showCurrent ? "text" : "password"}
                            placeholder="Current password"
                            value={formData.currentPassword}
                            onChange={handleChange}
                            className={inputClass(!!errors.currentPassword)}
                            aria-invalid={errors.currentPassword ? "true" : "false"}
                            aria-describedby="settings-current-password-error"
                        />
                        <button
                            type="button"
                            onClick={() => toggleVisibility("current")}
                            aria-label={showCurrent ? "Hide password" : "Show password"}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 cursor-pointer"
                        >
                            {showCurrent ? <FiEye className="h-4 w-4" /> : <FiEyeOff className="h-4 w-4" />}
                        </button>
                    </div>
                    {errors.currentPassword && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="settings-current-password-error">
                            {errors.currentPassword}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="settings-new-password" className="mb-1.5 block text-sm font-medium">
                        New password
                    </label>
                    <div className="relative">
                        <FiKey className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                        <input
                            id="settings-new-password"
                            name="newPassword"
                            type={showNew ? "text" : "password"}
                            placeholder="New password"
                            value={formData.newPassword}
                            onChange={handleChange}
                            className={inputClass(!!errors.newPassword)}
                            aria-invalid={errors.newPassword ? "true" : "false"}
                            aria-describedby="settings-new-password-error"
                        />
                        <button
                            type="button"
                            onClick={() => toggleVisibility("new")}
                            aria-label={showNew ? "Hide password" : "Show password"}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
                        >
                            {showNew ? <FiEye className="h-4 w-4" /> : <FiEyeOff className="h-4 w-4" />}
                        </button>
                    </div>
                    {errors.newPassword && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="settings-new-password-error">
                            {errors.newPassword}
                        </p>
                    )}
                    <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                        At least 8 characters, with uppercase, lowercase, a number, and a special character.
                    </p>
                </div>

                <div>
                    <label htmlFor="settings-confirm-password" className="mb-1.5 block text-sm font-medium">
                        Confirm new password
                    </label>
                    <div className="relative">
                        <FiLock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                        <input
                            id="settings-confirm-password"
                            name="confirmPassword"
                            type={showConfirm ? "text" : "password"}
                            placeholder="Confirm new password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={inputClass(!!errors.confirmPassword)}
                            aria-invalid={errors.confirmPassword ? "true" : "false"}
                            aria-describedby="settings-confirm-password-error"
                        />
                        <button
                            type="button"
                            onClick={() => toggleVisibility("confirm")}
                            aria-label={showConfirm ? "Hide password" : "Show password"}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
                        >
                            {showConfirm ? <FiEye className="h-4 w-4" /> : <FiEyeOff className="h-4 w-4" />}
                        </button>
                    </div>
                    {errors.confirmPassword && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="settings-confirm-password-error">
                            {errors.confirmPassword}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={submitting || isLoading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                    {submitting ? "Updating..." : "Update Password"}
                </button>
            </form>
        </section>
    );
}
