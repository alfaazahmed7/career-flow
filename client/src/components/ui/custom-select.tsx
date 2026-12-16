"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { IconType } from "react-icons";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import { ApplicationOption } from "@/components/dashboard/applications/new/application-options";

type CustomSelectProps = {
  id: string;
  label?: string;
  placeholder: string;
  options: ApplicationOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  leftIcon?: IconType;
};

export function CustomSelect({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  error,
  leftIcon: LeftIcon,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleToggle = () => setOpen((prev) => !prev);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setOpen(false);
  };

  return (
    <div>
      {label ? (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
          {label}
        </label>
      ) : (
        <label htmlFor={id} className="sr-only">
          {placeholder}
        </label>
      )}
      <div ref={wrapperRef} className="relative">
        <button
          id={id}
          type="button"
          onClick={handleToggle}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-invalid={error ? "true" : "false"}
          className={`flex w-full items-center justify-between gap-2 rounded-xl border bg-transparent px-4 py-2.5 text-left text-sm shadow-sm transition-colors hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/10 dark:hover:bg-white/5 ${error ? "border-red-500" : "border-black/10"
            }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            {LeftIcon && !selected && (
              <LeftIcon className="h-4 w-4 shrink-0 text-neutral-400" />
            )}
            {selected ? (
              <>
                {selected.icon ? (
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                    <selected.icon className="h-4 w-4" />
                  </span>
                ) : selected.dotClass ? (
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${selected.dotClass}`} />
                ) : null}
                <span className="truncate">{selected.label}</span>
              </>
            ) : (
              <span className="truncate text-neutral-400">{placeholder}</span>
            )}
          </span>
          <FiChevronDown
            className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        <AnimatePresence>
          {open && (
            <motion.ul
              role="listbox"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-black/10 bg-white p-1.5 shadow-xl shadow-black/10 dark:border-white/10 dark:bg-[#1a1f29] dark:shadow-black/40"
            >
              {options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={isSelected}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${isSelected ? "bg-indigo-600/10" : ""
                      }`}
                    onClick={() => handleSelect(option.value)}
                  >
                    {option.icon ? (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                        <option.icon className="h-4 w-4" />
                      </span>
                    ) : option.dotClass ? (
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${option.dotClass}`} />
                    ) : null}
                    <span className="flex-1 truncate">{option.label}</span>
                    {isSelected && (
                      <FiCheck className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                    )}
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-600 dark:text-red-400" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

