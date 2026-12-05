"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  Compass,
  FileText,
  GraduationCap,
  PenTool,
  Sparkles,
} from "lucide-react";

interface PostCoverImageProps {
  src?: string | null;
  alt: string;
  categorySlug: string;
  categoryLabel: string;
  categoryAccent: string;
  examType?: string | null;
  readingTime?: number;
  priority?: boolean;
  sizes?: string;
  variant?: "card" | "hero";
}

function getCategoryGlyph(categorySlug: string) {
  if (categorySlug.includes("essay") || categorySlug.includes("story")) {
    return PenTool;
  }
  if (
    categorySlug.includes("see") ||
    categorySlug.includes("ble") ||
    categorySlug.includes("ioe") ||
    categorySlug.includes("class")
  ) {
    return GraduationCap;
  }
  if (categorySlug.includes("blog") || categorySlug.includes("tech")) {
    return Compass;
  }
  if (categorySlug.includes("question") || categorySlug.includes("paper")) {
    return FileText;
  }
  return BookOpen;
}

export function PostCoverImage({
  src,
  alt,
  categorySlug,
  categoryLabel,
  categoryAccent,
  examType,
  readingTime,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  variant = "card",
}: PostCoverImageProps) {
  const [hasError, setHasError] = useState(false);
  const trimmedSrc = src?.trim() || "";
  const showImage = Boolean(trimmedSrc) && !hasError;
  const Glyph = getCategoryGlyph(categorySlug);

  if (showImage) {
    return (
      <Image
        src={trimmedSrc}
        alt={alt}
        fill
        priority={priority}
        onError={() => setHasError(true)}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes={sizes}
      />
    );
  }

  return (
    <div
      className="relative flex h-full w-full select-none flex-col items-center justify-center overflow-hidden px-5 text-center"
      style={{
        backgroundImage: `radial-gradient(circle at 85% 18%, color-mix(in srgb, ${categoryAccent} 22%, transparent), transparent 55%), radial-gradient(circle at 12% 85%, color-mix(in srgb, ${categoryAccent} 14%, transparent), transparent 50%), linear-gradient(135deg, color-mix(in srgb, ${categoryAccent} 10%, var(--blog-surface2)), var(--blog-surface))`,
      }}
      aria-hidden="true"
    >
      {/* Subtle blueprint dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
        style={{
          backgroundImage: `radial-gradient(${categoryAccent} 0.75px, transparent 0.75px)`,
          backgroundSize: "16px 16px",
        }}
      />

      {/* Editorial notebook badge frame */}
      <div className="relative z-10 flex flex-col items-center gap-2.5">
        <div
          className={`flex items-center justify-center rounded-2xl border shadow-2xs transition-transform duration-300 group-hover:scale-105 ${
            variant === "hero" ? "h-16 w-16" : "h-12 w-12"
          }`}
          style={{
            backgroundColor: `color-mix(in srgb, ${categoryAccent} 14%, var(--blog-surface))`,
            borderColor: `color-mix(in srgb, ${categoryAccent} 30%, var(--blog-border))`,
            color: categoryAccent,
          }}
        >
          <Glyph className={variant === "hero" ? "h-7 w-7" : "h-5 w-5"} />
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-[var(--blog-border)] bg-[var(--blog-surface)]/85 px-3 py-1 backdrop-blur-xs">
          <Sparkles
            className="h-3 w-3 shrink-0"
            style={{ color: categoryAccent }}
          />
          <span className="text-[11px] font-semibold tracking-wide text-[var(--blog-text-secondary)]">
            {examType ? `${examType} · ${categoryLabel}` : categoryLabel}
          </span>
          {readingTime && readingTime > 0 ? (
            <span className="text-[11px] text-[var(--blog-text-muted)]">
              · {readingTime}m
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
