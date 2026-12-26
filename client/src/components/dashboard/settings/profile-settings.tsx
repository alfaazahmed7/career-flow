"use client";

import { useState } from "react";
import { FiUser } from "react-icons/fi";
import type { SettingsProfile } from "@/types/setting.type";
import EditProfileForm from "./edit-profile-form";

function initials(name: string): string {
    return name
        .split(/\s+/)
        .map((part) => part.charAt(0).toUpperCase())
        .filter((char) => char !== "")
        .join("")
        .slice(0, 2) || "?";
}

export default function ProfileSettings({
    profile,
    onUpdate,
    isLoading,
}: {
    profile: SettingsProfile;
    onUpdate: (data: { name: string; email: string }) => Promise<void>;
    isLoading: boolean;
}) {
    const [editing, setEditing] = useState(false);

    return (
        <section className="rounded-xl border border-black/10 bg-white/60 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400 text-sm font-semibold">
                        {initials(profile.name)}
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">{profile.name}</h2>
                        <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                            {profile.email}
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => setEditing(true)}
                    disabled={isLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-transparent px-4 py-2.5 text-sm font-medium transition-colors hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:hover:bg-white/5 cursor-pointer"
                >
                    <FiUser className="h-4 w-4" /> Edit Profile
                </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Full name
                    </p>
                    <p className="mt-1 text-sm text-neutral-900 dark:text-white">
                        {profile.name}
                    </p>
                </div>
                <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151a23]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Email address
                    </p>
                    <p className="mt-1 text-sm text-neutral-900 dark:text-white">
                        {profile.email}
                    </p>
                </div>
            </div>

            {editing && (
                <div className="mt-6 rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#151a23]">
                    <EditProfileForm
                        initialName={profile.name}
                        initialEmail={profile.email}
                        onSubmit={onUpdate}
                        onClose={() => setEditing(false)}
                        isLoading={isLoading}
                    />
                </div>
            )}
        </section>
    );
}
