import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import type { ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

function LenisScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);
    return () => window.clearTimeout(refreshTimer);
  }, []);

  return null;
}

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.06,
        smoothWheel: true,
        wheelMultiplier: 1.05,
        touchMultiplier: 1.8,
        syncTouch: false,
        anchors: { offset: -76 },
      }}
    >
      <LenisScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
