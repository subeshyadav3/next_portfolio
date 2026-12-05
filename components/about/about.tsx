"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ArrowUpRight, Database, Globe, Server } from "lucide-react";
import {
  prefersReducedMotion,
  registerScrollBatch,
} from "@/lib/animations/scroll-reveal";

const PILLARS = [
  {
    shortLabel: "Frontend",
    icon: Globe,
    title: "Frontend & UX Systems",
    description:
      "Accessible React 19 & Next.js interfaces, App Router RSC, Tailwind design systems, and Core Web Vitals tuning.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    shortLabel: "APIs & Auth",
    icon: Server,
    title: "APIs, Auth & Workflows",
    description:
      "Multi-role RBAC systems, REST & server action backends, JWT/NextAuth sessions, and automated document pipelines.",
    tags: ["Node.js", "Express", "NextAuth", "Zod"],
  },
  {
    shortLabel: "Data & Edge",
    icon: Database,
    title: "Databases & Edge Runtime",
    description:
      "Relational schema modeling with PostgreSQL, MySQL & Prisma, full-text search, Neon serverless, and Cloudflare Workers.",
    tags: ["PostgreSQL", "MySQL", "Prisma", "Cloudflare Workers"],
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePillar, setActivePillar] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      registerScrollBatch(sectionRef.current!, ".about-reveal", {
        y: 22,
        scale: 0.99,
        duration: 0.6,
        stagger: 0.08,
      });

      registerScrollBatch(sectionRef.current!, ".about-portrait", {
        x: 24,
        y: 18,
        scale: 0.96,
        duration: 0.7,
      });

      registerScrollBatch(sectionRef.current!, ".pillar-card", {
        y: 26,
        scale: 0.97,
        duration: 0.65,
        stagger: 0.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentPillar = PILLARS[activePillar] ?? PILLARS[0];
  const ActivePillarIcon = currentPillar.icon;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="px-4 sm:px-6 md:px-16 py-12 sm:py-20 lg:py-24 relative"
    >
      <div className="max-w-[1040px] mx-auto w-full relative z-10">
        {/* Compact visual identity card on mobile (< lg) instead of stacked prose */}
        <div
          className="about-reveal lg:hidden mb-6 rounded-2xl p-4 flex items-center gap-3.5 glass-card"
          style={{
            backgroundColor: "rgba(13, 17, 23, 0.8)",
            border: "1px solid var(--border)",
          }}
        >
          <Image
            src="/profile.jpg"
            alt="Subesh Yadav"
            width={64}
            height={64}
            className="h-16 w-16 rounded-xl object-cover border border-white/10 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-primary">
                Subesh Yadav
              </span>
              <span className="mono text-[10px] text-green px-2 py-0.5 rounded bg-green/10 border border-green/20 shrink-0">
                DISI Intern
              </span>
            </div>
            <p className="text-xs text-secondary mt-0.5 leading-snug">
              3rd-year Computer Engineering · Pulchowk Campus, IOE (TU)
            </p>
            <div className="mt-2 flex items-center gap-3 mono text-[10px]">
              <a href="#experiences" className="text-green inline-flex items-center gap-1">
                <span>Role</span>
                <ArrowUpRight size={11} />
              </a>
              <Link href="/ioe" className="text-blue inline-flex items-center gap-1">
                <span>IOE Hub</span>
                <ArrowUpRight size={11} />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: bio + current focus */}
          <div className="lg:col-span-7">
            <p className="about-reveal mono text-xs text-orange uppercase tracking-widest mb-2 sm:mb-3">
              01 / engineering profile
            </p>
            <h2 className="about-reveal text-2xl sm:text-4xl font-bold text-primary tracking-tight mb-3.5 sm:mb-6 leading-tight">
              End-to-end product engineering, from schema to edge.
            </h2>

            {/* Concise 2-line pitch on mobile, fuller story on tablet/desktop */}
            <p className="about-reveal sm:hidden text-sm text-secondary leading-relaxed">
              Full-stack builder focused on relational SQL modeling, REST APIs,
              role-based workflows, and fast React/Next.js interfaces—currently
              developing{" "}
              <span className="text-primary font-medium">
                DISI at the IOE Office of the Dean
              </span>
              .
            </p>

            <div className="about-reveal hidden sm:block space-y-4 text-base text-secondary leading-relaxed">
              <p>
                I&apos;m a third-year Computer Engineering student at{" "}
                <span className="text-primary font-medium">
                  Pulchowk Campus, Institute of Engineering (IOE, TU)
                </span>{" "}
                and currently a{" "}
                <span className="text-primary font-medium">
                  Web Development Intern at the IOE Office of the Dean
                </span>
                , building the{" "}
                <span className="text-primary font-medium">
                  Decision Information System of IOE (DISI)
                </span>
                .
              </p>
              <p>
                Day-to-day, I focus on frontend and backend architecture,
                relational database design, REST APIs, and end-to-end
                testing—turning institutional workflows into maintainable
                production software.
              </p>
            </div>

            <div className="about-reveal hidden sm:flex flex-wrap mt-7 gap-3">
              <a
                href="#experiences"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg mono text-xs transition-colors hover:border-green"
                style={{
                  backgroundColor: "rgba(22, 27, 34, 0.85)",
                  border: "1px solid rgba(61, 214, 140, 0.25)",
                  color: "var(--text-primary)",
                }}
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inset-0 rounded-full bg-green opacity-75 animate-ping" />
                  <span className="relative rounded-full h-2 w-2 bg-green" />
                </span>
                <span className="text-muted">DISI Intern ·</span>
                <span className="font-medium">IOE Office of the Dean</span>
                <ArrowUpRight size={13} className="text-green shrink-0" />
              </a>

              <Link
                href="/ioe"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg mono text-xs text-secondary hover:text-green transition-colors"
                style={{
                  backgroundColor: "rgba(22, 27, 34, 0.5)",
                  border: "1px solid var(--border)",
                }}
              >
                <span>Explore IOE Study Hub</span>
                <ArrowUpRight size={13} className="shrink-0" />
              </Link>
            </div>
          </div>

          {/* Right column: Desktop framed portrait (preserved for web) */}
          <div className="about-portrait hidden lg:flex lg:col-span-5 justify-end">
            <div
              className="relative rounded-2xl p-3 w-full max-w-[340px] glass-card transition-colors"
              style={{
                backgroundColor: "rgba(13, 17, 23, 0.78)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src="/profile.jpg"
                  alt="Subesh Yadav — Full-Stack Developer"
                  width={340}
                  height={340}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2.5 px-1 flex items-center justify-between mono text-[11px] text-muted">
                <span>@subeshyadav3</span>
                <span className="text-green">Pulchowk · BCT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering Pillars: Interactive matrix on mobile (< md), 3-column grid on desktop */}
        <div id="tech" className="mt-7 md:mt-14">
          <div className="md:hidden">
            <div className="about-reveal grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/10 mb-3">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = activePillar === idx;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg mono text-[11px] font-medium transition-all ${
                      isSelected
                        ? "bg-green/15 text-green border border-green/30"
                        : "text-muted hover:text-primary border border-transparent"
                    }`}
                  >
                    <Icon size={13} />
                    <span>{pillar.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="about-reveal rounded-xl p-4"
              style={{
                backgroundColor: "rgba(13, 17, 23, 0.72)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="inline-flex p-1.5 rounded-lg bg-green/10 text-green">
                  <ActivePillarIcon size={16} />
                </span>
                <h3 className="text-sm font-semibold text-primary">
                  {currentPillar.title}
                </h3>
              </div>
              <p className="text-xs text-secondary leading-relaxed mb-3">
                {currentPillar.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {currentPillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="mono text-[11px] px-2.5 py-0.5 rounded text-blue"
                    style={{
                      backgroundColor: "rgba(22, 27, 34, 0.9)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:grid grid-cols-3 gap-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="pillar-card experience-card rounded-xl p-6"
                  style={{
                    backgroundColor: "rgba(13, 17, 23, 0.68)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="inline-flex p-2.5 rounded-lg bg-green/10 text-green mb-4">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-base font-semibold text-primary mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-secondary leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="skill-tag mono text-[11px] px-2 py-0.5 rounded text-blue"
                        style={{
                          backgroundColor: "rgba(22, 27, 34, 0.9)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
