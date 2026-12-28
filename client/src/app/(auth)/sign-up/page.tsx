import type { Metadata } from "next";
import { SignUpPage } from "./sign-up-page";

export const metadata: Metadata = {
  title: "Create Your Account – CareerFlow",
  description:
    "Create a CareerFlow account and start organizing your job search, tracking applications, and managing your career journey.",
};

export default function Page() {
  return <SignUpPage />;
}