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

function SkeletonCircle({ className = "" }: { className?: string }) {
    return (
        <div
            className={`h-12 w-12 shrink-0 bg-black/10 dark:bg-white/10 rounded-full animate-pulse ${className}`}
        />
    );
}

export default function SettingsSkeleton() {
    return (
        <div className="space-y-6">
            <div>
                <div className="flex items-center gap-1.5 mb-3">
                    <SkeletonCircle />
                    <SkeletonLine className="w-48 h-5" />
                </div>
                <SkeletonLine className="w-72 h-4" />
            </div>

            <section className="rounded-xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                        <SkeletonCircle />
                        <div className="flex flex-col gap-1">
                            <SkeletonLine className="h-5 w-32" />
                            <SkeletonLine className="h-4 w-48" />
                        </div>
                    </div>
                    <SkeletonBox className="h-9 w-40 rounded-xl" />
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
                        <SkeletonLine className="h-3 w-1/3 font-semibold mb-2 block" />
                        <SkeletonLine className="h-4 w-40" />
                        <SkeletonLine className="mt-3 h-3 w-32" />
                    </div>
                    <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
                        <SkeletonLine className="h-3 w-1/3 font-semibold mb-2 block" />
                        <SkeletonLine className="h-4 w-48" />
                        <SkeletonLine className="mt-3 h-3 w-40" />
                    </div>
                </div>
                <div className="mt-6 rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#151a23]">
                    <SkeletonLine className="h-4 w-1/4 font-semibold mb-4 block" />
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <SkeletonLine className="h-9 w-full rounded-xl border border-black/10 dark:border-white/10" />
                            <SkeletonLine className="h-3 w-1/2" />
                        </div>
                        <div className="space-y-2">
                            <SkeletonLine className="h-9 w-full rounded-xl border border-black/10 dark:border-white/10" />
                            <SkeletonLine className="h-3 w-1/2" />
                        </div>
                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <SkeletonBox className="h-9 w-32 rounded-xl" />
                            <SkeletonBox className="h-9 w-40 rounded-xl bg-black/5 dark:bg-white/5" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="rounded-xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
                <SkeletonLine className="h-4 w-1/4 font-semibold mb-4 block" />
                <div className="space-y-4">
                    <div className="space-y-2">
                        <SkeletonLine className="h-9 w-full rounded-xl border border-black/10 dark:border-white/10" />
                        <SkeletonLine className="h-9 w-full rounded-xl border border-black/10 dark:border-white/10" />
                        <SkeletonLine className="h-9 w-full rounded-xl border border-black/10 dark:border-white/10" />
                    </div>
                    <SkeletonBox className="h-9 w-48 rounded-xl bg-black/5 dark:bg-white/5" />
                </div>
            </section>

            <section className="rounded-xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
                <SkeletonLine className="h-4 w-1/4 font-semibold mb-4 block" />
                <div className="space-y-3">
                    <div className="flex justify-between">
                        <SkeletonLine className="h-3 w-1/3" />
                        <SkeletonLine className="h-3 w-1/3" />
                    </div>
                    <div className="flex justify-between">
                        <SkeletonLine className="h-3 w-1/3" />
                        <SkeletonLine className="h-3 w-1/3" />
                    </div>
                    <div className="flex justify-between">
                        <SkeletonLine className="h-3 w-1/3" />
                        <SkeletonLine className="h-3 w-1/3" />
                    </div>
                </div>
            </section>

            <section className="rounded-xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
                <SkeletonLine className="h-4 w-1/4 font-semibold mb-4 block" />
                <SkeletonBox className="h-9 w-48 rounded-xl bg-black/5 dark:bg-white/5" />
            </section>

            <section className="rounded-xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
                <div className="space-y-4">
                    <SkeletonLine className="h-4 w-1/3 font-semibold" />
                    <SkeletonLine className="h-4 w-64" />
                    <SkeletonBox className="h-9 w-48 rounded-xl bg-black/5 dark:bg-white/5" />
                </div>
            </section>
        </div>
    );
}
