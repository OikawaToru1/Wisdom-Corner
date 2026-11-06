import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

// Register once; every landing component imports gsap from here.
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin);

// Phones resize the viewport as the address bar shows and hides; don't let that
// re-measure every pinned section mid-scroll.
if (typeof window !== "undefined") ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, useGSAP, ScrollTrigger, SplitText };

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";
/** Tall enough to pin a full-screen scene without cutting it off (not landscape phones). */
export const TALL = "(min-height: 560px)";
