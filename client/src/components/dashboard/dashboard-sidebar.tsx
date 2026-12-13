"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconType } from "react-icons";
import {
    FiGrid,
    FiBriefcase,
    FiCalendar,
    FiFolder,
    FiBarChart2,
    FiSettings,
    FiChevronsLeft,
    FiChevronsRight,
    FiMenu,
    FiX,
} from "react-icons/fi";

type DashboardLink = {
    label: string;
    href: string;
    icon: IconType;
};

const dashboardLinks: DashboardLink[] = [
    { label: "Overview", href: "/dashboard", icon: FiGrid },
    { label: "Applications", href: "/dashboard/applications", icon: FiBriefcase },
    { label: "Interviews", href: "/dashboard/interviews", icon: FiCalendar },
    { label: "Career Resources", href: "/dashboard/resources", icon: FiFolder },
    { label: "Analytics", href: "/dashboard/analytics", icon: FiBarChart2 },
    { label: "Settings", href: "/dashboard/settings", icon: FiSettings },
];

function isLinkActive(pathname: string, href: string): boolean {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname === href || pathname.startsWith(href + "/");
}

function Logo({ showText }: { showText?: boolean }) {
    return (
        <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                C
            </div>
            {showText !== false && (
                <span className="font-semibold tracking-tight">
                    Career<span className="text-indigo-600 dark:text-indigo-400">Flow</span>
                </span>
            )}
        </Link>
    );
}

export function DashboardSidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const linkClasses = (active: boolean, collapsedMode: boolean, mobile: boolean = false) => {
        const py = mobile ? "py-3" : "py-2.5";
        const base =
            `relative flex items-center gap-3 rounded-xl px-3 ${py} text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500`;
        const activeCls =
            "bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400";
        const inactiveCls =
            "text-neutral-600 dark:text-neutral-400 hover:bg-black/5 hover:text-neutral-900 dark:hover:bg-white/10 dark:hover:text-white";
        const collapsedCls = collapsedMode ? "justify-center" : "";
        return `${base} ${active ? activeCls : inactiveCls} ${collapsedCls}`;
    };

    return (
        <>
            {/* Mobile header */}
            <header className="flex h-16 shrink-0 items-center gap-3 rounded-2xl border border-black/10 px-4 shadow-sm dark:border-white/10 md:hidden">
                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open navigation menu"
                    aria-expanded={isOpen}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                    <FiMenu className="h-5 w-5" />
                </button>
                <Logo />
            </header>

            {/* Mobile drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.aside
                            className="fixed inset-y-0 left-0 z-50 flex w-2/3 max-w-sm flex-col border-r border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0e1117] md:hidden"
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "tween", duration: 0.25, ease: "easeInOut" }}
                            role="dialog"
                            aria-modal="true"
                            aria-label="Dashboard navigation"
                        >
                            <div className="flex h-16 shrink-0 items-center justify-between border-b border-black/10 px-4 dark:border-white/10">
                                <Logo />
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Close navigation menu"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                                >
                                    <FiX className="h-5 w-5" />
                                </button>
                            </div>
                            <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Dashboard navigation">
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 px-3 mb-2">
                                    MENU
                                </p>
                                <ul className="space-y-1">
                                    {dashboardLinks.map((link) => {
                                        const active = isLinkActive(pathname, link.href);
                                        const Icon = link.icon;
                                        return (
                                            <li key={link.href}>
                                                <Link
                                                    href={link.href}
                                                    onClick={() => setIsOpen(false)}
                                                    className={linkClasses(active, false, true)}
                                                    title={link.label}
                                                    aria-label={link.label}
                                                    aria-current={active ? "page" : undefined}
                                                >
                                                    {active && (
                                                        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-indigo-600 dark:bg-indigo-400" />
                                                    )}
                                                    <Icon className="h-5 w-5 shrink-0" />
                                                    <span className="whitespace-nowrap overflow-hidden">{link.label}</span>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Desktop sidebar */}
            <aside
                className={`hidden md:flex h-full shrink-0 flex-col overflow-hidden rounded-2xl border border-black/10 shadow-sm dark:border-white/10 transition-[width] duration-300 ease-in-out ${collapsed ? "w-[72px]" : "w-64"
                    }`}
            >
                <div
                    className={`h-16 flex items-center border-b border-black/10 dark:border-white/10 px-4 ${collapsed ? "justify-center" : ""
                        }`}
                >
                    <Logo showText={!collapsed} />
                </div>
                <nav aria-label="Dashboard navigation" className="flex-1 overflow-y-auto px-3 py-4">
                    {/* {!collapsed && (
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 px-3 mb-2">
                            MENU
                        </p>
                    )} */}
                    <ul className="space-y-1">
                        {dashboardLinks.map((link) => {
                            const active = isLinkActive(pathname, link.href);
                            const Icon = link.icon;
                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={linkClasses(active, collapsed)}
                                        title={link.label}
                                        aria-label={link.label}
                                        aria-current={active ? "page" : undefined}
                                    >
                                        {active && (
                                            <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-indigo-600 dark:bg-indigo-400" />
                                        )}
                                        <Icon className="h-5 w-5 shrink-0" />
                                        {!collapsed && (
                                            <span className="whitespace-nowrap overflow-hidden">{link.label}</span>
                                        )}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                <div className="border-t border-black/10 dark:border-white/10 p-3">
                    <button
                        type="button"
                        onClick={() => setCollapsed((c) => !c)}
                        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                        aria-expanded={!collapsed}
                        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-600 hover:bg-black/5 dark:text-neutral-400 dark:hover:bg-white/10"
                    >
                        {collapsed ? (
                            <FiChevronsRight className="h-5 w-5 shrink-0" />
                        ) : (
                            <>
                                <FiChevronsLeft className="h-5 w-5 shrink-0" />
                                <span className="whitespace-nowrap overflow-hidden">Collapse</span>
                            </>
                        )}
                    </button>
                </div>
            </aside>
        </>
    );
}
