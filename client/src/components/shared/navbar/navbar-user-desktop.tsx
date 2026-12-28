"use client";

import { logoutUserAction } from "@/app/(auth)/logout/action";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { use, useCallback, useEffect, useRef, useState } from "react";
import { FiGrid, FiLogOut } from "react-icons/fi";
import { HiChevronUpDown } from "react-icons/hi2";
import type { NavbarUser } from "./navbar-user.type";

type NavbarUserDesktopProps = {
  userPromise: Promise<NavbarUser>;
  isDropdownOpen: boolean;
  onIsDropdownOpenChange: (isOpen: boolean) => void;
};

export function NavbarUserDesktop({
  userPromise,
  isDropdownOpen,
  onIsDropdownOpenChange,
}: NavbarUserDesktopProps) {
  const user = use(userPromise);
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const closeDropdown = useCallback(() => {
    onIsDropdownOpenChange(false);
  }, [onIsDropdownOpenChange]);

  const toggleDropdown = useCallback(() => {
    onIsDropdownOpenChange(!isDropdownOpen);
  }, [isDropdownOpen, onIsDropdownOpenChange]);

  useEffect(() => {
    if (!user) {
      onIsDropdownOpenChange(false);
    }
  }, [user, onIsDropdownOpenChange]);

  useEffect(() => {
    if (!isDropdownOpen) return;

    const handleMouseDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [isDropdownOpen, closeDropdown]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDropdown();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [closeDropdown]);

  useEffect(() => {
    closeDropdown();
  }, [pathname, closeDropdown]);

  const handleLogout = useCallback(async () => {
    setIsLoggingOut(true);
    try {
      await logoutUserAction();
      router.push("/");
      router.refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoggingOut(false);
      closeDropdown();
    }
  }, [router, closeDropdown]);

  if (!user) {
    return (
      <>
        <Link
          href="/sign-in"
          className="text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 px-3 py-1.5 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          Login
        </Link>
        <Link
          href="/sign-up"
          className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium shadow-sm hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
        >
          Get Started
        </Link>
      </>
    );
  }

  const initialLetter = user.name?.[0]?.toUpperCase() ?? "U";

  return (
    <div ref={menuRef}>
      <button
        type="button"
        onClick={toggleDropdown}
        aria-haspopup="menu"
        aria-expanded={isDropdownOpen}
        className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white py-1 pl-1 pr-2.5 text-sm font-medium transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-[#141922] dark:hover:bg-white/10"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-semibold text-white shadow-sm">
          {initialLetter}
        </span>
        <span className="max-w-[140px] truncate">{user.name}</span>
        <HiChevronUpDown className="h-4 w-4 text-neutral-500 dark:text-neutral-400" />
      </button>

      <AnimatePresence>
        {isDropdownOpen && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-72 origin-top-right overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl shadow-black/10 dark:border-white/10 dark:bg-[#141922] dark:shadow-black/40"
          >
            <div className="p-4 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center text-sm font-semibold">
                  {initialLetter}
                </div>
                <div>
                  <p className="text-sm font-semibold truncate">{user.name}</p>
                  {user.email && (
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{user.email}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="p-2">
              <Link
                href="/dashboard/overview"
                type="button"
                className="flex w-full items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                onClick={closeDropdown}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/20">
                  <FiGrid className="h-4 w-4 text-indigo-600" />
                </div>
                Dashboard
              </Link>
              <div className="my-1 h-px bg-black/10 dark:bg-white/10" />
              <button
                type="button"
                disabled={isLoggingOut}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium transition-colors text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer ${isLoggingOut ? "opacity-50" : ""}`}
                onClick={handleLogout}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10">
                  <FiLogOut className="h-4 w-4 text-red-600 dark:text-red-400" />
                </div>
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}