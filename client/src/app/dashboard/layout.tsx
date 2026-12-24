import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardMain } from "@/components/dashboard/dashboard-main";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-dvh overflow-hidden">
            <div className="mx-auto flex h-full max-w-[1600px] flex-col gap-3 p-3 sm:p-4 lg:flex-row lg:gap-4 lg:p-5">
                <DashboardSidebar />
                <main className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-black/10 bg-white/40 shadow-sm dark:border-white/10 dark:bg-[#10141b]">
                    <DashboardMain>{children}</DashboardMain>
                </main>
            </div>
        </div>
    );
}
