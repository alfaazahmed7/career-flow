"use client";

import { logoutUser } from "@/services/auth.service";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiGrid, FiLogOut, FiMenu, FiUser, FiX } from "react-icons/fi";
import { HiChevronUpDown } from "react-icons/hi2";
import { ThemeToggle } from "./theme-toggle";

export type NavbarUser = {
  name: string;
  email?: string;
} | null;

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Benefits", href: "/benefits" },
  { label: "About", href: "/about" },
];

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function NavbarClient({ user }: { user: NavbarUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const storedPathname = useRef(pathname);

  const userMenuRef = useRef<HTMLDivElement>(null);

  const closeDropdown = useCallback(() => setIsDropdownOpen(false), []);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    },
    [closeMenu]
  );

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDropdown();
        closeMenu();
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [closeDropdown, closeMenu]);

  useEffect(() => {
    if (storedPathname.current !== pathname) {
      closeDropdown();
    }
    storedPathname.current = pathname;
  }, [closeDropdown, pathname]);

  useEffect(() => {
    if (!isDropdownOpen) return;
    const handleMouseDown = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        closeDropdown();
      }
    };
    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [isDropdownOpen, closeDropdown]);

  useEffect(() => {
    const scrollHandler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [closeMenu]);

  // Helper: initials/first letter
  const initialLetter = useCallback(() => {
    if (!user || !user.name) return "U";
    return user.name[0].toUpperCase();
  }, [user]);

  const showBg = scrolled || isMenuOpen || isDropdownOpen;

  const handleLogout = useCallback(async () => {
    setIsLoggingOut(true);
    try {
      await logoutUser();
      router.push("/");
      router.refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoggingOut(false);
      closeDropdown();
    }
  }, [router, closeDropdown, setIsLoggingOut]);

  const mobileCTA = user
    ? (
      <div className="rounded-xl p-3 border border-black/10 dark:border-white/10 mb-4">
        <div className="flex items-center gap-2">
          <div
            className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center text-sm font-semibold"
          >
            {initialLetter()}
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
            href='/profile'
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10"
            onClick={closeDropdown}
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/20"
            >
              <FiUser className="h-4 w-4 text-indigo-600" />
            </div>
            Profile
          </Link>
          <Link
            href='/dashboard/overview'
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10"
            onClick={closeDropdown}
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/20"
            >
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
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10"
            >
              <FiLogOut className="h-4 w-4 text-red-600 dark:text-red-400" />
            </div>
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    )
    : (
      <>
        <Link
          href="/sign-in"
          onClick={closeMenu}
          className="block text-center py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          Login
        </Link>
        <Link
          href="/sign-up"
          onClick={closeMenu}
          className="block text-center py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium shadow-sm hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
        >
          Get Started
        </Link>
      </>
    );

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 border-b border-transparent transition-all duration-300">
      {showBg && (
        <div className="absolute inset-0 bg-white/80 dark:bg-[#0e1117]/80 backdrop-blur-md border-b border-black/5 dark:border-white/10" />
      )}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
            C
          </div>
          <span className="font-semibold tracking-tight">
            Career<span className="text-indigo-600 dark:text-indigo-400">Flow</span>
          </span>
        </Link>

        {/* Desktop navigation links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium transition-colors ${isActive(link.href, pathname)
                ? "text-neutral-900 dark:text-white"
                : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
            >
              {link.label}
              {isActive(link.href, pathname) && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 -mb-0.5 rounded-full bg-indigo-600 dark:bg-indigo-400 transition-opacity duration-300" />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop right side */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />

          {user ? (
            <div ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen((open) => !open)}
                aria-haspopup="menu"
                aria-expanded={isDropdownOpen}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white py-1 pl-1 pr-2.5 text-sm font-medium transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-[#141922] dark:hover:bg-white/10"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-semibold text-white shadow-sm">
                  {initialLetter()}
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
                        <div
                          className="h-11 w-11 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center text-sm font-semibold"
                        >
                          {initialLetter()}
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
                        href='/profile'
                        type="button"
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                        onClick={closeDropdown}
                      >
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/20"
                        >
                          <FiUser className="h-4 w-4 text-indigo-600" />
                        </div>
                        Profile
                      </Link>
                      <Link
                        href='/dashboard/overview'
                        type="button"
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                        onClick={closeDropdown}
                      >
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/20"
                        >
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
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10"
                        >
                          <FiLogOut className="h-4 w-4 text-red-600 dark:text-red-400" />
                        </div>
                        {isLoggingOut ? "Logging out..." : "Logout"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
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
          )}
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-black/10 dark:border-white/10 bg-background text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          >
            {isMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`fixed inset-x-0 top-16 z-50 bg-background border-b border-black/10 dark:border-white/10 shadow-lg px-4 sm:px-6 lg:px-8 pt-4 pb-6 overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen
          ? "opacity-100 pointer-events-auto max-h-[calc(100vh-4rem)]"
          : "opacity-0 pointer-events-none invisible max-h-0"
          }`}
        aria-hidden={!isMenuOpen}
        onKeyDown={(e) => handleKeyDown(e.nativeEvent)}
      >
        <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`relative block px-3 py-3 text-sm font-medium transition-colors rounded-md ${isActive(link.href, pathname)
                ? "text-neutral-900 dark:text-white bg-indigo-50 dark:bg-indigo-900/30"
                : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10"
                }`}
            >
              {link.label}
              {isActive(link.href, pathname) && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              )}
            </Link>
          ))}
        </nav>

        <div className="mt-4 border-t border-black/10 dark:border-white/10 pt-4 flex flex-col gap-2">
          {mobileCTA}
        </div>
      </div>
    </header>
  );
}