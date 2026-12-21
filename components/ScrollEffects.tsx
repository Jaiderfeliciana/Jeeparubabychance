"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import { setSmoothScroll } from "@/lib/smoothScroll";

/** Smooth scrolling and scroll animations. Does nothing for visitors who prefer reduced motion. */
export function ScrollEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const header = document.querySelector("header");
    const headerHeight = () => header?.offsetHeight ?? 0;
    const belowHeader = () => `top ${headerHeight()}`;

    const lenis = new Lenis({ lerp: 0.08 });
    setSmoothScroll(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href^="#"]');
      const id = link?.getAttribute("href") ?? "";
      const target = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -headerHeight(), duration: 1.6 });
    };
    document.addEventListener("click", onAnchorClick, true);

    const ctx = gsap.context(() => {
      // 1. Hero: the Jeep drives across the road while the photo zooms and the text lifts away.
      const jeep = document.getElementById("hero-jeep")!;
      gsap.from("#hero-copy > *", { y: 50, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out" });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#top",
            start: belowHeader,
            end: "+=120%",
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          jeep,
          { x: () => window.innerWidth * 0.62 },
          { x: () => -jeep.offsetWidth - 40, ease: "power1.in", duration: 1 },
          0,
        )
        .to("#hero-dash", { backgroundPositionX: "1300px", ease: "power1.in", duration: 1 }, 0)
        .to("#hero-bg", { scale: 1.12, ease: "none", duration: 1 }, 0)
        .to("#hero-copy", { y: -70, opacity: 0, duration: 0.5 }, 0.35);

      // 2. Fleet: slides sideways while pinned on large screens, fades in on small ones.
      const track = document.getElementById("fleet-track")!;
      if (window.innerWidth >= 900 && window.innerHeight >= 640) {
        document.documentElement.classList.add("cine-on");
        const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
        if (distance() > 0) {
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: "#fleet",
              start: belowHeader,
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      } else {
        ScrollTrigger.batch("#fleet-track > *", {
          start: "top 88%",
          once: true,
          onEnter: (cards) =>
            gsap.fromTo(
              cards,
              { y: 50, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power3.out" },
            ),
        });
      }

      // 3. Headings and blocks rise into view.
      const rise = gsap.utils.toArray<HTMLElement>("section:not(#top) h2, [data-rise]");
      gsap.set(rise, { opacity: 0, y: 50 });
      ScrollTrigger.batch(rise, {
        start: "top 88%",
        once: true,
        onEnter: (items) =>
          gsap.to(items, { y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: "power3.out", overwrite: true }),
      });

      // 4. Gentle depth on the Explore photo.
      gsap.fromTo(
        "#explore-bg",
        { yPercent: -6, scale: 1.15 },
        {
          yPercent: 6,
          scale: 1.15,
          ease: "none",
          scrollTrigger: { trigger: "#explore", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });

    return () => {
      ctx.revert();
      document.documentElement.classList.remove("cine-on");
      document.removeEventListener("click", onAnchorClick, true);
      gsap.ticker.remove(tick);
      setSmoothScroll(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
