
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type ApplicationsPaginationProps = {
  currentPage: number;
  pageSize: number;
  totalApplications: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export function ApplicationsPagination({
  currentPage,
  pageSize,
  totalApplications,
  totalPages,
  hasNextPage,
  hasPreviousPage
}: ApplicationsPaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  if (totalApplications <= 0) return null;

  // update page
  const updatePage = (page: number) => {
    const current = new URLSearchParams(searchParams.toString());

    current.set("page", page.toString());

    router.push(`/dashboard/applications?${current.toString()}`);
  };

  // results range
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalApplications);

  return (
    <div className="flex flex-col items-center gap-3 p-4 sm:flex-row sm:justify-between sm:p-5">

      {/* Results information */}
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Showing {start} to {end} of {totalApplications} results
      </p>

      {/* Pagination buttons */}
      <div className="flex items-center gap-1">

        {/* Previous */}
        <button
          type="button"
          disabled={!hasPreviousPage}
          onClick={() => updatePage(currentPage - 1)}
          className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-black/10 px-3 text-sm font-medium transition-colors hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:hover:bg-white/10 cursor-pointer"
        >
          <FiChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {/* Page numbers */}
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <button
            key={page}
            type="button"
            aria-current={currentPage === page ? "page" : undefined}
            onClick={() => updatePage(page)}
            className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors ${currentPage === page
              ? "border-indigo-600/30 bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400 cursor-pointer"
              : "border-black/10 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10 cursor-pointer"
              }`}
          >
            {page}
          </button>
        ))}

        {/* Next */}
        <button
          type="button"
          disabled={!hasNextPage}
          onClick={() => updatePage(currentPage + 1)}
          className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-black/10 px-3 text-sm font-medium transition-colors hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:hover:bg-white/10 cursor-pointer"
        >
          <span className="hidden sm:inline">Next</span>
          <FiChevronRight className="h-4 w-4" />
        </button>

      </div>
    </div>
  );
}
