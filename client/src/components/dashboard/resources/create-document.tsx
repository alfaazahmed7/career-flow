"use client";

import { createDocumentAction } from "@/app/dashboard/resources/add-document/actions";
import { toast } from "react-toastify";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft, FiFileText } from "react-icons/fi";
import { CustomSelect } from "@/components/ui/custom-select";
import { ApplicationOption } from "@/components/dashboard/applications/new/application-options";

type DocumentType = "resume" | "cover_letter" | "certificate" | "portfolio" | "other";

type FormValues = {
    name: string;
    type: DocumentType | "";
    file: File | null;
};

const DOCUMENT_TYPE_OPTIONS: ApplicationOption[] = [
    { value: "resume", label: "Resume", icon: FiFileText },
    { value: "cover_letter", label: "Cover Letter", icon: FiFileText },
    { value: "certificate", label: "Certificate", icon: FiFileText },
    { value: "portfolio", label: "Portfolio", icon: FiFileText },
    { value: "other", label: "Other", icon: FiFileText },
];

const ACCEPTED_FILE_TYPES = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export function CreateDocument() {
    const router = useRouter();
    const [formData, setFormData] = useState<FormValues>({
        name: "",
        type: "",
        file: null,
    });
    const [errors, setErrors] = useState({
        name: "",
        type: "",
        file: "",
    });
    const [serverError, setServerError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleTypeChange = (value: string) => {
        setFormData((prev) => ({ ...prev, type: value as DocumentType }));
        setErrors((prev) => ({ ...prev, type: "" }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setFormData((prev) => ({ ...prev, file }));
        setErrors((prev) => ({ ...prev, file: "" }));
    };

    const validate = (): boolean => {
        const newErrors = {
            name: "",
            type: "",
            file: "",
        };

        const name = formData.name.trim();
        if (!name) {
            newErrors.name = "Document name is required.";
        }

        if (!formData.type) {
            newErrors.type = "Please select a document type.";
        }

        if (!formData.file) {
            newErrors.file = "Please select a file.";
        } else if (!ACCEPTED_FILE_TYPES.includes(formData.file.type)) {
            newErrors.file = "Only PDF, DOC, and DOCX files are allowed.";
        } else if (formData.file.size > MAX_FILE_SIZE) {
            newErrors.file = "File must not exceed 5 MB.";
        }

        setErrors(newErrors);
        return newErrors.name === "" && newErrors.type === "" && newErrors.file === "";
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setServerError("");

        if (!validate()) return;

        const payload = new FormData();
        payload.append("name", formData.name.trim());
        payload.append("type", formData.type);
        payload.append("file", formData.file!);

        setIsLoading(true);
        try {
            const result = await createDocumentAction(payload);
            if (result.success) {
                toast.success(result.message || "Document created successfully.");
                router.push("/dashboard/resources");
            } else {
                setServerError(result.message);
                toast.error(result.message || "Failed to create document.");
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
                Add document
            </h1>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                Upload a resume, cover letter, certificate, or portfolio file.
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
                            Document Name
                        </label>
                        <div className="relative">
                            <FiFileText
                                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                            />
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="e.g. My Resume"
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
                        <label
                            htmlFor="type"
                            className="mb-1.5 block text-sm font-medium"
                        >
                            Document Type
                        </label>
                        <CustomSelect
                            id="type"
                            label=""
                            placeholder="Select document type"
                            options={DOCUMENT_TYPE_OPTIONS}
                            value={formData.type}
                            onChange={handleTypeChange}
                            error={errors.type}
                        />
                        {errors.type && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="type-error">
                                {errors.type}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="file"
                            className="mb-1.5 block text-sm font-medium"
                        >
                            Document File
                        </label>
                        <div className="relative">
                            <input
                                id="file"
                                type="file"
                                accept={ACCEPTED_FILE_TYPES.join(",")}
                                onChange={handleFileChange}
                                className="sr-only"
                                aria-invalid={errors.file ? "true" : "false"}
                                aria-describedby="file-error"
                            />
                            <label
                                htmlFor="file"
                                className={`flex w-full items-center justify-between rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 dark:border-white/10 ${errors.file ? "border-red-500" : ""
                                }`}
                            >
                                <span className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                                    <FiFileText className="h-4 w-4" />
                                    Choose file
                                </span>
                                {formData.file ? (
                                    <span className="truncate text-neutral-900 dark:text-neutral-100">
                                        {formData.file.name}
                                    </span>
                                ) : (
                                    <span className="text-neutral-400">No file selected</span>
                                )}
                            </label>
                            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                                Accepted formats: PDF, DOC, DOCX. Max size: 5 MB.
                            </p>
                            {errors.file && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="file-error">
                                    {errors.file}
                                </p>
                            )}
                        </div>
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
                        {isLoading ? "Creating..." : "Create Document"}
                    </button>
                </div>
            </form>
        </div>
    );
}
