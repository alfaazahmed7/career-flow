"use client";

import { createApplicationAction } from "@/app/dashboard/applications/new/actions";
import {
  jobTypeOptions,
  statusOptions,
  workplaceTypeOptions,
} from "@/components/dashboard/applications/new/application-options";
import { CustomSelect } from "@/components/ui/custom-select";
import { CreateApplicationData } from "@/types/application.type";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiHome,
  FiLink,
  FiPlus,
} from "react-icons/fi";
import { toast } from "react-toastify";

function todayLocalDate() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function CreateApplication() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    company_name: "",
    job_type: "",
    workplace_type: "",
    current_status: "applied",
    date: "",
    url: "",
  });
  const [errors, setErrors] = useState({
    title: "",
    company_name: "",
    job_type: "",
    workplace_type: "",
    current_status: "",
    date: "",
    url: "",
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

  const validate = () => {
    const newErrors = {
      title: "",
      company_name: "",
      job_type: "",
      workplace_type: "",
      current_status: "",
      date: "",
      url: "",
    };

    const title = formData.title.trim();
    if (!title) newErrors.title = "Job title is required.";
    else if (title.length < 2)
      newErrors.title = "Job title must be at least 2 characters.";
    else if (title.length > 100)
      newErrors.title = "Job title must be 100 characters or less.";

    const company = formData.company_name.trim();
    if (!company) newErrors.company_name = "Company name is required.";
    else if (company.length < 2)
      newErrors.company_name = "Company name must be at least 2 characters.";
    else if (company.length > 100)
      newErrors.company_name = "Company name must be 100 characters or less.";

    if (!formData.job_type)
      newErrors.job_type = "Please select a job type.";
    if (!formData.workplace_type)
      newErrors.workplace_type = "Please select a workplace type.";
    if (!formData.current_status)
      newErrors.current_status = "Please select a status.";

    if (!formData.date) newErrors.date = "Application date is required.";
    else if (isNaN(Date.parse(formData.date)))
      newErrors.date = "Please enter a valid date.";
    else if (formData.date > todayLocalDate())
      newErrors.date = "Application date cannot be in the future.";

    const url = formData.url.trim();
    if (url) {
      try {
        const parsed = new URL(url);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:")
          throw new Error("bad protocol");
      } catch {
        newErrors.url = "Please enter a valid URL starting with http:// or https://.";
      }
    }

    setErrors(newErrors);
    return Object.values(newErrors).every((message) => message === "");
  };

  const initialFormData = {
    title: "",
    company_name: "",
    job_type: "",
    workplace_type: "",
    current_status: "applied",
    date: "",
    url: "",
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    const cleanData: CreateApplicationData = {
      title: formData.title.trim(),
      company_name: formData.company_name.trim(),
      job_type: formData.job_type as CreateApplicationData["job_type"],
      workplace_type: formData.workplace_type as CreateApplicationData["workplace_type"],
      current_status: formData.current_status as CreateApplicationData["current_status"],
      date: formData.date,
    };
    if (formData.url.trim()) {
      cleanData.url = formData.url.trim();
    }

    setIsLoading(true);
    try {
      const result = await createApplicationAction(cleanData);
      if (result.success) {
        setFormData(initialFormData);
        toast.success(`${result.message}` || 'Application created successfully');
        router.push("/dashboard/applications");
      } else {
        setServerError(result.message);
        toast.error(`${result.message}` || 'Application creation failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const setToday = () => {
    setFormData((prev) => ({ ...prev, date: todayLocalDate() }));
    setErrors((prev) => ({ ...prev, date: "" }));
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-4 text-sm shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 ${hasError ? "border-red-500" : "border-black/10"
    }`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-6">
        <Link
          href="/dashboard/applications"
          className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-indigo-600 dark:text-neutral-400 dark:hover:text-indigo-400"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to applications
        </Link>
        <h1 className="mt-3 text-2xl font-bold tracking-tight">
          Add new application
        </h1>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
          Track a new job you applied for. It only takes a moment.
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="max-w-full rounded-2xl border border-black/10 bg-white/60 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-8"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="title" className="mb-1.5 block text-sm font-medium">
              Job Title
            </label>
            <div className="relative">
              <FiBriefcase className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Frontend Developer"
                value={formData.title}
                onChange={handleChange}
                className={inputClass(!!errors.title)}
                aria-invalid={errors.title ? "true" : "false"}
                aria-describedby="title-error"
              />
            </div>
            {errors.title && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="title-error">
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="company_name"
              className="mb-1.5 block text-sm font-medium"
            >
              Company
            </label>
            <div className="relative">
              <FiHome className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                id="company_name"
                name="company_name"
                type="text"
                placeholder="e.g. Stripe"
                value={formData.company_name}
                onChange={handleChange}
                className={inputClass(!!errors.company_name)}
                aria-invalid={errors.company_name ? "true" : "false"}
                aria-describedby="company_name-error"
              />
            </div>
            {errors.company_name && (
              <p
                className="mt-1 text-xs text-red-600 dark:text-red-400"
                id="company_name-error"
              >
                {errors.company_name}
              </p>
            )}
          </div>

          <CustomSelect
            id="job_type"
            label="Job Type"
            placeholder="Select job type"
            options={jobTypeOptions}
            value={formData.job_type}
            onChange={(value) => handleSelect("job_type", value)}
            error={errors.job_type}
          />

          <CustomSelect
            id="workplace_type"
            label="Workplace Type"
            placeholder="Select workplace type"
            options={workplaceTypeOptions}
            value={formData.workplace_type}
            onChange={(value) => handleSelect("workplace_type", value)}
            error={errors.workplace_type}
          />

          <CustomSelect
            id="current_status"
            label="Current Status"
            placeholder="Select status"
            options={statusOptions}
            value={formData.current_status}
            onChange={(value) => handleSelect("current_status", value)}
            error={errors.current_status}
          />

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="date" className="block text-sm font-medium">
                Application Date
              </label>
              <button
                type="button"
                onClick={setToday}
                className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Today
              </button>
            </div>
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

          <div className="md:col-span-2">
            <label htmlFor="url" className="mb-1.5 block text-sm font-medium">
              Job Post URL
            </label>
            <div className="relative">
              <FiLink className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                id="url"
                name="url"
                type="url"
                placeholder="https://company.com/careers/job-123"
                value={formData.url}
                onChange={handleChange}
                className={inputClass(!!errors.url)}
                aria-invalid={errors.url ? "true" : "false"}
                aria-describedby="url-error url-help"
              />
            </div>
            {errors.url && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="url-error">
                {errors.url}
              </p>
            )}
            <p
              className="mt-1 text-xs text-neutral-500 dark:text-neutral-400"
              id="url-help"
            >
              Optional. Leave empty if the listing is no longer available.
            </p>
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
            href="/dashboard/applications"
            className="inline-flex items-center justify-center rounded-xl border border-black/10 px-5 py-2.5 text-sm font-medium hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiPlus className="h-4 w-4" />
            {isLoading ? "Saving..." : "Save application"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
