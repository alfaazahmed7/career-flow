"use client";

import { useEffect, useState } from "react";
import { FiSearch, FiArrowDown } from "react-icons/fi";
import { ApplicationOption, statusOptions } from "@/components/dashboard/applications/new/application-options";
import { useRouter, useSearchParams } from "next/navigation";
import { CustomSelect } from "@/components/ui/custom-select";

const sortOptions: ApplicationOption[] = [
  { value: "updated_at-DESC", label: "Newest first" },
  { value: "created_at-ASC", label: "Oldest first" },
  { value: "title-ASC", label: "Job title (A-Z)" },
  { value: "company_name-ASC", label: "Company (A-Z)" },
];

const statusFilterOptions: ApplicationOption[] = [
  { value: "all", label: "All statuses" },
  ...statusOptions,
];

export function ApplicationsToolbar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const activeStatus = searchParams.get('status') || '';
  const activeSort =
    searchParams.get("sort") && searchParams.get("order")
      ? `${searchParams.get("sort")}-${searchParams.get("order")}`
      : "updated_at-DESC";

  const updateSort = (value: string) => {
    const current = new URLSearchParams(searchParams.toString());

    const [sort, order] = value.split("-");

    current.set("sort", sort);
    current.set("order", order);

    router.push(`/dashboard/applications?${current.toString()}`);
  };

  const updateStatus = (value: string) => {
    const current = new URLSearchParams(searchParams.toString());

    current.delete("page");

    if (!value || value === 'all') {
      current.delete("status");
    }
    else {
      current.set("status", value);
    }

    router.push(`/dashboard/applications?${current.toString()}`);
  }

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
    <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">

      {/* Search */}
      <div className="relative w-full min-w-0 lg:max-w-sm">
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

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-[180px] shrink-0">
          <CustomSelect
            id="status-applications"
            placeholder="Filter by status"
            options={statusFilterOptions}
            value={activeStatus}
            onChange={updateStatus}
            leftIcon={FiArrowDown}
          />
        </div>

        <div className="w-[180px] shrink-0">
          <CustomSelect
            id="sort-applications"
            placeholder="Sort by"
            options={sortOptions}
            value={activeSort}
            onChange={updateSort}
            leftIcon={FiArrowDown}
          />
        </div>

        <button
          onClick={() => router.push("/dashboard/applications")}
          className="shrink-0 rounded-lg border border-black/10 px-4 py-2.5 text-sm font-medium dark:border-white/10 cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
