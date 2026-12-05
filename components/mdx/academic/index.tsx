import type { ReactNode } from "react";
import {
  GraduationCap,
  FlaskConical,
  Target,
  ListChecks,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Definition                                                                */
/* -------------------------------------------------------------------------- */

interface DefinitionProps {
  term: string;
  children: ReactNode;
}

export function Definition({ term, children }: DefinitionProps) {
  return (
    <div className="my-6 rounded-xl border border-indigo-200/75 border-l-4 border-l-indigo-500 bg-indigo-50/70 px-5 py-4 not-prose dark:border-indigo-800/40 dark:border-l-indigo-400 dark:bg-indigo-950/30">
      <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Definition</span>
      </div>
      <p className="text-[0.9375rem] text-[var(--blog-text)] leading-relaxed">
        <span className="font-semibold">{term}</span>
        <span className="mx-2 text-[var(--blog-text-muted)]">—</span>
        <span className="text-[var(--blog-text-secondary)]">{children}</span>
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Example                                                                   */
/* -------------------------------------------------------------------------- */

interface ExampleProps {
  title?: string;
  children: ReactNode;
}

export function Example({ title, children }: ExampleProps) {
  return (
    <div className="my-6 rounded-xl border border-sky-200/75 border-l-4 border-l-sky-500 bg-sky-50/70 px-5 py-4 not-prose dark:border-sky-800/40 dark:border-l-sky-400 dark:bg-sky-950/30">
      <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
        <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{title ?? "Worked Example"}</span>
      </div>
      <div className="text-[0.9375rem] leading-relaxed text-[var(--blog-text-secondary)] [&>p]:my-2 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5">
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ExamTip                                                                   */
/* -------------------------------------------------------------------------- */

export function ExamTip({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 rounded-xl border border-emerald-200/80 border-l-4 border-l-emerald-500 bg-emerald-50/75 px-5 py-4 not-prose dark:border-emerald-800/40 dark:border-l-emerald-400 dark:bg-emerald-950/30">
      <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        <Target className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Exam Strategy Tip</span>
      </div>
      <div className="text-[0.9375rem] leading-relaxed text-[var(--blog-text)] [&>p]:my-2 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul]:pl-5">
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  KeyPoints                                                                 */
/* -------------------------------------------------------------------------- */

interface KeyPointsProps {
  title?: string;
  children: ReactNode;
}

export function KeyPoints({ title, children }: KeyPointsProps) {
  return (
    <div className="my-6 rounded-xl border border-[var(--blog-border)] border-l-4 border-l-[var(--blog-accent)] bg-[var(--blog-surface)] px-5 py-4 shadow-2xs not-prose">
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--blog-accent)]">
        <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{title ?? "Key Points"}</span>
      </div>
      <div className="text-[0.9375rem] leading-relaxed text-[var(--blog-text-secondary)] [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:my-1.5 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol>li]:my-1.5">
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Quote                                                                     */
/* -------------------------------------------------------------------------- */

interface QuoteProps {
  author?: string;
  children: ReactNode;
}

export function Quote({ author, children }: QuoteProps) {
  return (
    <blockquote className="relative my-6 rounded-r-xl border-l-4 border-[var(--blog-accent)] bg-[var(--blog-surface)] px-5 py-4 not-prose shadow-2xs">
      <span
        className="absolute left-3 top-1 text-3xl leading-none text-[var(--blog-accent)] opacity-25 select-none font-serif"
        aria-hidden="true"
      >
        &ldquo;
      </span>
      <div className="pl-2 text-[0.9375rem] leading-relaxed text-[var(--blog-text-secondary)] italic [&>p]:my-1.5 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
        {children}
      </div>
      {author && (
        <footer className="mt-3 pl-2 text-xs font-medium text-[var(--blog-text-muted)] not-italic">
          — {author}
        </footer>
      )}
    </blockquote>
  );
}

/* -------------------------------------------------------------------------- */
/*  PullQuote                                                                 */
/* -------------------------------------------------------------------------- */

export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <aside className="my-8 border-y border-[var(--blog-border)] py-4 text-center text-lg font-medium italic leading-relaxed text-[var(--blog-text)] not-prose">
      {children}
    </aside>
  );
}
