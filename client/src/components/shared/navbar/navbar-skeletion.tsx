const pulse = "animate-pulse bg-black/10 dark:bg-white/10";

export default function NavbarSkeleton() {
    return (
        <header className="fixed top-0 inset-x-0 z-50 h-16" aria-hidden="true">
            <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                {/* Left: logo placeholder (mark + name) */}
                <div className="flex items-center gap-2">
                    <div className={`${pulse} h-8 w-8 rounded-lg`} />
                    <div className={`${pulse} h-4 w-24 rounded-md`} />
                </div>

                {/* Middle: five nav link placeholders, desktop only */}
                <div className="hidden items-center gap-6 lg:flex">
                    <div className={`${pulse} h-4 w-10 rounded-md`} />
                    <div className={`${pulse} h-4 w-16 rounded-md`} />
                    <div className={`${pulse} h-4 w-24 rounded-md`} />
                    <div className={`${pulse} h-4 w-16 rounded-md`} />
                    <div className={`${pulse} h-4 w-12 rounded-md`} />
                </div>

                {/* Right, desktop: theme toggle + user/buttons placeholder */}
                <div className="hidden items-center gap-3 lg:flex">
                    <div className={`${pulse} h-8 w-8 rounded-md`} />
                    <div className={`${pulse} h-10 w-32 rounded-full`} />
                </div>

                {/* Right, mobile: theme toggle + hamburger */}
                <div className="flex items-center gap-2 lg:hidden">
                    <div className={`${pulse} h-8 w-8 rounded-md`} />
                    <div className={`${pulse} h-8 w-8 rounded-md`} />
                </div>
            </div>
        </header>
    );
}