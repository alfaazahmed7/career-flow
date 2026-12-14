import { IconType } from "react-icons";
import {
  FiClock,
  FiWatch,
  FiBookOpen,
  FiFileText,
  FiMapPin,
  FiGlobe,
  FiShuffle,
} from "react-icons/fi";

export type ApplicationOption = {
  value: string;
  label: string;
  icon?: IconType;
  dotClass?: string;
  badgeClass?: string;
};

export const jobTypeOptions: ApplicationOption[] = [
  { value: "full_time", label: "Full-time", icon: FiClock },
  { value: "part_time", label: "Part-time", icon: FiWatch },
  { value: "internship", label: "Internship", icon: FiBookOpen },
  { value: "contract", label: "Contract", icon: FiFileText },
];

export const workplaceTypeOptions: ApplicationOption[] = [
  { value: "on_site", label: "On-site", icon: FiMapPin },
  { value: "remote", label: "Remote", icon: FiGlobe },
  { value: "hybrid", label: "Hybrid", icon: FiShuffle },
];

export const statusOptions: ApplicationOption[] = [
  {
    value: "applied",
    label: "Applied",
    dotClass: "bg-blue-500",
    badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    value: "shortlisted",
    label: "Shortlisted",
    dotClass: "bg-amber-500",
    badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    value: "interview_scheduled",
    label: "Interview Scheduled",
    dotClass: "bg-violet-500",
    badgeClass: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    value: "interview_completed",
    label: "Interview Completed",
    dotClass: "bg-indigo-500",
    badgeClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  },
  {
    value: "offered",
    label: "Offered",
    dotClass: "bg-green-500",
    badgeClass: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  {
    value: "rejected",
    label: "Rejected",
    dotClass: "bg-red-500",
    badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
];
