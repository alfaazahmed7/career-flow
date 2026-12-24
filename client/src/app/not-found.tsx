"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiSearch, FiHome, FiBriefcase, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { ThemeToggle } from "@/components/shared/navbar/theme-toggle";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center sm:p-4 lg:p-6 overflow-hidden">
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Background glow blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-[120px] dark:bg-indigo-500/30" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-600/20 blur-[120px] dark:bg-violet-500/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-indigo-500/10 blur-[100px] dark:bg-indigo-400/20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md flex flex-col items-center justify-center gap-6 px-6"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="flex h-20 w-20 items-center justify-center rounded-3xl border border-black/10 dark:border-white/10 bg-background shadow-lg dark:shadow-indigo-500/20"
        >
          <FiSearch className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-center"
        >
          <span className="text-8xl font-black tracking-tighter bg-gradient-to-r from-indigo-600 via-violet-600 to-rose-500 bg-clip-text text-transparent">
            404
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Page not found
          </h1>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed sm:text-base">
            We couldn&apos;t find the page you&apos;re looking for. It may have been moved or deleted.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full"
        >
          <Link
            href="/"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95"
          >
            <FiHome className="h-4 w-4" /> Back to home
          </Link>
          <Link
            href="/sign-in"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-black/10 px-6 py-2.5 text-sm font-medium transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5 active:scale-95"
          >
            Sign in
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="mt-8 flex w-full items-center justify-center gap-6 px-4"
        >
          {[
            { title: "Track applications", Icon: FiBriefcase },
            { title: "Manage interviews", Icon: FiCheckCircle },
            { title: "Store resumes", Icon: FiSearch },
          ].map((item) => (
            <span
              key={item.title}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] text-xs text-neutral-600 dark:text-neutral-400"
            >
              <item.Icon className="h-3 w-3" />
              {item.title}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </main>
  );
}
