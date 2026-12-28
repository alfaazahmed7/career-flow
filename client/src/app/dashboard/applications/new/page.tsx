import { CreateApplication } from "@/components/dashboard/applications/new/create-application";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Job Application – CareerFlow",
  description:
    "Add a new job application to your CareerFlow tracker with the role, company, status, application date, and job link.",
};

export default function NewApplicationPage() {
    return <CreateApplication />;
}
