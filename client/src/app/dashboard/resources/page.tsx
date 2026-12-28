import { getMyDocuments } from "@/services/document.server.service";
import { getMyResources } from "@/services/resource.server.service";
import { ResourcesTable } from "@/components/dashboard/resources/resources-table";
import { DocumentsTable } from "@/components/dashboard/resources/documents-table";
import { Resource, GetMyResourcesResponse } from "@/types/resource.type";
import { DocumentResponse, GetMyDocumentsResponse } from "@/types/document.type";
import { deleteResourceAction } from "@/app/dashboard/resources/delete-resource/actions";
import { deleteDocumentAction } from "@/app/dashboard/resources/delete-document/actions";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Resources – CareerFlow",
  description:
    "Keep your career resources, professional links, resumes, and important documents organized in one place.",
};

export default async function Page() {
  let resources: Resource[] = [];
  let documents: DocumentResponse[] = [];
  let errorMessage = "";

  try {
    const [resourcesResponse, documentsResponse] = await Promise.all([
      getMyResources(),
      getMyDocuments(),
    ]) as [GetMyResourcesResponse, GetMyDocumentsResponse];

    if (resourcesResponse.success) {
      resources = resourcesResponse.resources;
    } else {
      errorMessage = resourcesResponse.message || "Could not load resources.";
    }

    if (documentsResponse.success) {
      documents = documentsResponse.documents;
    } else if (!errorMessage) {
      errorMessage = documentsResponse.message || "Could not load documents.";
    }
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "Could not load resources and documents.";
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight">Career Resources</h1>
            {(resources.length || documents.length) > 0 && (
              <span className="rounded-full border border-black/10 px-2.5 py-0.5 text-xs dark:border-white/10">
                {resources.length + documents.length}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            Manage your useful links and career-related documents in one place.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:gap-3 sm:items-end">
          <Link
            href="/dashboard/resources/add-resource"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 sm:w-auto"
          >
            <FiPlus className="h-4 w-4" />
            Add Resource
          </Link>
          <Link
            href="/dashboard/resources/add-document"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 sm:w-auto"
          >
            <FiPlus className="h-4 w-4" />
            Add Document
          </Link>
        </div>
      </div>

      {errorMessage ? (
        <div className="rounded-2xl border border-black/10 bg-white/60 shadow-sm dark:border-white/10 dark:bg-[#151a23] p-6">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {errorMessage}
          </p>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Try refreshing the page.
          </p>
        </div>
      ) : (
        <>
          <section
            className="rounded-2xl border border-black/10 bg-white/60 shadow-sm dark:border-white/10 dark:bg-[#151a23]"
          >
            <div className="border-b border-black/10 dark:border-white/10 p-5 sm:p-6">
              <h2 className="text-lg font-semibold">
                Saved Resources ({resources.length})
              </h2>
            </div>
            <div className="p-5 sm:p-6">
              <ResourcesTable resources={resources} onDelete={deleteResourceAction} />
            </div>
          </section>

          <section
            className="mt-6 rounded-2xl border border-black/10 bg-white/60 shadow-sm dark:border-white/10 dark:bg-[#151a23]"
          >
            <div className="border-b border-black/10 dark:border-white/10 p-5 sm:p-6">
              <h2 className="text-lg font-semibold">
                Saved Documents ({documents.length})
              </h2>
            </div>
            <div className="p-5 sm:p-6">
              <DocumentsTable documents={documents} onDelete={deleteDocumentAction} />
            </div>
          </section>
        </>
      )}
    </div>
  );
}
