'use client'

import { DeleteConfirmationModal } from "@/components/dashboard/resources/delete-confirmation-modal";
import { DocumentResponse } from "@/types/document.type";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiEye, FiFileText, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getDocumentTypeLabel(type: string) {
  const labels: Record<string, string> = {
    resume: "Resume",
    cover_letter: "Cover Letter",
    certificate: "Certificate",
    portfolio: "Portfolio",
    other: "Other",
  };
  return labels[type] ?? type;
}

const typeBadgeClass = (type: string) => {
  const base =
    "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium dark:border-white/10";
  const variants: Record<string, string> = {
    resume: "border-indigo-100 text-indigo-700 bg-indigo-50 dark:border-indigo-900/30 dark:text-indigo-400 dark:bg-indigo-900/20",
    cover_letter:
      "border-blue-100 text-blue-700 bg-blue-50 dark:border-blue-900/30 dark:text-blue-400 dark:bg-blue-900/20",
    certificate:
      "border-emerald-100 text-emerald-700 bg-emerald-50 dark:border-emerald-900/30 dark:text-emerald-400 dark:bg-emerald-900/20",
    portfolio:
      "border-amber-100 text-amber-700 bg-amber-50 dark:border-amber-900/30 dark:text-amber-400 dark:bg-amber-900/20",
    other: "border-neutral-100 text-neutral-700 bg-neutral-50 dark:border-neutral-800/30 dark:text-neutral-300 dark:bg-neutral-900/20",
  };
  return `${base} ${variants[type] ?? variants.other}`;
};

export function DocumentsTable({
  documents,
  onDelete,
}: {
  documents: DocumentResponse[];
  onDelete: (documentId: string) => Promise<{
    success: boolean;
    message: string;
  }>;
}) {
  const [documentToDelete, setDocumentToDelete] = useState<DocumentResponse | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = (id: string) => {
    const document = documents.find((d) => d.id === id);
    setDocumentToDelete(document ?? null);
  };

  const handleConfirmDelete = async () => {
    if (!documentToDelete) return;

    setIsDeleting(true);
    try {
      const result = await onDelete(documentToDelete.id);
      if (result.success) {
        toast.success(result.message || "Document deleted successfully.");
        setDocumentToDelete(null);
        router.refresh();
      } else {
        toast.error(result.message || "Failed to delete document. Please try again.");
      }
    } catch {
      toast.error("Failed to delete document. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };
  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
          <FiFileText className="h-6 w-6" />
        </span>
        <p className="text-base font-semibold">No documents yet</p>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Upload resumes, cover letters, certificates, or portfolios.
        </p>
        <Link
          href="/dashboard/resources/add-document"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <FiEye className="h-4 w-4" />
          Add document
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
                File Name
              </th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Name
              </th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Type
              </th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Action
              </th>
              <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Added
              </th>
            </tr>
          </thead>
          <tbody>
            {documents.map((document) => (
              <tr
                key={document.id}
                className="border-t border-black/10 dark:border-white/10 transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
              >
                <td className="px-5 py-4 align-middle">
                  <span className="block max-w-xs truncate font-medium text-neutral-900 dark:text-neutral-100"
                  >{document.original_file_name}</span>
                </td>
                <td className="px-5 py-4 align-middle">
                  <span className="block max-w-xs truncate text-neutral-700 dark:text-neutral-300"
                  >{document.name}</span>
                </td>
                <td className="px-5 py-4 align-middle">
                  <span className={typeBadgeClass(document.type)}>
                    {getDocumentTypeLabel(document.type)}
                  </span>
                </td>
                <td className="px-5 py-4 align-middle">
                  <div className="flex items-center gap-2">
                    <a
                      href={document.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-transparent px-3 py-1.5 text-sm font-medium text-neutral-600 hover:bg-black/5 hover:text-neutral-900 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                    >
                      <FiEye className="h-3.5 w-3.5" />
                      View
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDelete(document.id)}
                      title="Delete"
                      aria-label="Delete"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-red-500/10 hover:text-red-600 dark:text-neutral-400 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
                <td className="px-5 py-4 align-middle whitespace-nowrap text-neutral-600 dark:text-neutral-400">
                  {formatDate(document.created_at)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {documentToDelete && (
        <DeleteConfirmationModal
          title="Delete document"
          itemName={documentToDelete.original_file_name}
          isLoading={isDeleting}
          onConfirm={handleConfirmDelete}
          onClose={() => setDocumentToDelete(null)}
        />
      )}
    </>
  );
}
