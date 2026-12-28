import { Banner } from "@/components/homepage/banner/banner";
import { Features } from "@/components/homepage/features/features";
import { HowItWorks } from "@/components/homepage/how-it-works/how-it-works";
import { Benefits } from "@/components/homepage/benefits/benefits";
import { CallToAction } from "@/components/homepage/call-to-action/call-to-action";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CareerFlow – Your Career Journey, Organized",
  description:
    "Manage your job search with CareerFlow. Track applications, organize career resources, schedule interviews, and monitor your progress.",
};

export default function Home() {
  return (
    <main className="flex flex-col gap-4">
      <Banner />
      <Features />
      <HowItWorks />
      <Benefits />
      <CallToAction />
    </main>
  );
}