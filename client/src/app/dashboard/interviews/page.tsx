
import { Suspense } from "react";
import { InterviewPageProps } from "@/types/interview.type";
import InterviewsSkeleton from "@/components/dashboard/skeletons/interviews.skeleton";
import InterviewsContent from "@/components/dashboard/interviews/interviews-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interviews – CareerFlow",
  description:
    "Manage upcoming interviews, organize interview details, and keep track of your interview preparation and progress.",
};

export default function InterviewsPage({ searchParams }: InterviewPageProps) {
  return (
    <Suspense fallback={<InterviewsSkeleton />}>
      <InterviewsContent searchParams={searchParams} />
    </Suspense>
  );
}
