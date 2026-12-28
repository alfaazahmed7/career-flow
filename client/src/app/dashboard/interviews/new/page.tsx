import Link from "next/link";
import { FiAlertCircle, FiArrowLeft } from "react-icons/fi";
import { CreateInterview } from "@/components/dashboard/interviews/new/create-interview";
import { getApplicationById } from "@/services/application.server.service";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schedule Interview – CareerFlow",
  description:
    "Schedule a new interview for a job application, including the interview type, date, time, duration, meeting link, and location.",
};

type NewInterviewPageProps = {
    searchParams: Promise<{
        applicationId?: string;
    }>;
};

function PageError({ title, message }: { title: string; message: string }) {
    return (
        <div className="mx-auto max-w-lg">
            <Link
                href="/dashboard/applications"
                className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-indigo-600 dark:text-neutral-400 dark:hover:text-indigo-400"
            >
                <FiArrowLeft className="h-4 w-4" />
                Back to applications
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
                    href="/dashboard/applications"
                    className="mt-2 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500"
                >
                    Back to applications
                </Link>
            </div>
        </div>
    );
}

export default async function NewInterviewPage({ searchParams }: NewInterviewPageProps) {
    const { applicationId } = await searchParams;

    if (!applicationId) {
        return (
            <PageError
                title="No application selected"
                message="Open an application and choose Schedule Interview to create a new interview."
            />
        );
    }

    let application;
    try {
        const response = await getApplicationById(applicationId);
        application = response.application;
    } catch {
        return (
            <PageError
                title="Application not found"
                message="This application could not be loaded. It may no longer exist or you may not have access to it."
            />
        );
    }

    return (
        <CreateInterview
            application={{
                id: application.id,
                title: application.title,
                company_name: application.company_name,
            }}
        />
    );
}