"use client";

import { updateInterviewAction } from "@/app/dashboard/interviews/[interviewId]/edit/actions";
import { CustomSelect } from "@/components/ui/custom-select";
import {
    Interview,
    UpdateInterviewData,
} from "@/types/interview.type";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import {
    FiArrowLeft,
    FiBriefcase,
    FiCalendar,
    FiClock,
    FiCpu,
    FiFilter,
    FiLink,
    FiMapPin,
    FiMessageCircle,
    FiUsers,
} from "react-icons/fi";

function toInputDate(value: string): string {
    return value.split("T")[0];
}

function toInputTime(value: string): string {
    return String(value).substring(0, 5);
}

const interviewTypeOptions = [
    { value: "hr", label: "HR Interview", icon: FiUsers },
    { value: "technical", label: "Technical Interview", icon: FiCpu },
    { value: "screening", label: "Screening Interview", icon: FiFilter },
    { value: "behavioral", label: "Behavioral Interview", icon: FiMessageCircle },
];

const interviewStatusOptions = [
    { value: "scheduled", label: "Scheduled" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
    { value: "rescheduled", label: "Rescheduled" },
];

const interviewOutcomeOptions = [
    { value: "pending", label: "Pending" },
    { value: "passed", label: "Passed" },
    { value: "failed", label: "Failed" },
];

type EditInterviewErrors = {
    type: string;
    date: string;
    time: string;
    duration_minutes: string;
    meeting_url: string;
    location: string;
    status: string;
    outcome: string;
};

export function EditInterview({
    interviewId,
    interview,
    companyName,
    jobTitle,
}: {
    interviewId: string;
    interview: Interview;
    companyName: string;
    jobTitle: string;
}) {
    const router = useRouter();
    const [formData, setFormData] = useState<{
        type: string;
        date: string;
        time: string;
        duration_minutes: string;
        meeting_url: string;
        location: string;
        status: string;
        outcome: string;
    }>({
        type: interview.type,
        date: toInputDate(interview.date),
        time: toInputTime(interview.time),
        duration_minutes: String(interview.duration_minutes),
        meeting_url: interview.meeting_url ?? "",
        location: interview.location ?? "",
        status: interview.status,
        outcome: interview.outcome,
    });
    const [errors, setErrors] = useState<EditInterviewErrors>({
        type: "",
        date: "",
        time: "",
        duration_minutes: "",
        meeting_url: "",
        location: "",
        status: "",
        outcome: "",
    });
    const [serverError, setServerError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleSelect = (name: string, value: string) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = (): boolean => {
        const newErrors: EditInterviewErrors = {
            type: "",
            date: "",
            time: "",
            duration_minutes: "",
            meeting_url: "",
            location: "",
            status: "",
            outcome: "",
        };

        if (!formData.type) {
            newErrors.type = "Please select an interview type.";
        }

        if (!formData.date) {
            newErrors.date = "Interview date is required.";
        } else if (Number.isNaN(Date.parse(formData.date))) {
            newErrors.date = "Please enter a valid date.";
        }

        if (!formData.time) {
            newErrors.time = "Interview time is required.";
        } else if (!/^\d{2}:\d{2}$/.test(formData.time)) {
            newErrors.time = "Please enter a valid time.";
        }

        const duration = Number(formData.duration_minutes);
        if (!formData.duration_minutes.trim()) {
            newErrors.duration_minutes = "Interview duration is required.";
        } else if (!Number.isInteger(duration) || duration <= 0) {
            newErrors.duration_minutes =
                "Duration must be a positive whole number of minutes.";
        }

        const meetingUrl = formData.meeting_url.trim();
        if (meetingUrl) {
            try {
                const parsed = new URL(meetingUrl);
                if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
                    throw new Error("invalid protocol");
                }
            } catch {
                newErrors.meeting_url =
                    "Please enter a valid URL starting with http:// or https://.";
            }
        }

        if (formData.location.trim().length > 255) {
            newErrors.location = "Location must be 255 characters or less.";
        }

        if (!formData.status) {
            newErrors.status = "Please select an interview status.";
        }

        if (!formData.outcome) {
            newErrors.outcome = "Please select an interview outcome.";
        }

        setErrors(newErrors);
        return Object.values(newErrors).every((message) => message === "");
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setServerError("");

        if (!validate()) return;

        const cleanData: UpdateInterviewData = {
            type: formData.type as UpdateInterviewData["type"],
            date: formData.date,
            time: formData.time,
            duration_minutes: Number(formData.duration_minutes),
            status: formData.status as UpdateInterviewData["status"],
            outcome: formData.outcome as UpdateInterviewData["outcome"],
        };
        if (formData.meeting_url.trim()) {
            cleanData.meeting_url = formData.meeting_url.trim();
        }
        if (formData.location.trim()) {
            cleanData.location = formData.location.trim();
        }

        setIsLoading(true);
        try {
            const result = await updateInterviewAction(interviewId, cleanData);
            if (result.success) {
                toast.success(result.message || "Interview updated successfully.");
                router.push("/dashboard/interviews");
            } else {
                setServerError(result.message);
                toast.error(result.message || "Failed to update interview.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const inputClass = (hasError: boolean) =>
        `w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-4 text-sm shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 ${hasError ? "border-red-500" : "border-black/10"
        }`;

    const sectionTitle = (title: string) => (
        <div className="flex items-center gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                {title}
            </h2>
            <div className="h-px flex-1 bg-black/10 dark:bg-white/10" />
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <div className="mb-6">
                <Link
                    href="/dashboard/interviews"
                    className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-indigo-600 dark:text-neutral-400 dark:hover:text-indigo-400"
                >
                    <FiArrowLeft className="h-4 w-4" />
                    Back to interviews
                </Link>
                <h1 className="mt-3 text-2xl font-bold tracking-tight">
                    Edit Interview
                </h1>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    Update the interview details. The job application details cannot be changed here.
                </p>
                {serverError && (
                    <div
                        role="alert"
                        className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400"
                    >
                        {serverError}
                    </div>
                )}
            </div>

            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-black/10 bg-white/60 p-4 dark:border-white/10 dark:bg-[#151a23] sm:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                    <FiBriefcase className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Related application
                    </p>
                    <p className="mt-1 truncate font-semibold text-neutral-900 dark:text-white">
                        {jobTitle}
                    </p>
                    <p className="truncate text-sm text-neutral-600 dark:text-neutral-400">
                        {companyName}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                        Application and company details are managed in the job application and cannot be changed from here.
                    </p>
                </div>
            </div>

            <form
                noValidate
                onSubmit={handleSubmit}
                className="rounded-2xl border border-black/10 bg-white/60 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-8"
            >
                <div className="border-b border-black/10 pb-6 dark:border-white/10">
                    {sectionTitle("Interview details")}
                    <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                        <CustomSelect
                            id="type"
                            label="Interview Type"
                            placeholder="Select interview type"
                            options={interviewTypeOptions}
                            value={formData.type}
                            onChange={(value) => handleSelect("type", value)}
                            error={errors.type}
                        />

                        <div>
                            <label htmlFor="date" className="mb-1.5 block text-sm font-medium">
                                Interview Date
                            </label>
                            <div className="relative">
                                <FiCalendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                                <input
                                    id="date"
                                    name="date"
                                    type="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    className={`${inputClass(!!errors.date)} [color-scheme:light] dark:[color-scheme:dark]`}
                                    aria-invalid={errors.date ? "true" : "false"}
                                    aria-describedby="date-error"
                                />
                            </div>
                            {errors.date && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="date-error">
                                    {errors.date}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="time" className="mb-1.5 block text-sm font-medium">
                                Interview Time
                            </label>
                            <div className="relative">
                                <FiClock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                                <input
                                    id="time"
                                    name="time"
                                    type="time"
                                    value={formData.time}
                                    onChange={handleChange}
                                    className={`${inputClass(!!errors.time)} [color-scheme:light] dark:[color-scheme:dark]`}
                                    aria-invalid={errors.time ? "true" : "false"}
                                    aria-describedby="time-error"
                                />
                            </div>
                            {errors.time && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="time-error">
                                    {errors.time}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="duration_minutes" className="mb-1.5 block text-sm font-medium">
                                Duration (minutes)
                            </label>
                            <div className="relative">
                                <FiClock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                                <input
                                    id="duration_minutes"
                                    name="duration_minutes"
                                    type="number"
                                    min={1}
                                    step={1}
                                    placeholder="e.g. 60"
                                    value={formData.duration_minutes}
                                    onChange={handleChange}
                                    className={inputClass(!!errors.duration_minutes)}
                                    aria-invalid={errors.duration_minutes ? "true" : "false"}
                                    aria-describedby="duration-error duration-help"
                                />
                            </div>
                            {errors.duration_minutes && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="duration-error">
                                    {errors.duration_minutes}
                                </p>
                            )}
                            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400" id="duration-help">
                                Enter a positive whole number of minutes.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6 border-b border-black/10 pb-6 dark:border-white/10">
                    {sectionTitle("Interview outcome")}
                    <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                        <CustomSelect
                            id="status"
                            label="Interview Status"
                            placeholder="Select interview status"
                            options={interviewStatusOptions}
                            value={formData.status}
                            onChange={(value) => handleSelect("status", value)}
                            error={errors.status}
                        />

                        <CustomSelect
                            id="outcome"
                            label="Interview Outcome"
                            placeholder="Select interview outcome"
                            options={interviewOutcomeOptions}
                            value={formData.outcome}
                            onChange={(value) => handleSelect("outcome", value)}
                            error={errors.outcome}
                        />
                    </div>
                </div>

                <div className="mt-6 border-b border-black/10 pb-6 dark:border-white/10">
                    {sectionTitle("Meeting details")}
                    <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label htmlFor="meeting_url" className="mb-1.5 block text-sm font-medium">
                                Meeting URL
                            </label>
                            <div className="relative">
                                <FiLink className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                                <input
                                    id="meeting_url"
                                    name="meeting_url"
                                    type="url"
                                    placeholder="https://meet.google.com/abc-defg-hij"
                                    value={formData.meeting_url}
                                    onChange={handleChange}
                                    className={inputClass(!!errors.meeting_url)}
                                    aria-invalid={errors.meeting_url ? "true" : "false"}
                                    aria-describedby="meeting_url-error meeting_url-help"
                                />
                            </div>
                            {errors.meeting_url && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="meeting_url-error">
                                    {errors.meeting_url}
                                </p>
                            )}
                            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400" id="meeting_url-help">
                                Optional. Leave empty for in-person interviews.
                            </p>
                        </div>

                        <div>
                            <label htmlFor="location" className="mb-1.5 block text-sm font-medium">
                                Interview Location
                            </label>
                            <div className="relative">
                                <FiMapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                                <input
                                    id="location"
                                    name="location"
                                    type="text"
                                    placeholder="e.g. New York Office"
                                    value={formData.location}
                                    onChange={handleChange}
                                    maxLength={255}
                                    className={inputClass(!!errors.location)}
                                    aria-invalid={errors.location ? "true" : "false"}
                                    aria-describedby="location-error location-help"
                                />
                            </div>
                            {errors.location && (
                                <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="location-error">
                                    {errors.location}
                                </p>
                            )}
                            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400" id="location-help">
                                Optional. Leave empty for online interviews.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Link
                        href="/dashboard/interviews"
                        className="inline-flex items-center justify-center rounded-xl border border-black/10 px-5 py-2.5 text-sm font-medium hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isLoading ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </motion.div>
    );
}
