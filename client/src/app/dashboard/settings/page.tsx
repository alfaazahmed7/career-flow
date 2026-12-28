import { getSettingsProfile } from "@/services/setting.server.service";
import { Suspense } from "react";
import SettingsContent from "@/components/dashboard/settings/settings-content";
import SettingsSkeleton from "@/components/dashboard/settings/settings-skeleton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account Settings – CareerFlow",
  description:
    "Manage your CareerFlow profile, password, account settings, and sign-out options.",
};

export default async function SettingsPage() {
    let profile;
    try {
        const response = await getSettingsProfile();
        if (!response.success) {
            throw new Error(response.message || "Failed to load profile.");
        }
        profile = response.profile;
    } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to load settings.";
        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                {message}. Please try again later.
            </div>
        );
    }

    return (
        <Suspense fallback={<SettingsSkeleton />}>
            <SettingsContent initialProfile={profile} />
        </Suspense>
    );
}
