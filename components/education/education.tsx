"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { GraduationCap, BookOpen, School, BookMarked } from "lucide-react";
import {
  prefersReducedMotion,
  registerScrollBatch,
} from "@/lib/animations/scroll-reveal";

const educationData = [
  {
    period: "Jan 2024 – Jan 2028",
    degree: "B.E. in Computer Engineering",
    institution: "Pulchowk Campus, IOE (Tribhuvan University)",
    description:
      "Focusing on data structures & algorithms, database systems, computer networks, and software engineering.",
    Icon: GraduationCap,
    color: "var(--accent-green)",
  },
  {
    period: "Mar 2021 – Mar 2023",
    degree: "Higher Secondary Education (+2 Science)",
    institution: "KIST College & SS, Kathmandu",
    description:
      "Completed higher secondary education specializing in Physics, Chemistry, and Mathematics.",
    Icon: BookOpen,
    color: "var(--accent-blue)",
  },
  {
    period: "Jan 2016 – Jan 2021",
    degree: "Secondary Education (SEE)",
    institution: "Navodaya Shishu Sadan",
    description:
      "Completed secondary education with distinction in science and mathematics.",
    Icon: School,
    color: "var(--accent-purple)",
  },
  {
    period: "Foundation",
    degree: "Primary Education",
    institution: "Sagarmatha Lower Secondary School",
    description: "Built core academic foundations during primary schooling.",
    Icon: BookMarked,
    color: "var(--accent-cyan)",
  },
];

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      registerScrollBatch(sectionRef.current!, ".edu-header", {
        y: 22,
        duration: 0.55,
        stagger: 0.08,
      });

      registerScrollBatch(sectionRef.current!, ".edu-reveal", {
        y: 26,
        scale: 0.97,
        duration: 0.65,
        stagger: 0.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="px-4 sm:px-6 md:px-16 py-14 sm:py-20 lg:py-24 relative"
    >
      <div className="max-w-[1040px] mx-auto w-full relative z-10">
        <p className="edu-header mono text-xs text-orange uppercase tracking-widest mb-2.5 sm:mb-3">
          02 / education
        </p>
        <h2 className="edu-header text-2xl sm:text-4xl font-bold text-primary tracking-tight mb-7 sm:mb-10">
          Academic Background
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {educationData.map((item, idx) => (
            <div
              key={idx}
              className="edu-reveal experience-card rounded-xl p-4 sm:p-6"
              style={{
                backgroundColor: "rgba(13, 17, 23, 0.72)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span
                  className="p-2 rounded-lg"
                  style={{
                    backgroundColor: "rgba(22, 27, 34, 0.9)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <item.Icon size={16} style={{ color: item.color }} />
                </span>
                <span className="mono text-[10px] sm:text-[11px] text-orange uppercase tracking-wider">
                  {item.period}
                </span>
              </div>
              <h3 className="text-base font-semibold text-primary leading-snug">
                {item.degree}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-secondary mt-1 mb-2">
                {item.institution}
              </p>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
