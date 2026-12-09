"use client";

import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";

export const benefits = [
  {
    id: 1,
    title: "Keep all job applications organized",
    description:
      "Store and track every application in one place, eliminating messy spreadsheets.",
  },
  {
    id: 2,
    title: "Manage career documents in one place",
    description:
      "Store resumes, cover letters, and career links where you need them.",
  },
  {
    id: 3,
    title: "Track application progress",
    description:
      "Monitor status changes from applied to interviewed and offered.",
  },
  {
    id: 4,
    title: "Never miss interviews or follow-ups",
    description:
      "Set reminders and get notified about upcoming interview times.",
  },
  {
    id: 5,
    title: "Understand your job-search performance",
    description:
      "View charts and insights to understand what's working.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="pt-20 lg:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          <div>
            <p className="uppercase text-indigo-600 dark:text-indigo-400 text-sm font-medium tracking-wider">BENEFITS</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Why job seekers choose CareerFlow
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed mb-6">
              CareerFlow is designed to simplify your job search and help you land your next role faster.
            </p>
            <a
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
              aria-label="Get Started"
            >
              Get Started
            </a>
          </div>

          <div>
            <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6">
              {benefits.map((benefit) => (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-start gap-3 mb-4 pt-4 border-t border-black/10 dark:border-white/10"
                >
                  <div className="w-8 h-8 rounded flex items-center justify-center">
                    <FiCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-medium tracking-tight">{benefit.title}</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}