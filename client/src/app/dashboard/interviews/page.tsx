
import { Suspense } from "react";
import { InterviewPageProps } from "@/types/interview.type";
import InterviewsSkeleton from "@/components/dashboard/skeletons/interviews.skeleton";
import InterviewsContent from "@/components/dashboard/interviews/interviews-content";

export default function InterviewsPage({ searchParams }: InterviewPageProps) {
  return (
    <Suspense fallback={<InterviewsSkeleton />}>
      <InterviewsContent searchParams={searchParams} />
    </Suspense>
  );
}
