import Link from "next/link";
import { FiAlertCircle, FiArrowLeft } from "react-icons/fi";
import { EditInterview } from "@/components/dashboard/interviews/edit/edit-interview";
import { getInterviewById } from "@/services/interview.server.service";
import { getApplicationById } from "@/services/application.server.service";
import { Interview } from "@/types/interview.type";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Edit Interview – CareerFlow",
  description:
    "Update your interview details, including the date, time, duration, interview type, status, meeting link, and location.",
};

type Props = {
    params: Promise<{
        interviewId: string;
    }>;
};

function PageError({ title, message }: { title: string; message: string }) {
    return (
        <div className="mx-auto max-w-lg">
            <Link
                href="/dashboard/interviews"
                className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-indigo-600 dark:text-neutral-400 dark:hover:text-indigo-400"
            >
                <FiArrowLeft className="h-4 w-4" />
                Back to interviews
            </Link>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white/60 p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#151a23]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:bg-red-400/10 dark:text-red-400">
                    <FiAlertCircle className="h-6 w-6" />
                </span>
                <h1 className="text-lg font-semibold">{title}</h1>
                <p className="max-w-sm text-sm text-neutral-600 dark:text-neutral-400">
                    {message}
                </p>
                <Link
                    href="/dashboard/interviews"
                    className="mt-2 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500"
                >
                    Back to interviews
                </Link>
            </div>
        </div>
    );
}

export default async function EditInterviewPage({ params }: Props) {
    const { interviewId } = await params;

    let interview: Interview | null = null;
    let companyName = "";
    let jobTitle = "";
    let loadError = "";

    try {
        const response = await getInterviewById(interviewId);

        if (response.success) {
            interview = (response.interview ?? [])

            if (!interview) {
                loadError = "Interview not found.";
            } else {
                try {
                    const applicationResponse = await getApplicationById(interview.application_id);
                    if (applicationResponse.success) {
                        const application = applicationResponse.application;
                        companyName = application.company_name;
                        jobTitle = application.title;
                    } else {
                        companyName = "Unknown Company";
                        jobTitle = "Unknown Position";
                    }
                } catch {
                    companyName = "Unknown Company";
                    jobTitle = "Unknown Position";
                }
            }
        } else {
            loadError = response.message || "Could not load interview.";
        }
    } catch (error) {
        loadError =
            error instanceof Error
                ? error.message
                : "Could not load interview.";
    }

    if (loadError || !interview) {
        return (
            <PageError
                title="Interview not found"
                message={loadError || "This interview could not be loaded. It may no longer exist or you may not have access to it."}
            />
        );
    }

    return (
        <div className="space-y-6">
            <EditInterview
                interviewId={interviewId}
                interview={interview}
                companyName={companyName}
                jobTitle={jobTitle}
            />
        </div>
    );
}
