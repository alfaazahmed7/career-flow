
import { Suspense } from "react";
import { ApplicationPageProps } from "@/types/application.type";
import ApplicationsSkeleton from "@/components/dashboard/skeletons/applications.skeleton";
import ApplicationsContent from "@/components/dashboard/applications/applications-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Applications – CareerFlow",
  description:
    "Organize and track your job applications, monitor application statuses, and manage your job search progress.",
};

export default function ApplicationPage({ searchParams }: ApplicationPageProps) {
  return (
    <Suspense fallback={<ApplicationsSkeleton />}>
      <ApplicationsContent searchParams={searchParams} />
    </Suspense>
  );
}
