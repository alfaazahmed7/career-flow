function formatDate(value: string): string {
    return new Date(value).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
    });
}

export default function AccountSettings({ profile }: { profile: { email: string; created_at: string; updated_at: string } }) {
    return (
        <section className="rounded-xl border border-black/10 bg-white/60 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold tracking-tight">Account Information</h2>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Core details of your CareerFlow account.
                    </p>
                </div>
            </div>

            <div className="mt-5 space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-neutral-600 dark:text-neutral-400">Email address</span>
                    <span className="text-neutral-900 dark:text-white">{profile.email}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-neutral-600 dark:text-neutral-400">Account created</span>
                    <span className="text-neutral-900 dark:text-white">{formatDate(profile.created_at)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-neutral-600 dark:text-neutral-400">Last updated</span>
                    <span className="text-neutral-900 dark:text-white">{formatDate(profile.updated_at)}</span>
                </div>
            </div>

            <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
                Account deletion removes your applications, interviews, career resources, and uploaded documents permanently.
            </p>
        </section>
    );
}
