"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

type LenisProviderProps = {
  children: React.ReactNode;
};

export function LenisProvider({ children }: LenisProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        syncTouch: false,
        respectReducedMotion: true,
        stopInertiaOnNavigate: true,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
