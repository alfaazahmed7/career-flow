import { CreateDocument } from "@/components/dashboard/resources/create-document";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Document – CareerFlow",
  description:
    "Upload a resume, cover letter, or other career document to your CareerFlow library.",
};

export default function AddDocumentPage() {
    return <CreateDocument />;
}
