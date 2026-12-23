"use client";

function SkeletonLine({ className = "" }: { className?: string }) {
    return (
        <div className={`h-4 rounded animate-pulse bg-black/10 dark:bg-white/10 ${className}`} />
    );
}

function SkeletonBox({ className = "" }: { className?: string }) {
    return (
        <div className={`rounded animate-pulse bg-black/10 dark:bg-white/10 ${className}`} />
    );
}

function SkeletonCard({
    className = "",
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <div
            className={`rounded-2xl border border-black/10 bg-white/70 shadow-sm dark:border-white/10 dark:bg-[#151a23] ${className}`}
        >
            {children}
        </div>
    );
}

function SkeletonProgressBar({ className = "" }: { className?: string }) {
    return (
        <div
            className={`h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700 ${className}`}
        >
            <SkeletonBox className="h-full w-full rounded-full bg-neutral-300 dark:bg-neutral-600" />
        </div>
    );
}

export default function AnalyticsLoading() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="min-w-0">
                    <SkeletonLine className="h-7 w-64" />
                    <SkeletonLine className="mt-2 h-4 w-full max-w-2xl" />
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-3">
                    <SkeletonBox className="h-10 w-28 rounded-lg" />
                    <SkeletonBox className="h-10 w-28 rounded-lg" />
                    <SkeletonBox className="h-10 w-28 rounded-lg" />
                </div>
            </div>

            <div className="flex flex-wrap gap-1 rounded-xl border border-black/10 bg-black/[0.02] p-1 dark:border-white/10 dark:bg-white/[0.03]">
                {[1, 2, 3].map((i) => (
                    <SkeletonBox
                        key={i}
                        className="h-9 flex-1 rounded-lg"
                    />
                ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <SkeletonCard key={i} className="flex items-start gap-4 p-5">
                        <SkeletonBox className="h-11 w-11 shrink-0 rounded-xl" />
                        <div className="min-w-0 flex-1">
                            <SkeletonLine className="h-3 w-1/2" />
                            <SkeletonLine className="mt-2 h-7 w-1/3" />
                            <SkeletonLine className="mt-1 h-3 w-full" />
                        </div>
                    </SkeletonCard>
                ))}
            </div>

            <SkeletonCard className="p-5">
                <div className="mb-4">
                    <SkeletonLine className="h-5 w-48" />
                    <SkeletonLine className="mt-1 h-4 w-full" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className="rounded-xl border border-black/10 p-4 dark:border-white/10"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0 flex-1">
                                    <SkeletonLine className="h-4 w-3/5" />
                                    <SkeletonLine className="mt-1 h-3 w-full" />
                                </div>
                                <SkeletonLine className="h-6 w-16 shrink-0" />
                            </div>

                            <div className="mt-3">
                                <SkeletonProgressBar />
                            </div>

                            <SkeletonLine className="mt-2 h-3 w-3/4" />
                        </div>
                    ))}
                </div>
            </SkeletonCard>

            <SkeletonCard className="p-5">
                <div className="mb-4">
                    <SkeletonLine className="h-5 w-48" />
                    <SkeletonLine className="mt-1 h-4 w-full" />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                    {[1, 2].map((i) => (
                        <div key={i}>
                            <SkeletonLine className="h-3 w-32" />
                            <div className="mt-2 divide-y divide-black/10 dark:divide-white/10">
                                {[1, 2, 3, 4, 5].map((j) => (
                                    <div
                                        key={j}
                                        className="flex items-center justify-between gap-4 py-2"
                                    >
                                        <SkeletonLine className="h-3 w-1/2" />
                                        <SkeletonLine className="h-3 w-12" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </SkeletonCard>
        </div>
    );
}