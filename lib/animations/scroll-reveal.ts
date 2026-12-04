"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface RevealBatchOptions {
  /** Starting Y offset before entering */
  y?: number;
  /** Starting X offset before entering */
  x?: number;
  /** Starting scale before entering */
  scale?: number;
  /** Animation duration in seconds */
  duration?: number;
  /** Stagger between items entering in the same viewport batch */
  stagger?: number;
  /** ScrollTrigger start position */
  start?: string;
}

/**
 * Registers a ScrollTrigger.batch animation scoped inside an active gsap.context().
 * Each element animates cleanly when entering the viewport and resets when scrolled
 * completely back below the viewport so desktop rows ripple left-to-right while
 * stacked mobile cards animate individually as the user scrolls to each card.
 */
export function registerScrollBatch(
  scope: HTMLElement,
  selector: string,
  options: RevealBatchOptions = {}
) {
  const {
    y = 26,
    x = 0,
    scale = 0.98,
    duration = 0.65,
    stagger = 0.08,
    start = "top 92%",
  } = options;

  const elements = gsap.utils.toArray<HTMLElement>(
    scope.querySelectorAll(selector)
  );
  if (elements.length === 0) return;

  // Set initial hidden/offset state only for elements not already scrolled into or above view
  const hiddenElements: HTMLElement[] = [];
  for (const el of elements) {
    const rect = el.getBoundingClientRect();
    const isAlreadyInOrAboveView = rect.top < window.innerHeight * 0.92;
    if (!isAlreadyInOrAboveView) {
      hiddenElements.push(el);
    }
  }

  if (hiddenElements.length > 0) {
    gsap.set(hiddenElements, { opacity: 0, y, x, scale });
  }

  ScrollTrigger.batch(elements, {
    start,
    batchMax: 6,
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration,
        stagger,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "transform",
      });
    },
    onEnterBack: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration: Math.min(duration, 0.45),
        stagger: Math.min(stagger, 0.05),
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform",
      });
    },
    onLeaveBack: (batch) => {
      gsap.to(batch, {
        opacity: 0,
        y,
        x,
        scale,
        duration: 0.25,
        ease: "power2.in",
        overwrite: "auto",
      });
    },
  });
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
