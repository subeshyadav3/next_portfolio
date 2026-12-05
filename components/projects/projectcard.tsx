"use client";
import { useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Lock,
  Terminal,
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiPrisma,
  SiPostgresql,
  SiPython,
  SiPandas,
  SiStreamlit,
  SiClerk,
  SiGreensock,
  SiOpenaigym,
  SiVercel,
  SiShadcnui,
} from "react-icons/si";

interface ProjectCardProps {
  title: string;
  tagline?: string;
  isPrivate?: boolean;
  description: string;
  photo: string[];
  screenLabels?: string[];
  stack: string[];
  projectLink?: string;
  githubLink?: string;
  index: number;
}

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>
> = {
  React: SiReact,
  "React 18": SiReact,
  "React 19": SiReact,
  "Next.js": SiNextdotjs,
  NodeJS: SiNodedotjs,
  "Node.js": SiNodedotjs,
  TypeScript: SiTypescript,
  Tailwind: SiTailwindcss,
  "Tailwind CSS": SiTailwindcss,
  MongoDB: SiMongodb,
  ExpressJS: SiExpress,
  Express: SiExpress,
  Prisma: SiPrisma,
  PostgreSQL: SiPostgresql,
  Python: SiPython,
  Pandas: SiPandas,
  Streamlit: SiStreamlit,
  Clerk: SiClerk,
  OpenAI: SiOpenaigym,
  GSAP: SiGreensock,
  Vercel: SiVercel,
  ShadCn: SiShadcnui,
  "Shadcn UI": SiShadcnui,
  NextAuth: SiShadcnui,
};

function ProjectPlaceholder({
  title,
  tagline,
  stack,
  index,
}: {
  title: string;
  tagline?: string;
  stack: string[];
  index: number;
}) {
  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-5 overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 80% 20%, rgba(61,214,140,0.12), transparent 55%), linear-gradient(135deg, #0b1017 0%, #111926 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-black/60 text-green border border-green/25">
          <Terminal size={11} />
          System {String(index + 2).padStart(2, "0")}
        </span>
        {tagline && (
          <span className="mono text-[10px] text-muted truncate">{tagline}</span>
        )}
      </div>

      <div className="relative z-10 my-auto">
        <div className="mono text-sm sm:text-base font-semibold text-primary line-clamp-2">
          {title}
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="mono text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-secondary border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-1.5 mono text-[10px] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-green" />
        <span>Architecture Preview · Source Available</span>
      </div>
    </div>
  );
}

export default function ProjectCard({
  title,
  tagline,
  isPrivate,
  description,
  photo,
  screenLabels,
  stack,
  projectLink,
  githubLink,
  index,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  const safeIdx = photo.length > 0 ? imgIdx % photo.length : 0;
  const coverSrc = photo[safeIdx];
  const hasImage = Boolean(coverSrc) && !imgError;

  const stepPhoto = (delta: number) => {
    if (photo.length <= 1) return;
    setImgError(false);
    setImgIdx((prev) => (prev + delta + photo.length) % photo.length);
  };

  return (
    <article
      className="project-reveal project-card group flex flex-col rounded-xl overflow-hidden"
      style={{
        backgroundColor: "rgba(13, 17, 23, 0.78)",
        border: "1px solid var(--border)",
      }}
    >
      <div
        className="relative w-full overflow-hidden border-b border-white/10"
        style={{ aspectRatio: "16/9" }}
      >
        {hasImage ? (
          <>
            <Image
              src={coverSrc}
              alt={`${title}${screenLabels?.[safeIdx] ? ` — ${screenLabels[safeIdx]}` : ""}`}
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              onError={() => setImgError(true)}
            />
            <span className="absolute top-3 left-3 mono text-[10px] px-2 py-0.5 rounded bg-black/75 text-secondary border border-white/15 backdrop-blur-xs">
              {String(index + 2).padStart(2, "0")}
              {screenLabels?.[safeIdx] ? ` · ${screenLabels[safeIdx]}` : ""}
            </span>

            {photo.length > 1 && (
              <>
                <div className="absolute inset-y-0 left-2 right-2 flex items-center justify-between pointer-events-none">
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous screenshot"
                    className="pointer-events-auto h-7 w-7 rounded-full bg-black/70 border border-white/15 text-primary hover:border-green hover:text-green flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    aria-label="Next screenshot"
                    className="pointer-events-auto h-7 w-7 rounded-full bg-black/70 border border-white/15 text-primary hover:border-green hover:text-green flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>

                <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded-full bg-black/70 border border-white/15 backdrop-blur-xs">
                  {photo.map((p, i) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setImgError(false);
                        setImgIdx(i);
                      }}
                      aria-label={screenLabels?.[i] ?? `View screen ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === safeIdx ? "w-4 bg-green" : "w-1.5 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <ProjectPlaceholder
            title={title}
            tagline={tagline}
            stack={stack}
            index={index}
          />
        )}
      </div>

      <div className="flex-1 flex flex-col p-4 sm:p-6">
        {tagline && hasImage && (
          <span className="mono text-[10px] uppercase tracking-wider text-green mb-1.5">
            {tagline}
          </span>
        )}
        <h3 className="text-base sm:text-lg font-semibold text-primary leading-snug group-hover:text-green transition-colors">
          {title}
        </h3>

        <p className="mt-2.5 text-sm text-secondary leading-relaxed flex-1">
          {expanded || description.length <= 145
            ? description
            : `${description.slice(0, 145)}...`}
          {description.length > 145 && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="ml-1.5 mono text-[11px] text-blue hover:underline"
            >
              {expanded ? "less" : "more"}
            </button>
          )}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((s) => {
            const Icon = iconMap[s];
            return (
              <span
                key={s}
                className="inline-flex items-center gap-1.5 mono text-[11px] px-2 py-0.5 rounded text-secondary"
                style={{
                  backgroundColor: "rgba(22, 27, 34, 0.9)",
                  border: "1px solid var(--border)",
                }}
              >
                {Icon && <Icon size={11} className="text-blue" />}
                {s}
              </span>
            );
          })}
        </div>

        <div
          className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 flex items-center gap-2.5 sm:gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          {projectLink && (
            <a
              href={projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none justify-center mono text-[11px] uppercase tracking-wider px-3.5 py-2 sm:py-1.5 rounded-md inline-flex items-center gap-1.5 transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--accent-green)",
                color: "var(--bg-base)",
                fontWeight: 600,
              }}
            >
              <ExternalLink size={12} />
              Live
            </a>
          )}
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none justify-center mono text-[11px] uppercase tracking-wider px-3.5 py-2 sm:py-1.5 rounded-md inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors"
              style={{
                border: "1px solid var(--border)",
              }}
            >
              <Github size={12} />
              Code
            </a>
          )}
          {isPrivate && !projectLink && !githubLink && (
            <span className="mono text-[11px] text-secondary inline-flex items-center gap-1.5">
              <Lock size={12} className="text-orange" />
              Private Institutional Project
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
