"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import {
  prefersReducedMotion,
  registerScrollBatch,
} from "@/lib/animations/scroll-reveal";

export interface LatestPostSummary {
  slug: string;
  category: string;
  title: string;
  description: string;
  dateLabel: string;
  readingTime: number;
}

export default function LatestWritingClient({
  posts,
  ioeVisible,
}: {
  posts: LatestPostSummary[];
  ioeVisible: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      registerScrollBatch(sectionRef.current!, ".writing-header", {
        y: 22,
        duration: 0.55,
        stagger: 0.08,
      });

      registerScrollBatch(sectionRef.current!, ".writing-card", {
        y: 26,
        scale: 0.97,
        duration: 0.6,
        stagger: 0.09,
      });

      registerScrollBatch(sectionRef.current!, ".writing-banner", {
        y: 22,
        scale: 0.98,
        duration: 0.6,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="writing"
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-16"
    >
      <div className="max-w-[1040px] mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-10">
          <div>
            <p className="writing-header mono text-xs text-orange uppercase tracking-widest mb-2.5 sm:mb-3">
              05 / writing &amp; study platforms
            </p>
            <h2 className="writing-header text-2xl sm:text-4xl font-bold text-primary tracking-tight">
              Notes, Guides &amp; IOE Archive
            </h2>
          </div>
          <Link
            href="/blog"
            className="writing-header mono text-xs text-secondary hover:text-green transition-colors inline-flex items-center gap-1.5 w-fit"
          >
            <span>Browse all articles</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="writing-card experience-card group flex flex-col rounded-xl p-4 sm:p-6"
              style={{
                backgroundColor: "rgba(13, 17, 23, 0.72)",
                border: "1px solid var(--border)",
              }}
            >
              <span className="mono text-[10px] text-green uppercase tracking-widest">
                {post.category}
              </span>
              <h3 className="mt-2.5 sm:mt-3 text-base font-semibold text-primary leading-snug group-hover:text-green transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-secondary leading-relaxed line-clamp-3">
                {post.description}
              </p>
              <span className="mt-auto pt-4 mono text-[11px] text-muted">
                {post.dateLabel} · {post.readingTime} min read
              </span>
            </Link>
          ))}
        </div>

        {ioeVisible && (
          <Link
            href="/ioe"
            className="writing-banner experience-card group mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl p-4 sm:p-6"
            style={{
              backgroundColor: "rgba(61, 214, 140, 0.05)",
              border: "1px solid rgba(61, 214, 140, 0.24)",
            }}
          >
            <span
              className="p-2.5 sm:p-3 rounded-lg w-fit shrink-0"
              style={{ backgroundColor: "rgba(61, 214, 140, 0.12)" }}
            >
              <GraduationCap className="text-green" size={22} />
            </span>
            <div className="flex-1 min-w-0">
              <span className="block text-base font-semibold text-primary group-hover:text-green transition-colors">
                IOE Papers — Chapter-wise TU Engineering PYQs &amp; Syllabus Hub
              </span>
              <span className="block text-sm text-secondary mt-0.5 leading-relaxed">
                Structured past-year question banks, marking schemes, and official
                syllabi across BCT, BCE, BEX, and 9 more IOE programs.
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 mono text-xs text-green shrink-0">
              <BookOpen size={15} />
              <span>Open Hub</span>
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
