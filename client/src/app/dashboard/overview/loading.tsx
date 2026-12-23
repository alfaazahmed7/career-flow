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

export default function OverviewSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-1.5 mb-3">
          <SkeletonBox className="h-4 w-4 rounded-full" />
          <SkeletonLine className="w-40 h-4" />
        </div>
        <SkeletonLine className="w-72 h-4" />
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {[1, 2, 3, 4, 5, 6].map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]"
          >
            <SkeletonLine className="text-xs h-3 w-1/3" />
            <SkeletonLine className="mt-1 h-8 w-3/4" />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
        <div className="mb-3">
          <SkeletonLine className="h-4 w-1/3 font-semibold" />
        </div>
        {[1, 2, 3, 4, 5, 6].map((_, i) => (
          <div key={i} className="mb-2">
            <div className="flex justify-between text-sm">
              <SkeletonLine className="h-3 w-1/3" />
              <SkeletonLine className="h-3 w-12" />
            </div>
            <div className="h-2 rounded bg-neutral-200 dark:bg-neutral-700">
              <SkeletonBox className="h-2 rounded w-3/4" />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
        <div className="mb-3">
          <SkeletonLine className="h-4 w-1/3 font-semibold" />
        </div>
        <ul className="space-y-2">
          {[1, 2, 3, 4, 5].map((_, i) => (
            <li key={i} className="flex justify-between text-sm">
              <SkeletonLine className="h-3 w-1/2" />
              <SkeletonLine className="h-3 w-1/4" />
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
        <div className="mb-3">
          <SkeletonLine className="h-4 w-1/3 font-semibold" />
        </div>
        <ul className="space-y-2 text-sm">
          {[1, 2, 3, 4, 5].map((_, i) => (
            <li key={i} className="flex items-center gap-2">
              <SkeletonLine className="h-3 w-3/4" />
              <SkeletonBox className="h-3 w-12 rounded bg-neutral-200 dark:bg-neutral-700" />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-3">
        <SkeletonBox className="h-9 w-32 rounded-lg animate-pulse" />
        <SkeletonBox className="h-9 w-32 rounded-lg animate-pulse" />
        <SkeletonBox className="h-9 w-32 rounded-lg animate-pulse" />
      </div>
    </div>
  );
}
