"use client";

import { ReactLenis } from "lenis/react";

export function DashboardMain({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      className="h-full min-h-0 w-full overflow-y-auto overflow-x-hidden"
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        respectReducedMotion: true,
      }}
    >
      <div className="p-4 sm:p-6 lg:p-8">
        {children}
      </div>
    </ReactLenis>
  );
}