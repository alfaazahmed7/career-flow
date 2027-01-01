"use client";

import { DeleteConfirmationModal } from "@/components/dashboard/resources/delete-confirmation-modal";
import { Resource } from "@/types/resource.type";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiCheck, FiCopy, FiLink, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

const iconButtonClass = (active: boolean) =>
  `inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer ${active ? "bg-indigo-600 text-white" : ""
  }`;

export function ResourcesTable({
  resources,
  onDelete,
}: {
  resources: Resource[];
  onDelete: (resourceId: string) => Promise<{
    success: boolean;
    message: string;
  }>;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [resourceToDelete, setResourceToDelete] = useState<Resource | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleCopy = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      toast.success("URL copied to clipboard.");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("Failed to copy URL.");
    }
  };

  const handleDelete = (id: string) => {
    const resource = resources.find((r) => r.id === id);
    setResourceToDelete(resource ?? null);
  };

  const handleConfirmDelete = async () => {
    if (!resourceToDelete) return;

    setIsDeleting(true);
    try {
      const result = await onDelete(resourceToDelete.id);
      if (result.success) {
        toast.success(result.message || "Resource deleted successfully.");
        setResourceToDelete(null);
        router.refresh();
      } else {
        toast.error(result.message || "Failed to delete resource. Please try again.");
        setResourceToDelete(null);
      }
    } catch {
      toast.error("Failed to delete resource. Please try again.");
      setResourceToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  if (resources.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
          <FiLink className="h-6 w-6" />
        </span>
        <p className="text-base font-semibold">No resources yet</p>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Save useful career-related links for quick access.
        </p>
        <Link
          href="/dashboard/resources/add-resource"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <FiCopy className="h-4 w-4" />
          Add resource
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-black/[0.03] dark:bg-white/[0.05]">
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Resource Name
              </th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                URL
              </th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Added
              </th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {resources.map((resource) => (
              <tr
                key={resource.id}
                className="border-t border-black/10 dark:border-white/10 transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
              >
                <td className="px-5 py-4 align-middle">
                  <span className="block max-w-3xs truncate font-medium text-neutral-900 dark:text-neutral-100"
                  >{resource.name}</span>
                </td>
                <td className="px-5 py-4 align-middle">
                  <div className="flex items-center gap-2">
                    <span
                      className="truncate max-w-md text-neutral-700 dark:text-neutral-300"
                      title={resource.url}
                    >
                      {resource.url}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(resource.url, resource.id)}
                      title="Copy URL"
                      aria-label="Copy URL"
                      className={iconButtonClass(copiedId === resource.id)}
                    >
                      {copiedId === resource.id ? (
                        <FiCheck className="h-4 w-4" />
                      ) : (
                        <FiCopy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </td>
                <td className="px-5 py-4 align-middle whitespace-nowrap text-neutral-600 dark:text-neutral-400">
                  {formatDate(resource.created_at)}
                </td>
                <td className="px-5 py-4 align-middle">
                  <button
                    type="button"
                    onClick={() => handleDelete(resource.id)}
                    title="Delete"
                    aria-label="Delete"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-red-500/10 hover:text-red-600 dark:text-neutral-400 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                  >
                    <FiTrash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {resourceToDelete && (
        <DeleteConfirmationModal
          title="Delete resource"
          itemName={resourceToDelete.name}
          isLoading={isDeleting}
          onConfirm={handleConfirmDelete}
          onClose={() => setResourceToDelete(null)}
        />
      )}
    </>
  );
}
