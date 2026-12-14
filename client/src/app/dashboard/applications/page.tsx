import Link from "next/link";

export default function Page() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Applications</h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        This section is coming soon.
      </p>
      <Link href='/dashboard/applications/new'>
        <button className="btn">Create Application</button>
      </Link>
    </div>
  );
}
