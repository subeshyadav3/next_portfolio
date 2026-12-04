"use client";
import { useEffect, useRef } from "react";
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
    icon: Globe,
    title: "Frontend & UX Systems",
    description:
      "Accessible React 19 & Next.js interfaces, App Router RSC, Tailwind design systems, and Core Web Vitals tuning.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "APIs, Auth & Workflows",
    description:
      "Multi-role RBAC systems, REST & server action backends, JWT/NextAuth sessions, and automated document pipelines.",
    tags: ["Node.js", "Express", "NextAuth", "Zod"],
  },
  {
    icon: Database,
    title: "Databases & Edge Runtime",
    description:
      "Relational schema modeling with PostgreSQL, MySQL & Prisma, full-text search, Neon serverless, and Cloudflare Workers.",
    tags: ["PostgreSQL", "MySQL", "Prisma", "Cloudflare Workers"],
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      registerScrollBatch(sectionRef.current!, ".about-reveal", {
        y: 24,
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
        y: 28,
        scale: 0.97,
        duration: 0.65,
        stagger: 0.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="px-4 sm:px-6 md:px-16 py-14 sm:py-20 lg:py-24 relative"
    >
      <div className="max-w-[1040px] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: bio + current focus */}
          <div className="lg:col-span-7">
            <p className="about-reveal mono text-xs text-orange uppercase tracking-widest mb-2.5 sm:mb-3">
              01 / engineering profile
            </p>
            <h2 className="about-reveal text-2xl sm:text-4xl font-bold text-primary tracking-tight mb-4 sm:mb-6 leading-tight">
              End-to-end product engineering, from schema to edge.
            </h2>

            <div className="about-reveal space-y-3.5 sm:space-y-4 text-[0.95rem] sm:text-base text-secondary leading-relaxed">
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

            <div className="about-reveal mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3">
              <a
                href="#experiences"
                className="inline-flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 rounded-lg mono text-xs transition-colors hover:border-green"
                style={{
                  backgroundColor: "rgba(22, 27, 34, 0.85)",
                  border: "1px solid rgba(61, 214, 140, 0.25)",
                  color: "var(--text-primary)",
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inset-0 rounded-full bg-green opacity-75 animate-ping" />
                    <span className="relative rounded-full h-2 w-2 bg-green" />
                  </span>
                  <span>
                    <span className="text-muted">DISI Intern · </span>
                    <span className="font-medium">IOE Office of the Dean</span>
                  </span>
                </span>
                <ArrowUpRight size={13} className="text-green shrink-0" />
              </a>

              <Link
                href="/ioe"
                className="inline-flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 rounded-lg mono text-xs text-secondary hover:text-green transition-colors"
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

          {/* Right column: clean framed portrait */}
          <div className="about-portrait lg:col-span-5 flex justify-center lg:justify-end">
            <div
              className="relative rounded-2xl p-2.5 sm:p-3 w-full max-w-[290px] sm:max-w-[340px] glass-card transition-colors"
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

        {/* 3 Engineering Pillars */}
        <div
          id="tech"
          className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5"
        >
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="pillar-card experience-card rounded-xl p-4 sm:p-6"
                style={{
                  backgroundColor: "rgba(13, 17, 23, 0.68)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="inline-flex p-2 sm:p-2.5 rounded-lg bg-green/10 text-green mb-3 sm:mb-4">
                  <Icon size={18} />
                </div>
                <h3 className="text-base font-semibold text-primary mb-1.5 sm:mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed mb-3.5 sm:mb-4">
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
    </section>
  );
}
