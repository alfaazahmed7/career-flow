
import { ApplicationsPagination } from "@/components/dashboard/applications/applications-pagination";
import { ApplicationsTable } from "@/components/dashboard/applications/applications-table";
import { ApplicationsToolbar } from "@/components/dashboard/applications/applications-toolbar";
import { deleteApplicationAction } from "@/app/dashboard/applications/actions";
import { getMyApplications } from "@/services/application/application.server.service";
import { Application, ApplicationPageProps } from "@/types/application.type";
import Link from "next/link";
import { FiAlertCircle, FiPlus } from "react-icons/fi";

export default async function ApplicationsContent({ searchParams }: ApplicationPageProps) {
    const params = await searchParams;
    const queryString = new URLSearchParams(params as Record<string, string>).toString();
    console.log(params, queryString, 'ddd');

    let applications: Application[] = [];

    let pagination = {
        currentPage: 1,
        pageSize: 10,
        totalApplications: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
    };

    let errorMessage = "";

    try {
        const response = await getMyApplications(queryString);
        console.log(response, 'response');

        if (response.success) {
            applications = response.userApplications ?? [];
            pagination = response.pagination ?? pagination;
        } else {
            errorMessage = response.message || "Could not load applications.";
        }
    }
    catch (error) {
        errorMessage =
            error instanceof Error
                ? error.message
                : "Could not load applications.";
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold tracking-tight">
                            Applications
                        </h1>

                        {applications.length > 0 && (
                            <span className="rounded-full border border-black/10 px-2.5 py-0.5 text-xs dark:border-white/10">
                                {applications.length}
                            </span>
                        )}
                    </div>

                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Manage and track all the jobs you applied for.
                    </p>
                </div>

                <Link
                    href="/dashboard/applications/new"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 sm:w-auto"
                >
                    <FiPlus className="h-4 w-4" />
                    Add application
                </Link>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white/60 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
                <ApplicationsToolbar />

                {errorMessage ? (
                    <>
                        <div className="border-t border-black/10 dark:border-white/10" />

                        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
                                <FiAlertCircle className="h-6 w-6" />
                            </span>
                            <p className="text-base font-semibold">
                                Could not load applications
                            </p>
                            <p className="max-w-sm text-sm text-neutral-600 dark:text-neutral-400">
                                {errorMessage}
                            </p>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                Try refreshing the page.
                            </p>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="border-t border-black/10 dark:border-white/10" />
                        <ApplicationsTable applications={applications} onDelete={deleteApplicationAction} />

                        <div className="border-t border-black/10 dark:border-white/10" />
                        <ApplicationsPagination
                            currentPage={pagination.currentPage}
                            pageSize={pagination.pageSize}
                            totalApplications={pagination.totalApplications}
                            totalPages={pagination.totalPages}
                            hasNextPage={pagination.hasNextPage}
                            hasPreviousPage={pagination.hasPreviousPage}
                        />
                    </>
                )}
            </div>
        </div>
    );
}
