"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export function CallToAction() {
  return (
    <section id="call-to-action" className="pt-20 lg:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-black/10 dark:border-white/10 p-8 md:p-12 text-center max-w-2xl mx-auto"
        >
          <p className="uppercase text-indigo-600 dark:text-indigo-400 text-sm font-medium tracking-wider mb-4">
            Ready to take control of your job search?
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Create your free account in under a minute.
          </h2>

          <p className="text-neutral-600 dark:text-neutral-400 text-base mb-6">
            Join thousands of job seekers who are organizing their search without the spreadsheet chaos.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-lg font-medium text-white hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
              aria-label="Get Started"
            >
              Get Started
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}