"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowDown, FiBriefcase, FiCalendar, FiCheckCircle, FiXCircle } from "react-icons/fi";

export function Banner() {
  return (
    <section id="home" className="pt-28 lg:pt-36 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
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
                <FiArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a href="#features" className="flex items-center gap-2 rounded-lg border border-black/10 px-4 py-2.5 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                Explore Features
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <p className="text-neutral-600 dark:text-neutral-400 text-sm mt-4">
              Free to use. No spreadsheets needed.
            </p>
          </div>

          <div className="relative hidden lg:block">
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-6 max-w-md mx-auto">
              <div className="flex items-center justify-between mb-6">
                <span className="text-indigo-500 dark:text-indigo-400 text-sm font-medium">CareerFlow Dashboard</span>
                <div className="flex gap-1">
                  <div className="h-2 w-2 rounded-full bg-indigo-300" />
                  <div className="h-2 w-2 rounded-full bg-indigo-300" />
                  <div className="h-2 w-2 rounded-full bg-indigo-300" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <statCard title="Total Applications" value="48" Icon={FiBriefcase} bgColor="indigo" />
                <statCard title="Interviews" value="12" Icon={FiCalendar} bgColor="amber" />
                <statCard title="Offers" value="3" Icon={FiCheckCircle} bgColor="green" />
                <statCard title="Rejected" value="9" Icon={FiXCircle} bgColor="violet" />
              </div>

              <div className="mt-6 pt-6 border-t border-black/10 dark:border-white/10">
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-medium">Recent Applications</span>
                  <span className="ml-2 text-neutral-400 dark:text-neutral-300">(4 new)</span>
                </div>
                <div className="mt-3 space-y-2">
                  <applicationRow title="Frontend Developer" company="Stripe" status="Interview Scheduled" bgColor="violet" />
                  <applicationRow title="Backend Engineer" company="Shopify" status="Applied" bgColor="blue" />
                  <applicationRow title="Full Stack Developer" company="Notion" status="Shortlisted" bgColor="amber" />
                  <applicationRow title="Software Intern" company="Google" status="Offered" bgColor="green" />
                </div>
              </div>
            </div>
          </div>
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
    </section>
  );
}

function statCard({ title, value, icon: Icon, bgColor }: { title: string; value: string; Icon: any; bgColor: string }) {
  const bgTint = bgColor === "green" ? "0.08" : "0.10";
  return (
    <div className="flex flex-col items-center gap-2 pt-2">
      <span className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{title}</span>
      <span className="text-2xl font-bold">{value}</span>
      <div className={`inline-flex items-center gap-1 px-2 py-1 rounded bg-${bgColor}-600/${bgTint} text-${bgColor}-600 dark:text-${bgColor}-400 text-sm`}>
        <Icon className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}

function applicationRow({
  title,
  company,
  status,
  bgColor,
}: {
  title: string;
  company: string;
  status: string;
  bgColor: string;
}) {
  const statusMap: Record<string, { bg: string; color: string }> = {
    "Interview Scheduled": { bg: "violet", color: "violet" },
    Applied: { bg: "blue", color: "blue" },
    Shortlisted: { bg: "amber", color: "amber" },
    Offered: { bg: "green", color: "green" },
  };
  const { bg, color } = statusMap[status] || { bg: "neutral", color: "neutral" };
  return (
    <div className="flex items-center gap-3 px-3 py-2 border-b border-black/10 dark:border-white/10 last:border-0">
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${bg}-600/${bg === "green" ? "0.15" : "0.10"} text-${bg}-600 dark:text-${bg}-400`}>
        {status}
      </span>
      <span className="font-medium">{title}</span>
      <span className="ml-2 text-neutral-500 dark:text-neutral-400">{company}</span>
    </div>
  );
}