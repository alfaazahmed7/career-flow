"use client";

import { useState } from "react";
import { FiMail, FiUser } from "react-icons/fi";
import { toast } from "react-toastify";
import { validateEmail, validateName } from "@/lib/auth-validation";

interface EditProfileFormProps {
    initialName: string;
    initialEmail: string;
    onSubmit: (data: { name: string; email: string }) => Promise<void>;
    onClose: () => void;
    isLoading: boolean;
}

export default function EditProfileForm({
    initialName,
    initialEmail,
    onSubmit,
    onClose,
    isLoading,
}: EditProfileFormProps) {
    const [formData, setFormData] = useState({ name: initialName, email: initialEmail });
    const [errors, setErrors] = useState({ name: "", email: "" });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = (): boolean => {
        const nameError = validateName(formData.name);
        const emailError = validateEmail(formData.email);
        setErrors({ name: nameError, email: emailError });
        return nameError === "" && emailError === "";
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();

        if (!validate()) return;
        if (submitting) return;

        setSubmitting(true);
        try {
            await onSubmit({
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
            });
            onClose();
        } catch {
            toast.error("Failed to update profile. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const inputClass = (hasError: boolean): string =>
        `w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 ${hasError ? "border-red-500" : "border-black/10"
        }`;

    return (
        <form noValidate onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="settings-name" className="mb-1.5 block text-sm font-medium">
                    Full name
                </label>
                <div className="relative">
                    <FiUser
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                    />
                    <input
                        id="settings-name"
                        name="name"
                        type="text"
                        placeholder="Full name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`${inputClass(!!errors.name)} pl-10`}
                        aria-invalid={errors.name ? "true" : "false"}
                        aria-describedby="settings-name-error"
                    />
                </div>
                {errors.name && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="settings-name-error">
                        {errors.name}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="settings-email" className="mb-1.5 block text-sm font-medium">
                    Email address
                </label>
                <div className="relative">
                    <FiMail
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                    />
                    <input
                        id="settings-email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={`${inputClass(!!errors.email)} pl-10`}
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby="settings-email-error"
                    />
                </div>
                {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="settings-email-error">
                        {errors.email}
                    </p>
                )}
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                    type="button"
                    onClick={onClose}
                    disabled={submitting || isLoading}
                    className="inline-flex items-center justify-center rounded-xl border border-black/10 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:hover:bg-white/5 cursor-pointer"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={submitting || isLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                    {submitting ? "Saving..." : "Save Changes"}
                </button>
            </div>
        </form>
    );
}
