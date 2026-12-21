"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import { FiCheck, FiCopy, FiLink } from "react-icons/fi";
import { Resource } from "@/types/resource.type";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

const iconButtonClass = (active: boolean) =>
  `inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
    active ? "bg-indigo-600 text-white" : ""
  }`;

export function ResourcesTable({ resources }: { resources: Resource[] }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      toast.success("URL copied to clipboard.");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("Failed to copy URL.");
    }
  };

  if (resources.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
          <FiLink className="h-6 w-6" />
        </span>
        <p className="text-base font-semibold">No resources yet</p>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Save useful career-related links for quick access.
        </p>
        <Link
          href="/dashboard/resources/add-resource"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <FiCopy className="h-4 w-4" />
          Add resource
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm border-collapse">
        <thead>
          <tr className="bg-black/[0.03] dark:bg-white/[0.05]">
            <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Resource Name
            </th>
            <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              URL
            </th>
            <th className="px-5 py-3 align-middle text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Added
            </th>
          </tr>
        </thead>
        <tbody>
          {resources.map((resource) => (
            <tr
              key={resource.id}
              className="border-t border-black/10 dark:border-white/10 transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
            >
              <td className="px-5 py-4 align-middle">
                <span className="block max-w-xs truncate font-medium text-neutral-900 dark:text-neutral-100"
                  >{resource.name}</span>
              </td>
              <td className="px-5 py-4 align-middle">
                <div className="flex items-center gap-2">
                  <span
                    className="truncate text-neutral-700 dark:text-neutral-300"
                    title={resource.url}
                  >
                    {resource.url}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(resource.url, resource.id)}
                    title="Copy URL"
                    aria-label="Copy URL"
                    className={iconButtonClass(copiedId === resource.id)}
                  >
                    {copiedId === resource.id ? (
                      <FiCheck className="h-4 w-4" />
                    ) : (
                      <FiCopy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </td>
              <td className="px-5 py-4 align-middle whitespace-nowrap text-neutral-600 dark:text-neutral-400">
                {formatDate(resource.created_at)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
