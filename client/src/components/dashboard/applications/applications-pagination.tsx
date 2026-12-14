import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export function ApplicationsPagination({ total }: { total: number }) {
  if (total <= 0) return null;

  return (
    <div className="flex flex-col items-center gap-3 p-4 sm:flex-row sm:justify-between sm:p-5">
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Showing 1 to {total} of {total} results
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled
          className="inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-lg border border-black/10 px-3 text-sm font-medium opacity-50 cursor-not-allowed dark:border-white/10"
        >
          <FiChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>
        <button
          type="button"
          className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-indigo-600/30 bg-indigo-600/10 px-3 text-sm font-medium text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400"
        >
          1
        </button>
        <button
          type="button"
          className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-black/10 px-3 text-sm font-medium hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
        >
          2
        </button>
        <button
          type="button"
          className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-black/10 px-3 text-sm font-medium hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
        >
          3
        </button>
        <button
          type="button"
          disabled
          className="inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-lg border border-black/10 px-3 text-sm font-medium opacity-50 cursor-not-allowed dark:border-white/10"
        >
          <span className="hidden sm:inline">Next</span>
          <FiChevronRight className="h-4 w-4" />
        </button>
        {/* TODO: implement pagination later */}
      </div>
    </div>
  );
}
