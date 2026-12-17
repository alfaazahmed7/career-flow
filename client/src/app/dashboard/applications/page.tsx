
import { Suspense } from "react";
import { ApplicationPageProps } from "@/types/application.type";
import ApplicationsSkeleton from "@/components/dashboard/skeletons/applications.skeleton";
import ApplicationsContent from "@/components/dashboard/applications/applications-content";

export default function ApplicationPage({ searchParams }: ApplicationPageProps) {
  return (
    <Suspense fallback={<ApplicationsSkeleton />}>
      <ApplicationsContent searchParams={searchParams} />
    </Suspense>
  );
}
