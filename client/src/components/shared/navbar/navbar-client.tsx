"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "../../ui/theme-toggle";
import { NavbarUserSkeleton } from "./navbar-auth-skeleton";
import { NavbarUserDesktop } from "./navbar-user-desktop";
import { NavbarUserMobile } from "./navbar-user-mobile";
import type { NavbarUser } from "./navbar-user.type";

export type { NavbarUser };

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Benefits", href: "/#benefits" },
  { label: "CTA", href: "/#call-to-action" },
];

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function NavbarClient({ userPromise }: { userPromise: Promise<NavbarUser> }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [closeMenu]);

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

  const showBg = scrolled || isMenuOpen || isDropdownOpen;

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
              className="relative text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-6 after:h-0.5 after:rounded-full after:bg-indigo-600 dark:after:bg-indigo-400 after:origin-center after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop right side */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />

          <Suspense fallback={<NavbarUserSkeleton variant="desktop" />}>
            <NavbarUserDesktop
              userPromise={userPromise}
              isDropdownOpen={isDropdownOpen}
              onIsDropdownOpenChange={setIsDropdownOpen}
            />
          </Suspense>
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
          <Suspense fallback={<NavbarUserSkeleton variant="mobile" />}>
            <NavbarUserMobile userPromise={userPromise} onCloseMenu={closeMenu} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}