"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Code2, Cpu, Database, Layers } from "lucide-react";
import CountUp from "../animations/CountUp";
import projectsData from "../projects/projectsData";
import {
  prefersReducedMotion,
  registerScrollBatch,
} from "@/lib/animations/scroll-reveal";

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const projectCount = projectsData.length;

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      registerScrollBatch(sectionRef.current!, ".stat-cell", {
        y: 22,
        scale: 0.96,
        duration: 0.55,
        stagger: 0.08,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    {
      icon: Code2,
      label: "Systems Built",
      value: (
        <>
          <CountUp to={projectCount} />
          <span className="text-base sm:text-lg text-muted">+</span>
        </>
      ),
      detail: "Full-stack & ML apps",
    },
    {
      icon: Layers,
      label: "IOE Study Hubs",
      value: (
        <>
          <CountUp to={80} />
          <span className="text-base sm:text-lg text-muted">+</span>
        </>
      ),
      detail: "Chapter-wise TU PYQs",
    },
    {
      icon: Cpu,
      label: "Core Stack",
      value: <span className="text-primary text-lg sm:text-2xl">TypeScript</span>,
      detail: "Next.js & Node.js",
    },
    {
      icon: Database,
      label: "Data Layer",
      value: <span className="text-primary text-lg sm:text-2xl">Postgres</span>,
      detail: "Prisma, MySQL & Mongo",
    },
  ];

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="py-6 sm:py-10 px-4 sm:px-6 md:px-16 relative"
    >
      <div className="max-w-[1040px] mx-auto w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="stat-cell stat-card rounded-xl p-4 sm:p-6 flex flex-col justify-between min-w-0"
                style={{
                  backgroundColor: "rgba(13, 17, 23, 0.72)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
                  <span className="mono text-[10px] sm:text-[11px] uppercase tracking-wider text-muted truncate">
                    {stat.label}
                  </span>
                  <Icon size={15} className="text-green shrink-0" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold mono text-primary leading-none">
                  {stat.value}
                </div>
                <p className="text-[11px] sm:text-xs text-secondary mt-2 truncate">
                  {stat.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
