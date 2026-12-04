"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Keeps GSAP ScrollTrigger positions accurate across Next.js hydration,
 * web font loading, responsive viewport resizes, and lazy content expansion.
 */
export default function ScrollTriggerSync() {
  useEffect(() => {
    let rafId = 0;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const refresh = () => {
      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(() => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      }, 120);
    };

    refresh();

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    const mainEl = document.getElementById("main-content");
    let observer: ResizeObserver | null = null;
    if (mainEl && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(refresh);
      observer.observe(mainEl);
    }

    window.addEventListener("load", refresh);
    return () => {
      if (timerId) clearTimeout(timerId);
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("load", refresh);
    };
  }, []);

  return null;
}
