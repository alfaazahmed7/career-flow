import { EditApplication } from "@/components/dashboard/applications/edit/edit-application";
import { getApplicationById } from "@/services/application.server.service";
import { Application } from "@/types/application.type";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Edit Job Application – CareerFlow",
  description:
    "Update the details of your job application, including the role, company, status, application date, and job link.",
};

type Props = {
  params: Promise<{
    applicationId: string;
  }>;
};

export default async function ApplicationEditPage({ params }: Props) {
  const { applicationId } = await params;

  let application: Application | null = null;
  let loadError = "";

  try {
    const response = await getApplicationById(applicationId);
    if (response.success) {
      application = response.application;
    } else {
      loadError = response.message || "Could not load application.";
    }
  } catch (error) {
    loadError =
      error instanceof Error ? error.message : "Could not load application.";
  }

  return (
    <div className="space-y-6">
      <EditApplication
        applicationId={applicationId}
        initialData={application}
        loadError={loadError || undefined}
      />
    </div>
  );
}
