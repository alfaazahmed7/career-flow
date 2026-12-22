import { Suspense } from "react";
import InterviewsSkeleton from "@/components/dashboard/skeletons/interviews.skeleton";
import InterviewsContent from "@/components/dashboard/interviews/interviews-content";

export default function InterviewsPage() {
    return (
        <Suspense fallback={<InterviewsSkeleton />}>
            <InterviewsContent />
        </Suspense>
    );
}
