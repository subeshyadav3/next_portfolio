"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "./projectcard";
import projectsData from "./projectsData";
import {
  ExternalLink,
  Github,
  ChevronDown,
  ChevronUp,
  Terminal,
  Lock,
  ArrowRight,
} from "lucide-react";
import {
  prefersReducedMotion,
  registerScrollBatch,
} from "@/lib/animations/scroll-reveal";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showMore, setShowMore] = useState(false);
  const [featuredImgIdx, setFeaturedImgIdx] = useState(0);
  const [featuredImgErr, setFeaturedImgErr] = useState(false);

  const featured = projectsData[0];
  const rest = projectsData.slice(1);
  const visibleRest = showMore ? rest : rest.slice(0, 4);
  const featuredImages = featured.photo;
  const activeFeaturedSrc = featuredImages[featuredImgIdx] ?? featuredImages[0];

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      registerScrollBatch(sectionRef.current!, ".projects-header", {
        y: 22,
        duration: 0.55,
        stagger: 0.08,
      });

      registerScrollBatch(sectionRef.current!, ".featured-content", {
        x: -22,
        y: 18,
        duration: 0.65,
      });

      registerScrollBatch(sectionRef.current!, ".featured-media", {
        x: 22,
        y: 18,
        scale: 0.96,
        duration: 0.7,
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          ".featured-parallax",
          { y: -10 },
          {
            y: 10,
            ease: "none",
            scrollTrigger: {
              trigger: ".featured-project",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      registerScrollBatch(sectionRef.current!, ".project-reveal", {
        y: 28,
        scale: 0.97,
        duration: 0.6,
        stagger: 0.1,
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [showMore]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="px-4 sm:px-6 md:px-16 py-14 sm:py-20 lg:py-24 relative"
    >
      <div className="max-w-[1040px] mx-auto w-full relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-10">
          <div>
            <p className="projects-header mono text-xs text-orange uppercase tracking-widest mb-2.5 sm:mb-3">
              04 / selected work
            </p>
            <h2 className="projects-header text-2xl sm:text-4xl font-bold text-primary tracking-tight">
              Featured Systems &amp; Projects
            </h2>
          </div>
          <a
            href="https://github.com/subeshyadav3"
            target="_blank"
            rel="noopener noreferrer"
            className="projects-header mono text-xs text-secondary hover:text-green transition-colors inline-flex items-center gap-1.5 w-fit"
          >
            <Github size={14} />
            <span>All repositories on GitHub</span>
          </a>
        </div>

        {/* Featured project with interactive screenshot switcher */}
        <div
          className="featured-project relative mb-6 sm:mb-10 rounded-2xl p-4 sm:p-8 lg:p-10 overflow-hidden group"
          style={{
            backgroundColor: "rgba(13, 17, 23, 0.82)",
            border: "1px solid var(--border)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Screenshot preview shown first on mobile */}
            <div className="featured-media order-first lg:order-last lg:col-span-6 space-y-3">
              <div
                className="overflow-hidden rounded-xl border border-white/10 bg-[#0b1017]"
                style={{ aspectRatio: "16/9" }}
              >
                {activeFeaturedSrc && !featuredImgErr ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={activeFeaturedSrc}
                    alt={`${featured.title} preview — ${
                      featured.screenLabels?.[featuredImgIdx] ??
                      featuredImgIdx + 1
                    }`}
                    width={800}
                    height={450}
                    loading="lazy"
                    onError={() => setFeaturedImgErr(true)}
                    className="featured-parallax w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <Terminal size={28} className="text-green mb-2" />
                    <span className="mono text-xs text-secondary">
                      {featured.title}
                    </span>
                  </div>
                )}
              </div>

              {featuredImages.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {featuredImages.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => {
                        setFeaturedImgErr(false);
                        setFeaturedImgIdx(i);
                      }}
                      className={`mono text-[10px] px-2.5 py-1 rounded border transition-colors shrink-0 ${
                        i === featuredImgIdx
                          ? "border-green text-green bg-green/10"
                          : "border-white/10 text-muted hover:text-primary"
                      }`}
                    >
                      {featured.screenLabels?.[i] ?? `Screen ${i + 1}`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="featured-content order-last lg:order-first lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
                <span className="inline-flex items-center gap-1.5 mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded bg-green/10 text-green border border-green/20">
                  {featured.badge ?? "Featured Case Study"}
                </span>
                {featured.isPrivate && (
                  <span className="inline-flex items-center gap-1 mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 text-secondary border border-white/10">
                    <Lock size={11} className="text-orange" />
                    Confidential
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-3xl font-bold text-primary mb-2 sm:mb-3 leading-tight">
                {featured.title}
              </h3>
              {featured.tagline && (
                <p className="mono text-xs text-green mb-3">{featured.tagline}</p>
              )}
              <p className="text-sm sm:text-base text-secondary leading-relaxed mb-5 sm:mb-6">
                {featured.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-6 sm:mb-7">
                {featured.stack.map((s) => (
                  <span
                    key={s}
                    className="skill-tag mono text-[11px] px-2.5 py-1 rounded-md text-blue"
                    style={{
                      backgroundColor: "rgba(22, 27, 34, 0.9)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {featured.projectLink && (
                  <a
                    href={featured.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow flex-1 sm:flex-none justify-center mono text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg inline-flex items-center gap-2 whitespace-nowrap"
                    style={{
                      backgroundColor: "var(--accent-green)",
                      color: "var(--bg-base)",
                      fontWeight: 600,
                    }}
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                )}
                {featured.githubLink && (
                  <a
                    href={featured.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none justify-center mono text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg inline-flex items-center gap-2 transition-colors hover:border-green whitespace-nowrap"
                    style={{
                      border: "1px solid var(--border)",
                      color: "var(--text-primary)",
                      backgroundColor: "rgba(22, 27, 34, 0.6)",
                    }}
                  >
                    <Github size={14} />
                    Source Code
                  </a>
                )}
                {featured.isPrivate && !featured.projectLink && (
                  <>
                    <span
                      className="mono text-[11px] px-3.5 py-2.5 rounded-lg inline-flex items-center gap-2 text-secondary"
                      style={{
                        backgroundColor: "rgba(22, 27, 34, 0.7)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <Lock size={13} className="text-orange shrink-0" />
                      Private Institutional Repo
                    </span>
                    <a
                      href="#experiences"
                      className="mono text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg inline-flex items-center gap-1.5 text-green hover:bg-green/10 transition-colors"
                      style={{ border: "1px solid rgba(61, 214, 140, 0.28)" }}
                    >
                      Internship Details
                      <ArrowRight size={13} />
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Remaining projects grid */}
        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {visibleRest.map((project, i) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              tagline={project.tagline}
              isPrivate={project.isPrivate}
              description={project.description}
              photo={project.photo}
              screenLabels={project.screenLabels}
              stack={project.stack}
              projectLink={project.projectLink}
              githubLink={project.githubLink}
              index={i}
            />
          ))}
        </div>

        {rest.length > 4 && (
          <button
            type="button"
            onClick={() => setShowMore(!showMore)}
            className="w-full mt-5 sm:mt-6 py-3.5 rounded-xl mono text-xs text-secondary hover:text-green transition-colors inline-flex items-center justify-center gap-2"
            style={{
              border: "1px solid var(--border)",
              backgroundColor: "rgba(13, 17, 23, 0.5)",
            }}
          >
            {showMore ? (
              <>
                <span>Show fewer projects</span>
                <ChevronUp size={14} />
              </>
            ) : (
              <>
                <span>Show {rest.length - 4} more projects</span>
                <ChevronDown size={14} />
              </>
            )}
          </button>
        )}
      </div>
    </section>
  );
}
