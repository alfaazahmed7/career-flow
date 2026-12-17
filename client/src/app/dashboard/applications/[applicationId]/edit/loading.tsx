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

export default function EditApplicationSkeleton() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <div className="flex items-center gap-1.5">
          <SkeletonBox className="h-4 w-4 rounded-full" />
          <SkeletonLine className="w-40 h-4" />
        </div>
        <SkeletonLine className="mt-3 w-48 h-6" />
        <SkeletonLine className="mt-1 w-72 h-4" />
        <SkeletonBox className="mt-3 h-8 w-full rounded-lg border border-black/10 dark:border-white/10" />
      </div>

      <form className="max-w-full rounded-2xl border border-black/10 bg-white/60 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <SkeletonLine className="mb-1.5 h-3 w-24" />
            <div className="relative">
              <SkeletonBox className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full" />
              <SkeletonBox className="w-full rounded-xl border border-black/10 bg-transparent py-2.5 pl-10 pr-4 h-9 dark:border-white/10" />
            </div>
          </div>
          <div>
            <SkeletonLine className="mb-1.5 h-3 w-24" />
            <div className="relative">
              <SkeletonBox className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full" />
              <SkeletonBox className="w-full rounded-xl border border-black/10 bg-transparent py-2.5 pl-10 pr-4 h-9 dark:border-white/10" />
            </div>
          </div>
          <div>
            <SkeletonLine className="mb-1.5 h-3 w-24" />
            <SkeletonBox className="h-9 rounded-lg border border-black/10 dark:border-white/10" />
          </div>
          <div>
            <SkeletonLine className="mb-1.5 h-3 w-24" />
            <SkeletonBox className="h-9 rounded-lg border border-black/10 dark:border-white/10" />
          </div>
          <div>
            <SkeletonLine className="mb-1.5 h-3 w-24" />
            <SkeletonBox className="h-9 rounded-lg border border-black/10 dark:border-white/10" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <SkeletonLine className="h-3 w-24" />
              <SkeletonBox className="h-4 w-12 rounded-full" />
            </div>
            <div className="relative">
              <SkeletonBox className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full" />
              <SkeletonBox className="w-full rounded-xl border border-black/10 bg-transparent py-2.5 pl-10 pr-4 h-9 dark:border-white/10" />
            </div>
          </div>
          <div className="md:col-span-2">
            <SkeletonLine className="mb-1.5 h-3 w-24" />
            <div className="relative">
              <SkeletonBox className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full" />
              <SkeletonBox className="w-full rounded-xl border border-black/10 bg-transparent py-2.5 pl-10 pr-4 h-9 dark:border-white/10" />
            </div>
            <SkeletonLine className="mt-1 h-3 w-48 text-xs" />
          </div>
        </div>

        <SkeletonBox className="mt-5 h-12 w-full rounded-lg border border-black/10 dark:border-white/10" />

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <SkeletonBox className="h-9 w-20 rounded-lg border border-black/10 dark:border-white/10" />
          <SkeletonBox className="h-9 w-32 rounded-xl bg-indigo-600/20 animate-pulse" />
        </div>
      </form>
    </div>
  );
}
