import type { Metadata } from "next";
import { SignInPage } from "./sign-in-page";

export const metadata: Metadata = {
  title: "Sign In – CareerFlow",
  description:
    "Sign in to your CareerFlow account to manage job applications, interviews, career resources, and your job search progress.",
};

export default function Page() {
  return <SignInPage />;
}