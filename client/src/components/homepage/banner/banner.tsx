"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import * as React from "react";
import { FiArrowRight, FiBriefcase, FiCalendar, FiCheckCircle, FiXCircle, FiChevronRight } from "react-icons/fi";

export function Banner() {
  return (
    <section id="home" className="pt-28 pb-16 lg:pt-24 lg:pb-12 lg:min-h-screen lg:flex lg:items-center scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center">

          {/* left div */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded border border-indigo-600/20 text-indigo-600 dark:text-indigo-400 text-sm">
                <span className="h-1.5 w-1.5 bg-indigo-600 rounded-full" />
                Your personal job search workspace
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Your entire job search, <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">organized</span> in one place.
            </h1>

            <p className="text-neutral-600 dark:text-neutral-400 text-lg max-w-2xl mb-8 leading-relaxed">
              CareerFlow helps you track job applications, manage interviews, store your resumes and career links, and understand your job-search performance, without messy spreadsheets.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/register"
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
                aria-label="Get Started"
              >
                Get Started
                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a href="#features" className="flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/10 px-4 py-2.5 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                Explore Features
                <FiChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <p className="text-neutral-600 dark:text-neutral-400 text-sm mt-4">
              Free to use. No spreadsheets needed.
            </p>
          </div>

          {/* right div */}
          <div className="relative">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-6 max-w-md mx-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-indigo-500 dark:text-indigo-400 text-sm font-medium">CareerFlow Dashboard(Demo)</span>
                <div className="flex gap-1">
                  <div className="h-2 w-2 rounded-full bg-indigo-300" />
                  <div className="h-2 w-2 rounded-full bg-indigo-300" />
                  <div className="h-2 w-2 rounded-full bg-indigo-300" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <StatCard title="Total Applications" value="48" Icon={FiBriefcase} color="indigo" />
                <StatCard title="Interviews" value="12" Icon={FiCalendar} color="amber" />
                <StatCard title="Offers" value="3" Icon={FiCheckCircle} color="green" />
                <StatCard title="Rejected" value="9" Icon={FiXCircle} color="violet" />
              </div>

              <div className="mt-6 pt-6 border-t border-black/10 dark:border-white/10">
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-medium">Recent Applications</span>
                  <span className="ml-2 text-neutral-400 dark:text-neutral-300">(4 new)</span>
                </div>
                <div className="mt-3 space-y-2">
                  <ApplicationRow title="Frontend Developer" company="Stripe" color="violet" status="Applied" />
                  <ApplicationRow title="Backend Engineer" company="Shopify" color="blue" status="Applied" />
                  <ApplicationRow title="Full Stack Developer" company="Notion" color="amber" status="Applied" />
                  <ApplicationRow title="Software Intern" company="Google" color="green" status="Applied" />
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mt-12"
          >
            <motion.p className="text-neutral-500 dark:text-neutral-400 text-sm">
              Track applications, manage interviews, store resumes, and measure performance.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section >
  );
}

function StatCard({ title, value, Icon, color }: { title: string; value: string; Icon: React.ElementType; color: "indigo" | "amber" | "green" | "violet" | "blue" }) {
  const colorStyles = {
    indigo: "bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    green: "bg-green-500/10 text-green-600 dark:text-green-400",
    violet: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  };
  return (
    <div className="flex flex-col items-start gap-2 pt-2">
      <span className="text-xs text-neutral-500 dark:text-neutral-400">{title}</span>
      <span className="text-xl font-bold">{value}</span>
      <div className="inline-flex items-center gap-1 px-2 py-1 rounded bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 text-sm">
        <Icon className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}

function ApplicationRow({ title, company, status, color }: { title: string; company: string; status?: string; color: "indigo" | "amber" | "green" | "violet" | "blue" }) {
  const colorStyles = {
    indigo: "bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    green: "bg-green-500/10 text-green-600 dark:text-green-400",
    violet: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  };
  const style = colorStyles[color] || "text-neutral-600 dark:text-neutral-400";
  return (
    <div className="flex items-center justify-between px-3 py-2 border-b border-black/10 dark:border-white/10 last:border-0">
      <span className="font-medium text-sm truncate">{title}</span>
      <span className="text-neutral-500 dark:text-neutral-400 text-xs">{company}</span>
      <div className="rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap ">{status}</div>
    </div>
  );
}