"use client";

import Link from "next/link";
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";

export function Footer() {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "About", href: "/about" },
  ];

  const productLinks = [
    { label: "How It Works", href: "/how-it-works" },
    { label: "Benefits", href: "/benefits" },
  ];

  const accountLinks = [
    { label: "Login", href: "/login" },
    { label: "Register", href: "/register" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms" },
  ];

  return (
    <footer className="border-t border-black/10 dark:border-white/10 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {/* Brand column */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                C
              </div>
              <span className="font-semibold tracking-tight">
                Career<span className="text-indigo-600 dark:text-indigo-400">Flow</span>
              </span>
            </Link>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-4">
              CareerFlow is your personal workspace to track job applications, schedule interviews, organize resumes and career links, and measure your job-search progress.
            </p>
            <div className="flex gap-2">
              <a
                href="#"
                className="rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 p-2.5 rounded-hover flex items-center justify-center hover:bg-indigo-600/20 transition-colors"
                aria-label="GitHub"
              >
                <FiGithub className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 p-2.5 rounded-hover flex items-center justify-center hover:bg-indigo-600/20 transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 p-2.5 rounded-hover flex items-center justify-center hover:bg-indigo-600/20 transition-colors"
                aria-label="Twitter"
              >
                <FiTwitter className="h-4 w-4" />
              </a>
              <a
                href="mailto:support@careerflow.com"
                className="rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 p-2.5 rounded-hover flex items-center justify-center hover:bg-indigo-600/20 transition-colors"
                aria-label="Email"
              >
                <FiMail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <p className="uppercase text-indigo-600 dark:text-indigo-400 text-xs font-medium tracking-wider mb-4">Navigation</p>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-neutral-600 dark:text-neutral-400 text-sm hover:text-neutral-900 dark:hover:text-white transition-colors"
                      aria-label={link.label}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Product column */}
          <div>
            <p className="uppercase text-indigo-600 dark:text-indigo-400 text-xs font-medium tracking-wider mb-4">Product</p>
            <nav aria-label="Footer product">
              <ul className="space-y-2">
                {productLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-neutral-600 dark:text-neutral-400 text-sm hover:text-neutral-900 dark:hover:text-white transition-colors"
                      aria-label={link.label}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Account column */}
          <div>
            <p className="uppercase text-indigo-600 dark:text-indigo-400 text-xs font-medium tracking-wider mb-4">Account</p>
            <nav aria-label="Footer account">
              <ul className="space-y-2">
                {accountLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-neutral-600 dark:text-neutral-400 text-sm hover:text-neutral-900 dark:hover:text-white transition-colors"
                      aria-label={link.label}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Legal column */}
          <div>
            <p className="uppercase text-indigo-600 dark:text-indigo-400 text-xs font-medium tracking-wider mb-4">Legal</p>
            <nav aria-label="Footer legal">
              <ul className="space-y-2">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-neutral-600 dark:text-neutral-400 text-sm hover:text-neutral-900 dark:hover:text-white transition-colors"
                      aria-label={link.label}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-black/10 dark:border-white/10 pt-6">
          <div className="flex flex-col sm:flex-row justify-between gap-4 text-neutral-600 dark:text-neutral-400 text-sm">
            <span>
              © {year} CareerFlow. All rights reserved.
            </span>
            <span>Built to help job seekers land their next role.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}