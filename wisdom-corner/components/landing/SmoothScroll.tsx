"use client";

import { useEffect, useRef, useState } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, ScrollTrigger, REDUCED } from "./gsap";

/**
 * Calm, weighted scrolling. Lenis is driven by GSAP's ticker so ScrollTrigger
 * scrubs stay perfectly in step with the scroll position.
 */
export default function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null);
  const [enabled, setEnabled] = useState(false);

  useLenis(ScrollTrigger.update);

  useEffect(() => {
    const reduced = window.matchMedia(REDUCED);
    const sync = () => setEnabled(!reduced.matches);
    sync();
    reduced.addEventListener("change", sync);

    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Web fonts change line heights; re-measure pinned sections once they land.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      reduced.removeEventListener("change", sync);
      gsap.ticker.remove(update);
    };
  }, []);

  if (!enabled) return null;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.075, anchors: { duration: 2.2 } }}
    />
  );
}
