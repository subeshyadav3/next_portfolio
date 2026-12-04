"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import experienceData from "./experience-data";
import {
  prefersReducedMotion,
  registerScrollBatch,
} from "@/lib/animations/scroll-reveal";

const dateFormatOptions: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "short",
};

export default function ExperienceCards() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      registerScrollBatch(sectionRef.current!, ".exp-header", {
        y: 22,
        duration: 0.55,
        stagger: 0.08,
      });

      registerScrollBatch(sectionRef.current!, ".exp-reveal", {
        y: 28,
        scale: 0.98,
        duration: 0.65,
        stagger: 0.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="px-4 sm:px-6 md:px-16 py-14 sm:py-20 lg:py-24 relative"
    >
      <div className="max-w-[1040px] mx-auto w-full relative z-10">
        <p className="exp-header mono text-xs text-orange uppercase tracking-widest mb-2.5 sm:mb-3">
          03 / experience
        </p>
        <h2 className="exp-header text-2xl sm:text-4xl font-bold text-primary tracking-tight mb-7 sm:mb-10">
          Work &amp; Internships
        </h2>

        <div className="space-y-4">
          {experienceData.map((exp, idx) => (
            <div
              key={idx}
              className="exp-reveal experience-card rounded-xl p-4 sm:p-6"
              style={{
                backgroundColor: "rgba(13, 17, 23, 0.75)",
                border: exp.currentlyWorkHere
                  ? "1px solid rgba(61, 214, 140, 0.32)"
                  : "1px solid var(--border)",
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3.5">
                <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
                  <div
                    className="experience-logo p-2 rounded-lg shrink-0 flex items-center justify-center w-10 h-10 mt-0.5"
                    style={{
                      backgroundColor: "rgba(22, 27, 34, 0.9)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <Image
                      src={exp.logo || "/logo.svg"}
                      alt={exp.logoAlt}
                      width={24}
                      height={24}
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[0.98rem] sm:text-base font-semibold text-primary leading-snug">
                        {exp.position}
                      </h3>
                      {exp.currentlyWorkHere && (
                        <span className="inline-flex items-center gap-1.5 mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-green/10 text-green border border-green/25 shrink-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-green" />
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted mt-1 leading-snug">
                      {exp.organization}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </p>
                  </div>
                </div>

                <span className="mono text-[11px] sm:text-xs text-orange px-2.5 py-1 rounded bg-orange/5 border border-orange/15 w-fit shrink-0">
                  {new Intl.DateTimeFormat("en-US", dateFormatOptions).format(
                    exp.startDate
                  )}{" "}
                  –{" "}
                  {exp.currentlyWorkHere
                    ? "Present"
                    : exp.endDate
                      ? new Intl.DateTimeFormat("en-US", dateFormatOptions).format(
                          exp.endDate
                        )
                      : "Present"}
                </span>
              </div>

              <ul className="mt-3 sm:mt-4 space-y-2">
                {exp.summary.map((s, i) => (
                  <li
                    key={i}
                    className="text-[0.875rem] sm:text-sm text-secondary leading-relaxed flex gap-2.5"
                  >
                    <span className="text-green select-none shrink-0">▸</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>

              {exp.tags && exp.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="skill-tag mono text-[10px] px-2 py-0.5 rounded text-blue"
                      style={{
                        backgroundColor: "rgba(22, 27, 34, 0.9)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
