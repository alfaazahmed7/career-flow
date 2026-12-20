"use client";

import { createResourceAction } from "@/app/dashboard/resources/add-resource/actions";
import { toast } from "react-toastify";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft, FiLink } from "react-icons/fi";

export function CreateResource() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        url: "",
    });
    const [errors, setErrors] = useState({
        name: "",
        url: "",
    });
    const [serverError, setServerError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const isValidUrl = (value: string): boolean => {
        try {
            const parsed = new URL(value);
            return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch {
            return false;
        }
    };

    const validate = (): boolean => {
        const newErrors = {
            name: "",
            url: "",
        };

        const name = formData.name.trim();
        if (!name) {
            newErrors.name = "Resource name is required.";
        }

        const url = formData.url.trim();
        if (!url) {
            newErrors.url = "Resource URL is required.";
        } else if (!isValidUrl(url)) {
            newErrors.url = "Please enter a valid URL starting with http:// or https://.";
        }

        setErrors(newErrors);
        return newErrors.name === "" && newErrors.url === "";
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setServerError("");

        if (!validate()) return;

        const cleanData = {
            name: formData.name.trim(),
            url: formData.url.trim(),
        };

        setIsLoading(true);
        try {
            const result = await createResourceAction(cleanData);
            if (result.success) {
                toast.success(result.message || "Resource created successfully.");
                setFormData({ name: "", url: "" });
                router.push("/dashboard/resources");
            } else {
                setServerError(result.message);
                toast.error(result.message || "Failed to create resource.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const inputClass = (hasError: boolean) =>
        `w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-4 text-sm shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 ${hasError ? "border-red-500" : "border-black/10"
        }`;

    return (
        <div className="mb-6">
            <Link
                href="/dashboard/resources"
                className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-indigo-600 dark:text-neutral-400 dark:hover:text-indigo-400"
            >
                <FiArrowLeft className="h-4 w-4" />
                Back to resources
            </Link>
            <h1 className="mt-3 text-2xl font-bold tracking-tight">
                Add career resource
            </h1>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                Save a useful career-related link for quick access later.
            </p>

            <form
                noValidate
                onSubmit={handleSubmit}
                className="mt-5 max-w-full rounded-2xl border border-black/10 bg-white/60 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-8"
            >
                <div className="grid grid-cols-1 gap-5">
                    <div>
                        <label
                            htmlFor="name"
                            className="mb-1.5 block text-sm font-medium"
                        >
                            Resource Name
                        </label>
                        <div className="relative">
                            <FiLink
                                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                            />
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="e.g. Github Link"
                                value={formData.name}
                                onChange={handleChange}
                                className={inputClass(!!errors.name)}
                                aria-invalid={errors.name ? "true" : "false"}
                                aria-describedby="name-error"
                            />
                        </div>
                        {errors.name && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="name-error">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="url" className="mb-1.5 block text-sm font-medium">
                            Resource URL
                        </label>
                        <div className="relative">
                            <FiLink
                                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                            />
                            <input
                                id="url"
                                name="url"
                                type="url"
                                placeholder="https://github.com/alfaazahmed7"
                                value={formData.url}
                                onChange={handleChange}
                                className={inputClass(!!errors.url)}
                                aria-invalid={errors.url ? "true" : "false"}
                                aria-describedby="url-error"
                            />
                        </div>
                        {errors.url && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="url-error">
                                {errors.url}
                            </p>
                        )}
                    </div>
                </div>

                {serverError && (
                    <div
                        role="alert"
                        className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400"
                    >
                        {serverError}
                    </div>
                )}

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Link
                        href="/dashboard/resources"
                        className="inline-flex items-center justify-center rounded-xl border border-black/10 px-5 py-2.5 text-sm font-medium hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isLoading ? "Creating..." : "Create Resource"}
                    </button>
                </div>
            </form>
        </div>
    );
}
