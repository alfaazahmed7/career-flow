"use client";

function SkeletonLine({ className = "" }: { className?: string }) {
    return (
        <div
            className={`h-4 bg-black/10 dark:bg-white/10 rounded animate-pulse ${className}`}
        />
    );
}

function SkeletonBox({ className = "" }: { className?: string }) {
    return (
        <div
            className={`bg-black/10 dark:bg-white/10 rounded animate-pulse ${className}`}
        />
    );
}

export default function ApplicationsSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <SkeletonLine className="w-48 h-6" />
                        <SkeletonBox className="w-12 h-5 rounded-full" />
                    </div>
                    <SkeletonLine className="mt-1 w-64" />
                </div>
                <SkeletonBox className="h-9 w-40 rounded-xl" />
            </div>

            <div className="rounded-2xl border border-black/10 bg-white/60 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
                <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <div className="relative w-full sm:max-w-sm">
                        <SkeletonBox className="h-9 w-full rounded-xl border border-black/10 dark:border-white/10" />
                    </div>
                    <div className="flex gap-3">
                        <SkeletonBox className="h-9 w-48 rounded-lg border border-black/10 dark:border-white/10" />
                        <SkeletonBox className="h-9 w-20 rounded-lg border border-black/10 dark:border-white/10" />
                    </div>
                </div>

                <div className="border-t border-black/10 dark:border-white/10" />

                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="bg-black/[0.03] dark:bg-white/[0.05]">
                                <th className="px-5 py-3"><SkeletonLine className="w-24 h-3" /></th>
                                <th className="px-5 py-3"><SkeletonLine className="w-24 h-3" /></th>
                                <th className="px-5 py-3"><SkeletonLine className="w-20 h-3" /></th>
                                <th className="px-5 py-3"><SkeletonLine className="w-28 h-3" /></th>
                                <th className="px-5 py-3"><SkeletonLine className="w-20 h-3" /></th>
                                <th className="px-5 py-3 text-center"><SkeletonLine className="w-16 h-3 mx-auto" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3, 4, 5].map((_, i) => (
                                <tr
                                    key={i}
                                    className="border-t border-black/10 dark:border-white/10 transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                                >
                                    <td className="px-5 py-4 align-middle">
                                        <SkeletonLine className="max-w-[260px] w-48 h-4" />
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <div className="flex items-center gap-2">
                                            <SkeletonBox className="h-8 w-8 rounded-lg" />
                                            <SkeletonLine className="w-32 h-4" />
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <SkeletonBox className="h-8 w-20 rounded-md border border-black/10 dark:border-white/10" />
                                    </td>
                                    <td className="px-5 py-4 align-middle whitespace-nowrap">
                                        <SkeletonLine className="w-24 h-4" />
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <SkeletonBox className="h-8 w-24 rounded-full border border-black/10 dark:border-white/10" />
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <div className="flex items-center justify-end gap-1">
                                            {[1, 2, 3].map((__, j) => (
                                                <SkeletonBox
                                                    key={j}
                                                    className="h-8 w-8 rounded-lg"
                                                />
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="md:hidden divide-y divide-black/10 dark:divide-white/10">
                    {[1, 2, 3, 4, 5].map((_, i) => (
                        <div key={i} className="p-4">
                            <div className="flex items-center justify-between gap-2">
                                <SkeletonLine className="w-32 h-4 font-semibold" />
                                <SkeletonBox className="h-6 w-20 rounded-full" />
                            </div>
                            <div className="mt-2 flex items-center gap-2">
                                <SkeletonBox className="h-8 w-8 rounded-lg" />
                                <SkeletonLine className="w-32 h-4 text-sm" />
                            </div>
                            <div className="mt-2 flex items-center justify-between gap-2">
                                <SkeletonBox className="h-6 w-20 rounded-md border border-black/10 dark:border-white/10" />
                                <SkeletonLine className="w-24 h-3 text-xs" />
                            </div>
                            <div className="mt-3 flex justify-end">
                                <div className="flex items-center justify-end gap-1">
                                    {[1, 2, 3].map((__, j) => (
                                        <SkeletonBox key={j} className="h-8 w-8 rounded-lg" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-t border-black/10 dark:border-white/10" />

                <div className="flex flex-col items-center gap-3 p-4 sm:flex-row sm:justify-between sm:p-5">
                    <SkeletonLine className="w-64 h-4 text-sm" />
                    <div className="flex items-center gap-1">
                        <SkeletonBox className="h-9 w-9 rounded-lg" />
                        {[1, 2, 3, 4, 5].map((_, i) => (
                            <SkeletonBox key={i} className="h-9 min-w-9 rounded-lg border border-black/10 dark:border-white/10" />
                        ))}
                        <SkeletonBox className="h-9 w-9 rounded-lg" />
                    </div>
                </div>
            </div>
        </div>
    );
}