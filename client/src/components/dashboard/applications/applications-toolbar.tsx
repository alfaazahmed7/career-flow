"use client";

import { useEffect, useState } from "react";
import { FiSearch, FiArrowDown } from "react-icons/fi";
import { CustomSelect } from "@/components/dashboard/applications/new/custom-select";
import { ApplicationOption } from "@/components/dashboard/applications/new/application-options";
import { useRouter, useSearchParams } from "next/navigation";

const sortOptions: ApplicationOption[] = [
  { value: "created_at-DESC", label: "Newest first" },
  { value: "created_at-ASC", label: "Oldest first" },
  { value: "title-ASC", label: "Job title (A-Z)" },
  { value: "company_name-ASC", label: "Company (A-Z)" },
];

export function ApplicationsToolbar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const activeSort =
    searchParams.get("sort") && searchParams.get("order")
      ? `${searchParams.get("sort")}-${searchParams.get("order")}`
      : "created_at-DESC";

  const updateSort = (value: string) => {
    const current = new URLSearchParams(searchParams.toString());

    const [sort, order] = value.split("-");

    current.set("sort", sort);
    current.set("order", order);

    router.push(`/dashboard/applications?${current.toString()}`);
  };

  const updateQuery = (key: string, value: string) => {
    const current = new URLSearchParams(searchParams.toString());

    if (!value || value === 'all') {
      current.delete(key);
    }
    else {
      current.set(key, value);
    }

    router.push(`/dashboard/applications?${current.toString()}`);
  }

  // update query params 400ms after user stop typing
  useEffect(() => {
    const delayBounce = setTimeout(() => {
      updateQuery('q', search);
    }, 400);

    return () => clearTimeout(delayBounce);
  }, [search]);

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
      </div>

      <div className="flex gap-3">
        <CustomSelect
          id="sort-applications"
          placeholder="Sort by"
          options={sortOptions}
          value={activeSort}
          onChange={updateSort}
          leftIcon={FiArrowDown}
        />

        <div className="">
          <button
            onClick={() => {
              router.push(`/dashboard/applications`);
            }}
            className="rounded-lg border border-black/10 bg-transparent px-4 py-2.5 text-sm font-medium text-neutral-600 hover:text-white hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 dark:hover:bg-white/10 dark:text-neutral-300 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
