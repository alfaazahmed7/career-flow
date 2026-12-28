const pulse = "animate-pulse bg-black/10 dark:bg-white/10";

type NavbarUserSkeletonProps = {
  variant: "desktop" | "mobile";
};

export function NavbarUserSkeleton({ variant }: NavbarUserSkeletonProps) {
  if (variant === "mobile") {
    return (
      <div
        role="status"
        aria-label="Loading authentication"
        className="rounded-xl border border-black/10 p-3 mb-4 dark:border-white/10"
      >
        <div className="flex items-center gap-2">
          <div className={`${pulse} h-8 w-8 rounded-full`} aria-hidden="true" />
          <div className="flex-1 space-y-2">
            <div className={`${pulse} h-3 w-24 rounded-md`} aria-hidden="true" />
            <div className={`${pulse} h-2.5 w-32 rounded-md`} aria-hidden="true" />
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-1">
          <div className={`${pulse} h-8 w-full rounded-lg`} aria-hidden="true" />
          <div className={`${pulse} h-8 w-full rounded-lg`} aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label="Loading authentication"
      className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white py-1 pl-1 pr-2.5 dark:border-white/10 dark:bg-[#141922]"
    >
      <div className={`${pulse} h-8 w-8 rounded-full`} aria-hidden="true" />
      <div className={`${pulse} h-4 w-24 rounded-md`} aria-hidden="true" />
      <div className={`${pulse} h-4 w-4 rounded-sm`} aria-hidden="true" />
    </div>
  );
}