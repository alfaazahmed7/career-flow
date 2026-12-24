import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-dvh overflow-hidden">
            <div className="mx-auto flex h-full max-w-[1600px] flex-col gap-3 p-3 sm:p-4 lg:flex-row lg:gap-4 lg:p-5">
                <DashboardSidebar />
                <main className="min-w-0 flex-1 overflow-y-auto rounded-2xl border border-black/10 bg-white/40 p-4 shadow-sm dark:border-white/10 dark:bg-[#10141b] sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
