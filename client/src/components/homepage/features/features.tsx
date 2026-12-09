"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiActivity, FiHome, FiFolder, FiCalendar, FiBell, FiBarChart2 } from "react-icons/fi";

export const features = [
  {
    id: 1,
    title: "Job Application Management",
    description:
      "Track and manage all your job applications in one centralized dashboard.",
    icon: FiBriefcase,
  },
  {
    id: 2,
    title: "Application Tracking",
    description:
      "Monitor the status of every application from submitted to offer.",
    icon: FiActivity,
  },
  {
    id: 4,
    title: "Career Resource Management",
    description:
      "Store resumes, cover letters, and career links in one place.",
    icon: FiFolder,
  },
  {
    id: 5,
    title: "Interview Management",
    description:
      "Schedule interviews, set reminders, and track interview rounds.",
    icon: FiCalendar,
  },
  {
    id: 6,
    title: "Reminders and Follow-ups",
    description:
      "Get notified about upcoming follow-ups and deadlines.",
    icon: FiBell,
  },
  {
    id: 7,
    title: "Job Search Analytics",
    description:
      "Visualize your job-search performance with charts and insights.",
    icon: FiBarChart2,
  },
];

export function Features() {
  return (
    <section id="features" className="pt-20 lg:pt-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="uppercase text-indigo-600 dark:text-indigo-400 text-sm font-medium tracking-wider">FEATURES</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Everything you need to manage your job search
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl">
            From application tracking to interview management, CareerFlow provides the tools you need to stay organized.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col p-4 border border-black/10 dark:border-white/10 rounded-lg hover:border-indigo-200 dark:hover:border-indigo-300 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-indigo-600/10 flex items-center justify-center mb-4">
                <feature.icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              </div>

              <h3 className="text-lg font-medium tracking-tight mb-2">{feature.title}</h3>

              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}