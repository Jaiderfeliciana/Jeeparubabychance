import type Lenis from "lenis";

/** The page's smooth scroller, shared so the full-screen video can pause it. */
let current: Lenis | null = null;

export const setSmoothScroll = (lenis: Lenis | null) => {
  current = lenis;
};
export const pauseSmoothScroll = () => current?.stop();
export const resumeSmoothScroll = () => current?.start();
