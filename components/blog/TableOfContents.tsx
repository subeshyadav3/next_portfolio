"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ListTree } from "lucide-react";
import { TocItem } from "@/lib/blog/types";

interface TableOfContentsProps {
  items: TocItem[];
  accentColor?: string;
  variant?: "sidebar" | "inline";
}

interface TocSection {
  id: string;
  text: string;
  children: TocItem[];
}

export function TableOfContents({
  items,
  accentColor,
  variant = "sidebar",
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const sections = useMemo<TocSection[]>(() => {
    const result: TocSection[] = [];
    let current: TocSection | null = null;
    for (const item of items) {
      if (item.level === 2) {
        current = { id: item.id, text: item.text, children: [] };
        result.push(current);
      } else if (current) {
        current.children.push(item);
      } else {
        current = { id: item.id, text: item.text, children: [] };
        result.push(current);
      }
    }
    return result;
  }, [items]);

  useEffect(() => {
    if (items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 }
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  const accent = accentColor || "var(--blog-accent)";
  const toggle = (id: string) => setExpanded((p) => ({ ...p, [id]: !p[id] }));

  // Auto-expand whichever section contains the active heading.
  const activeSectionId =
    sections.find(
      (s) => s.id === activeId || s.children.some((c) => c.id === activeId)
    )?.id ?? null;

  const tocList = (
    <ul className="space-y-1">
      {sections.map((section, sIdx) => {
        const isSectionActive =
          activeId === section.id ||
          section.children.some((c) => c.id === activeId);
        const isExpanded =
          expanded[section.id] !== undefined
            ? expanded[section.id]
            : activeSectionId === section.id || sections.length <= 6;
        const hasChildren = section.children.length > 0;

        return (
          <li key={`${section.id}-${sIdx}`}>
            <div className="flex items-start gap-1">
              <Link
                href={`#${section.id}`}
                className={`flex-1 block text-[13px] leading-snug border-l-2 pl-3 py-1.5 rounded-r-md transition-all ${
                  isSectionActive
                    ? "border-current font-semibold bg-[var(--blog-accent)]/8"
                    : "border-transparent text-[var(--blog-text-secondary)] hover:text-[var(--blog-text)] hover:border-[var(--blog-border)]"
                }`}
                style={isSectionActive ? { color: accent } : undefined}
              >
                {section.text}
              </Link>

              {hasChildren && (
                <button
                  type="button"
                  onClick={() => toggle(section.id)}
                  aria-expanded={isExpanded}
                  aria-label={`${isExpanded ? "Hide" : "Show"} ${section.children.length} subheadings`}
                  className="shrink-0 rounded p-1.5 text-[var(--blog-text-muted)] hover:bg-[var(--blog-bg)] hover:text-[var(--blog-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blog-accent)] transition-colors"
                >
                  <ChevronIcon className={isExpanded ? "rotate-180" : ""} />
                </button>
              )}
            </div>

            {hasChildren && isExpanded && (
              <ul className="mt-1 mb-1.5 ml-3 space-y-0.5 border-l border-[var(--blog-border)] pl-3">
                {section.children.map((child, cIdx) => {
                  const ca = activeId === child.id;
                  return (
                    <li key={`${child.id}-${cIdx}`}>
                      <Link
                        href={`#${child.id}`}
                        className={`block text-xs py-1 leading-snug transition-colors ${
                          ca
                            ? "font-semibold"
                            : "text-[var(--blog-text-muted)] hover:text-[var(--blog-text-secondary)]"
                        }`}
                        style={ca ? { color: accent } : undefined}
                      >
                        {child.text}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );

  if (variant === "inline") {
    return (
      <details className="lg:hidden mb-8 rounded-2xl border border-[var(--blog-border)] bg-[var(--blog-surface)] p-4 sm:p-5">
        <summary className="flex cursor-pointer items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--blog-text)] select-none list-none">
          <span className="inline-flex items-center gap-2">
            <ListTree className="h-4 w-4" style={{ color: accent }} />
            In this guide ({sections.length} sections)
          </span>
          <ChevronIcon />
        </summary>
        <nav className="mt-4 border-t border-[var(--blog-border)] pt-3" aria-label="Table of contents">
          {tocList}
        </nav>
      </details>
    );
  }

  return (
    <div
      className="self-start sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-2xl border border-[var(--blog-border)] bg-[var(--blog-surface)] p-5 shadow-2xs"
      style={{ scrollbarWidth: "thin", scrollbarColor: "var(--blog-border) transparent" }}
    >
      <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[var(--blog-border)] pb-3">
        <h2 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--blog-text-muted)]">
          <ListTree className="h-3.5 w-3.5" style={{ color: accent }} />
          On this page
        </h2>
        <span className="rounded-full bg-[var(--blog-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--blog-text-muted)]">
          {sections.length}
        </span>
      </div>
      <nav aria-label="Table of contents">{tocList}</nav>
    </div>
  );
}

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`h-3.5 w-3.5 transition-transform duration-150 ${className}`}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}
