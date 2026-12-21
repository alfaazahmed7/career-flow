"use client";

function SkeletonLine({ className = "" }: { className?: string }) {
  return (
    <div className={`h-4 bg-black/10 dark:bg-white/10 rounded animate-pulse ${className}`} />
  );
}

function SkeletonBox({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-black/10 dark:bg-white/10 rounded animate-pulse ${className}`} />
  );
}

function SkeletonTableRow({ cols }: { cols: number }) {
  return (
    <tr className="border-t border-black/10 dark:border-white/10">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-5 py-4 align-middle">
          <SkeletonBox className="h-4 w-24" />
        </td>
      ))}
    </tr>
  );
}

export default function ResourcesSkeleton() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <SkeletonLine className="w-32 h-6" />
            <SkeletonBox className="h-2.5 w-12 rounded-full" />
          </div>
          <SkeletonLine className="mt-1 w-72 h-4" />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:gap-3 sm:items-end">
          <SkeletonBox className="h-11 w-full rounded-xl sm:w-auto" />
          <SkeletonBox className="h-11 w-full rounded-xl sm:w-auto" />
        </div>
      </div>

      <section className="rounded-2xl border border-black/10 bg-white/60 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
        <div className="border-b border-black/10 dark:border-white/10 p-5 sm:p-6">
          <SkeletonLine className="w-40 h-5" />
        </div>
        <div className="p-5 sm:p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-black/[0.03] dark:bg-white/[0.05]">
                <tr>
                  <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Resource Name
                  </th>
                  <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    URL
                  </th>
                  <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Added
                  </th>
                </tr>
              </thead>
              <tbody>
                <SkeletonTableRow cols={3} />
                <SkeletonTableRow cols={3} />
                <SkeletonTableRow cols={3} />
                <SkeletonTableRow cols={3} />
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-black/10 bg-white/60 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
        <div className="border-b border-black/10 dark:border-white/10 p-5 sm:p-6">
          <SkeletonLine className="w-40 h-5" />
        </div>
        <div className="p-5 sm:p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-black/[0.03] dark:bg-white/[0.05]">
                <tr>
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
                <SkeletonTableRow cols={5} />
                <SkeletonTableRow cols={5} />
                <SkeletonTableRow cols={5} />
                <SkeletonTableRow cols={5} />
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
