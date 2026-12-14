"use client";

import { useState } from "react";
import { FiSearch, FiArrowDown } from "react-icons/fi";
import { CustomSelect } from "@/components/dashboard/applications/new/custom-select";
import { ApplicationOption } from "@/components/dashboard/applications/new/application-options";

const sortOptions: ApplicationOption[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title_asc", label: "Job title (A-Z)" },
  { value: "company_asc", label: "Company (A-Z)" },
];

export function ApplicationsToolbar() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  return (
    <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="relative w-full sm:max-w-sm">
        <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          placeholder="Search by job title or company"
          aria-label="Search applications"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-black/10 bg-transparent py-2.5 pl-10 pr-4 text-sm shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10"
        />
        {/* TODO: implement search filtering later */}
      </div>
      <div className="w-full sm:w-56">
        <CustomSelect
          id="sort-applications"
          placeholder="Sort by"
          options={sortOptions}
          value={sortBy}
          onChange={setSortBy}
          leftIcon={FiArrowDown}
        />
        {/* TODO: implement sorting later */}
      </div>
    </div>
  );
}
