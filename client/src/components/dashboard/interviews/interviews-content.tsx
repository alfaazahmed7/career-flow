
import Link from "next/link";
import { FiAlertCircle, FiBriefcase, FiPlus } from "react-icons/fi";
import { getMyInterviews } from "@/services/interview.server.service";
import { getApplicationById } from "@/services/application.server.service";
import { InterviewsTable } from "@/components/dashboard/interviews/interviews-table";
import { InterviewsToolbar } from "@/components/dashboard/interviews/interviews-toolbar";
import { Interview, InterviewListingItem, InterviewPageProps } from "@/types/interview.type";

async function prepareInterviews(interviews: Interview[]): Promise<InterviewListingItem[]> {
    const applications = await Promise.all(
        interviews.map(async (interview) => {
            try {
                return await getApplicationById(interview.application_id);
            } catch {
                return null;
            }
        })
    );

    return interviews.map((interview, index) => {
        const application = applications[index]?.application;
        return {
            ...interview,
            company_name: application?.company_name ?? "Unknown Company",
            job_title: application?.title ?? "Unknown Position",
        };
    });
}

export default async function InterviewsContent({ searchParams }: InterviewPageProps) {
    const params = await searchParams;
    const queryString = new URLSearchParams(params as Record<string, string>).toString();

    let interviews: InterviewListingItem[] = [];
    let errorMessage = "";

    try {
        const response = await getMyInterviews(queryString);

        if (response.success) {
            const interviewList = response.interviews ?? [];
            interviews = await prepareInterviews(interviewList);
        } else {
            errorMessage = response.message || "Could not load interviews.";
        }
    } catch (error) {
        errorMessage =
            error instanceof Error
                ? error.message
                : "Could not load interviews.";
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Interviews</h1>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Track and manage your upcoming and past interviews.
                    </p>
                </div>

                {interviews.length > 0 && (
                    <span className="rounded-full border border-black/10 px-2.5 py-0.5 text-xs dark:border-white/10">
                        {interviews.length}
                    </span>
                )}
            </div>

            <div className="rounded-2xl border border-black/10 bg-white/60 shadow-sm dark:border-white/10 dark:bg-[#151a23]">
                <InterviewsToolbar />

                {errorMessage ? (
                    <>
                        <div className="border-t border-black/10 dark:border-white/10" />

                        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
                                <FiAlertCircle className="h-6 w-6" />
                            </span>
                            <p className="text-base font-semibold">Could not load interviews</p>
                            <p className="max-w-sm text-sm text-neutral-600 dark:text-neutral-400">
                                {errorMessage}
                            </p>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                Try refreshing the page.
                            </p>
                        </div>
                    </>
                ) : interviews.length === 0 ? (
                    <>
                        <div className="border-t border-black/10 dark:border-white/10" />

                        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                                <FiBriefcase className="h-6 w-6" />
                            </span>
                            <p className="text-base font-semibold">No interviews yet</p>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                You haven&apos;t scheduled any interviews. Start by adding a job application.
                            </p>
                            <Link
                                href="/dashboard/applications"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500"
                            >
                                <FiPlus className="h-4 w-4" />
                                Schedule interview
                            </Link>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="border-t border-black/10 dark:border-white/10" />
                        <InterviewsTable interviews={interviews} />
                        <div className="border-t border-black/10 dark:border-white/10" />
                    </>
                )}
            </div>
        </div>
    );
}
