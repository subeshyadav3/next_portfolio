"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  Linkedin,
  Mail,
  ChevronDown,
  FileText,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Terminal,
} from "lucide-react";
import { prefersReducedMotion } from "@/lib/animations/scroll-reveal";

gsap.registerPlugin(ScrollTrigger);

const STACK_LAYERS = [
  {
    layer: "Frontend & UI",
    tools: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
  },
  {
    layer: "Backend & Data",
    tools: ["Node.js", "PostgreSQL", "MySQL", "Prisma ORM"],
  },
  {
    layer: "Edge & Infra",
    tools: ["Cloudflare Workers", "Neon", "OpenNext", "Git / CI"],
  },
];

const SHIPPED_SYSTEMS = [
  {
    name: "Decision Information System (DISI)",
    detail: "IOE Office of the Dean · On-Site Intern",
    href: "#experiences",
  },
  {
    name: "Transparent Nepal",
    detail: "RBAC e-governance & budget analytics",
    href: "#projects",
  },
  {
    name: "IOE Papers & Study Blog",
    detail: "80+ TU engineering PYQ banks & notes",
    href: "/ioe",
  },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        clearProps: "transform,opacity",
      })
        .from(
          ".hero-panel",
          {
            y: 26,
            opacity: 0,
            scale: 0.98,
            duration: 0.7,
            clearProps: "transform,opacity",
          },
          "-=0.45"
        )
        .from(
          ".hero-panel-item",
          {
            y: 12,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        );

      // Subtle scroll parallax on background ambient glows
      gsap.to(".hero-orb-left", {
        y: 90,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero-orb-right", {
        y: -70,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="lg:min-h-screen flex items-center px-4 sm:px-6 md:px-16 relative overflow-hidden"
    >
      {/* Subtle architectural grid glow */}
      <div className="hero-orb-left pointer-events-none absolute top-1/4 -left-32 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-green opacity-[0.04] rounded-full blur-[110px]" />
      <div className="hero-orb-right pointer-events-none absolute bottom-1/4 -right-32 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-blue opacity-[0.04] rounded-full blur-[110px]" />

      <div className="max-w-[1040px] mx-auto w-full pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column: Identity + headline + actions */}
          <div className="lg:col-span-7">
            <div className="hero-stagger flex items-start sm:items-center gap-3 mb-6 sm:mb-7">
              <Image
                src="/profile.jpg"
                alt="Portrait of Subesh Yadav"
                width={52}
                height={52}
                priority
                className="h-11 w-11 sm:h-[52px] sm:w-[52px] rounded-full object-cover border border-custom shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <div className="inline-flex items-start sm:items-center gap-2 mono text-[11px] sm:text-xs text-primary leading-snug">
                  <span className="relative flex h-2 w-2 shrink-0 mt-1 sm:mt-0">
                    <span className="absolute inset-0 rounded-full bg-green opacity-75 animate-ping" />
                    <span className="relative rounded-full h-2 w-2 bg-green" />
                  </span>
                  <span>
                    DISI Web Intern · IOE Office of the Dean (TU)
                  </span>
                </div>
                <span className="mono text-[11px] text-muted mt-0.5">
                  Pulchowk Campus · B.E. Computer Engineering
                </span>
              </div>
            </div>

            <h1 className="hero-stagger text-[2.2rem] sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight text-primary">
              Subesh Yadav
              <span className="block mt-2 text-xl sm:text-3xl lg:text-[1.95rem] font-semibold leading-snug gradient-text">
                Full-Stack TypeScript &amp; Systems Engineer
              </span>
            </h1>

            <p className="hero-stagger mt-5 sm:mt-6 text-[0.95rem] sm:text-[1.0625rem] text-secondary leading-relaxed max-w-xl">
              Building the{" "}
              <span className="text-primary font-medium">
                Decision Information System of IOE (DISI)
              </span>{" "}
              at the IOE Office of the Dean, Tribhuvan University, while shipping
              production web apps with{" "}
              <span className="text-primary font-medium">Next.js</span>,{" "}
              <span className="text-primary font-medium">Node.js</span>,{" "}
              <span className="text-primary font-medium">PostgreSQL / Prisma</span>,
              and{" "}
              <span className="text-primary font-medium">Cloudflare Workers</span>. I
              also run open{" "}
              <Link
                href="/blog"
                className="text-primary font-medium hover:text-green underline underline-offset-4 decoration-white/20 hover:decoration-green"
              >
                study notes
              </Link>{" "}
              and the{" "}
              <Link
                href="/ioe"
                className="text-primary font-medium hover:text-green underline underline-offset-4 decoration-white/20 hover:decoration-green"
              >
                IOE PYQ archive
              </Link>
              .
            </p>

            {/* Primary CTA grid optimized for both mobile (2-col) and desktop (flex row) */}
            <div className="hero-stagger grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 mt-7 sm:mt-8">
              <a
                href="#projects"
                className="btn-glow mono text-xs uppercase tracking-wider px-4 sm:px-6 py-3 inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap"
                style={{
                  backgroundColor: "var(--accent-green)",
                  color: "var(--bg-base)",
                  fontWeight: 600,
                }}
              >
                Explore Work
                <ArrowRight size={14} />
              </a>
              <a
                href="#contact"
                className="mono text-xs uppercase tracking-wider px-4 sm:px-6 py-3 inline-flex items-center justify-center gap-2 rounded-lg transition-colors duration-200 hover:border-green whitespace-nowrap"
                style={{
                  border: "1px solid var(--border)",
                  color: "var(--text-primary)",
                  backgroundColor: "rgba(22, 27, 34, 0.6)",
                }}
              >
                <Mail size={14} />
                Get in Touch
              </a>
              <a
                href="/resume_new.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 sm:col-span-1 mono text-xs uppercase tracking-wider px-4 py-2.5 sm:py-3 inline-flex items-center justify-center gap-2 text-secondary hover:text-green transition-colors duration-200 rounded-lg border border-white/10 sm:border-transparent"
              >
                <FileText size={14} />
                View Resume
              </a>
            </div>

            <div
              className="hero-stagger flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2.5 mt-7 sm:mt-8 pt-5 sm:pt-6"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <a
                href="https://github.com/subeshyadav3"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mono text-xs text-muted hover:text-green transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/subeshyadav3"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mono text-xs text-muted hover:text-green transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 mono text-xs text-muted hover:text-green transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Blog</span>
              </Link>
              <Link
                href="/ioe"
                className="inline-flex items-center gap-1.5 mono text-xs text-muted hover:text-green transition-colors"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>IOE Archive</span>
              </Link>
            </div>
          </div>

          {/* Right column: Crisp engineering spec / shipped systems panel */}
          <div className="lg:col-span-5 hero-panel">
            <div
              className="rounded-xl overflow-hidden shadow-2xl transition-colors hover:border-green/35"
              style={{
                backgroundColor: "rgba(13, 17, 23, 0.85)",
                border: "1px solid var(--border)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{
                  backgroundColor: "rgba(22, 27, 34, 0.8)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div className="flex items-center gap-2 mono text-xs text-secondary">
                  <Terminal size={13} className="text-green" />
                  <span>subesh.stack.ts</span>
                </div>
                <span className="mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-green/10 text-green border border-green/20">
                  Active
                </span>
              </div>

              <div className="p-4 sm:p-5 space-y-4 sm:space-y-5">
                {STACK_LAYERS.map((group) => (
                  <div key={group.layer} className="hero-panel-item">
                    <p className="mono text-[10px] uppercase tracking-widest text-muted mb-2">
                      {group.layer}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.tools.map((tool) => (
                        <span
                          key={tool}
                          className="tech-tag mono text-[11px] px-2.5 py-1 rounded-md text-primary"
                          style={{
                            backgroundColor: "rgba(22, 27, 34, 0.9)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <div
                  className="pt-4 space-y-2 hero-panel-item"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <p className="mono text-[10px] uppercase tracking-widest text-muted">
                    Current &amp; Shipped Systems
                  </p>
                  {SHIPPED_SYSTEMS.map((sys) => (
                    <Link
                      key={sys.name}
                      href={sys.href}
                      className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.04] group"
                      style={{ border: "1px solid rgba(255,255,255,0.05)" }}
                    >
                      <div className="min-w-0">
                        <div className="mono text-xs font-semibold text-primary group-hover:text-green transition-colors">
                          {sys.name}
                        </div>
                        <div className="text-[11px] text-muted mt-0.5">
                          {sys.detail}
                        </div>
                      </div>
                      <ArrowRight
                        size={13}
                        className="shrink-0 text-muted group-hover:text-green group-hover:translate-x-0.5 transition-all"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="hidden lg:flex flex-col items-center gap-1 absolute bottom-8 left-1/2 -translate-x-1/2 mono text-[10px] uppercase tracking-widest text-muted hover:text-green transition-colors"
      >
        <span>scroll</span>
        <ChevronDown size={16} className="scroll-chevron" />
      </a>
    </section>
  );
}
