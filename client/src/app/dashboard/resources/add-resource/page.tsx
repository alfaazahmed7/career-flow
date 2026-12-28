import { CreateResource } from "@/components/dashboard/resources/create-resource";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Career Resource – CareerFlow",
  description:
    "Add a useful career resource or professional link to your CareerFlow library for easy access later.",
};

export default function NewResourcePage() {
    return <CreateResource />;
}
