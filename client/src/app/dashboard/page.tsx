export default function Page() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        This section is coming soon.
      </p>
      {/* Temporary: remove later. Used to test content scrolling. */}
      <div className="mt-6 space-y-2">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg border border-black/10 bg-white/60 p-3 text-sm dark:border-white/10 dark:bg-[#151a23]"
          >
            Row {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
