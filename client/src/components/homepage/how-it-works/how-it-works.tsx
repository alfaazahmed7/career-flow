"use client";

import { motion } from "framer-motion";
export const steps = [
  { number: 1, title: "Create your account", description: "Sign up with email or Google in seconds." },
  { number: 2, title: "Add and organize job applications", description: "Import roles or add them manually with all details." },
  { number: 3, title: "Track application progress", description: "See status updates and move stages as you advance." },
  { number: 4, title: "Manage interviews and career resources", description: "Schedule interviews and store links and notes." },
  { number: 5, title: "Monitor performance with analytics", description: "View charts and insights about your job search." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="pt-20 lg:pt-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="uppercase text-indigo-600 dark:text-indigo-400 text-sm font-medium tracking-wider">HOW IT WORKS</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Get started in five simple steps
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl">
            A quick overview of how CareerFlow helps you land your next role.
          </p>
        </div>

        <div className="space-y-3">
          {steps.map((step) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex items-start gap-4"
            >
              <div className="relative flex-shrink-0 w-10 h-10">
                <motion.span
                  className="relative flex items-center justify-center w-8 h-8 rounded-full border border-black/10 dark:border-white/10 bg-indigo-600/5 text-indigo-600 dark:text-indigo-400 font-bold text-xs"
                  style={{ transition: "background-color 0.3s ease" }}
                >
                  {step.number}
                </motion.span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-medium tracking-tight">{step.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}