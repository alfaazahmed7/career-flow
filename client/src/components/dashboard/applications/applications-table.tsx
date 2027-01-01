"use client";

import { toast } from "react-toastify";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { Application } from "@/types/application.type";
import { jobTypeOptions, statusOptions } from "@/components/dashboard/applications/new/application-options";
import { ApplicationDetailsModal } from "@/components/dashboard/applications/application-details-modal";
import { ApplicationDeleteModal } from "@/components/dashboard/applications/application-delete-modal";
import { FiBriefcase, FiEye, FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getJobTypeLabel(value: string) {
  return jobTypeOptions.find((option) => option.value === value)?.label ?? value;
}

function getStatus(value: string) {
  return statusOptions.find((option) => option.value === value);
}

function StatusBadge({ value }: { value: string }) {
  const status = getStatus(value);
  if (!status) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-500/10 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-neutral-600 dark:text-neutral-400">
        {value}
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${status.badgeClass}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`} />
      {status.label}
    </span>
  );
}

function ActionButtons({ onView, applicationId, onDelete }: { onView: () => void, applicationId: string, onDelete: (id: string) => void }) {
  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={onView}
        title="View details"
        aria-label="View details"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
      >
        <FiEye className="h-4 w-4" />
      </button>
      <Link href={`/dashboard/applications/${[applicationId]}/edit`} >
        <button
          type="button"
          title="Edit"
          aria-label="Edit"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
        >
          <FiEdit2 className="h-4 w-4" />
        </button>
      </Link>
      <button
        type="button"
        onClick={() => onDelete(applicationId)}
        title="Delete"
        aria-label="Delete"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-red-500/10 hover:text-red-600 dark:text-neutral-400 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
      >
        <FiTrash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ApplicationsTable({ applications, onDelete }: { applications: Application[], onDelete: (applicationId: string) => Promise<{ success: boolean; message: string }> }) {
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [applicationToDelete, setApplicationToDelete] = useState<Application | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (applicationId: string) => {
    const application = applications.find((app) => app.id === applicationId);
    setApplicationToDelete(application ?? null);
  };

  const handleConfirmDelete = async () => {
    if (!applicationToDelete) return;

    setIsDeleting(true);
    try {
      const result = await onDelete(applicationToDelete.id);
      if (result.success) {
        toast.success(result.message || "Application deleted successfully.");
        setApplicationToDelete(null);
      } else {
        toast.error(result.message || "Failed to delete application. Please try again.");
        setApplicationToDelete(null);
      }
    } catch {
      toast.error("Failed to delete application. Please try again.");
      setApplicationToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  if (applications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
          <FiBriefcase className="h-6 w-6" />
        </span>
        <p className="text-base font-semibold">No applications yet</p>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Start tracking your job search by adding your first application.
        </p>
        <Link
          href="/dashboard/applications/new"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <FiPlus className="h-4 w-4" />
          Add application
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-black/[0.03] dark:bg-white/[0.05]">
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Job Title</th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Company</th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Job Type</th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Application Date</th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Status</th>
              <th className="px-5 py-3 align-middle text-center text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application.id} className="border-t border-black/10 dark:border-white/10 transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]">
                <td className="px-5 py-4 align-middle">
                  <span className="block max-w-[260px] truncate font-medium">{application.title}</span>
                </td>
                <td className="px-5 py-4 align-middle">
                  <div className="flex items-center gap-2 max-w-[300px]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600/10 text-xs font-semibold text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                      {application.company_name.charAt(0).toUpperCase()}
                    </span>
                    <span className="truncate text-neutral-700 dark:text-neutral-300">{application.company_name}</span>
                  </div>
                </td>
                <td className="px-5 py-4 align-middle">
                  <span className="inline-flex items-center rounded-md border border-black/10 px-2 py-0.5 text-xs font-medium dark:border-white/10">
                    {getJobTypeLabel(application.job_type)}
                  </span>
                </td>
                <td className="px-5 py-4 align-middle whitespace-nowrap text-neutral-600 dark:text-neutral-400">
                  {formatDate(application.date)}
                </td>
                <td className="px-5 py-4 align-middle">
                  <StatusBadge value={application.current_status} />
                </td>
                <td className="px-5 py-4 align-middle">
                  <ActionButtons
                    onView={() => setSelectedApplication(application)}
                    applicationId={application.id}
                    onDelete={handleDelete}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden divide-y divide-black/10 dark:divide-white/10">
        {applications.map((application) => (
          <div key={application.id} className="p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-semibold">{application.title}</span>
              <StatusBadge value={application.current_status} />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600/10 text-xs font-semibold text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                {application.company_name.charAt(0).toUpperCase()}
              </span>
              <span className="truncate text-sm text-neutral-700 dark:text-neutral-300">{application.company_name}</span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-md border border-black/10 px-2 py-0.5 text-xs font-medium dark:border-white/10">
                {getJobTypeLabel(application.job_type)}
              </span>
              <span className="text-xs text-neutral-600 dark:text-neutral-400">{formatDate(application.date)}</span>
            </div>
            <div className="mt-3 flex justify-end">
              <ActionButtons
                onView={() => setSelectedApplication(application)}
                applicationId={application.id}
                onDelete={handleDelete}
              />
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedApplication && (
          <ApplicationDetailsModal
            application={selectedApplication}
            onClose={() => setSelectedApplication(null)}
          />
        )}
      </AnimatePresence>

      {applicationToDelete && (
        <ApplicationDeleteModal
          application={applicationToDelete}
          isLoading={isDeleting}
          onConfirm={handleConfirmDelete}
          onClose={() => setApplicationToDelete(null)}
        />
      )}
    </>
  );
}
