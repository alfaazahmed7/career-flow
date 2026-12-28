"use client";

import { logoutUserAction } from "@/app/(auth)/logout/action";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useCallback, useState } from "react";
import { FiGrid, FiLogOut } from "react-icons/fi";
import type { NavbarUser } from "./navbar-user.type";

type NavbarUserMobileProps = {
  userPromise: Promise<NavbarUser>;
  onCloseMenu: () => void;
};

export function NavbarUserMobile({ userPromise, onCloseMenu }: NavbarUserMobileProps) {
  const user = use(userPromise);
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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
    }
  }, [router]);

  if (!user) {
    return (
      <>
        <Link
          href="/sign-in"
          onClick={onCloseMenu}
          className="block text-center py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          Login
        </Link>
        <Link
          href="/sign-up"
          onClick={onCloseMenu}
          className="block text-center py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium shadow-sm hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
        >
          Get Started
        </Link>
      </>
    );
  }

  const initialLetter = user.name?.[0]?.toUpperCase() ?? "U";

  return (
    <div className="rounded-xl p-3 border border-black/10 dark:border-white/10 mb-4">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center text-sm font-semibold">
          {initialLetter}
        </div>
        <div>
          <p className="text-sm font-medium">{user.name}</p>
          {user.email && (
            <p className="text-xs text-neutral-500 dark:text-neutral-400">{user.email}</p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1 mt-2">
        <Link
          href="/dashboard/overview"
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          onClick={onCloseMenu}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/20">
            <FiGrid className="h-4 w-4 text-indigo-600" />
          </div>
          Dashboard
        </Link>
        <button
          type="button"
          disabled={isLoggingOut}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium transition-colors text-red-600 dark:text-red-400 hover:bg-red-500/10 ${isLoggingOut ? "opacity-50" : ""}`}
          onClick={handleLogout}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10">
            <FiLogOut className="h-4 w-4 text-red-600 dark:text-red-400" />
          </div>
          {isLoggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </div>
  );
}