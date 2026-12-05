import type { ReactNode } from "react";
import {
  Info,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  Bell,
  BookOpen,
} from "lucide-react";

type Variant = "info" | "warning" | "success" | "tip" | "note" | "callout";

interface AdmonitionProps {
  title?: string;
  children: ReactNode;
}

const config: Record<
  Variant,
  {
    icon: ReactNode;
    defaultTitle: string;
    containerClass: string;
    titleClass: string;
  }
> = {
  info: {
    icon: <Info className="h-4 w-4 shrink-0" />,
    defaultTitle: "Note",
    containerClass:
      "border-l-blue-500 bg-blue-50/75 border-blue-200/70 dark:bg-blue-950/30 dark:border-blue-800/40 dark:border-l-blue-400",
    titleClass: "text-blue-700 dark:text-blue-300",
  },
  warning: {
    icon: <AlertTriangle className="h-4 w-4 shrink-0" />,
    defaultTitle: "Common Mistake / Warning",
    containerClass:
      "border-l-amber-500 bg-amber-50/80 border-amber-200/70 dark:bg-amber-950/30 dark:border-amber-800/40 dark:border-l-amber-400",
    titleClass: "text-amber-800 dark:text-amber-300",
  },
  success: {
    icon: <CheckCircle className="h-4 w-4 shrink-0" />,
    defaultTitle: "Key Takeaway",
    containerClass:
      "border-l-emerald-500 bg-emerald-50/75 border-emerald-200/70 dark:bg-emerald-950/30 dark:border-emerald-800/40 dark:border-l-emerald-400",
    titleClass: "text-emerald-800 dark:text-emerald-300",
  },
  tip: {
    icon: <Lightbulb className="h-4 w-4 shrink-0" />,
    defaultTitle: "Study Tip",
    containerClass:
      "border-l-teal-500 bg-teal-50/75 border-teal-200/70 dark:bg-teal-950/30 dark:border-teal-800/40 dark:border-l-teal-400",
    titleClass: "text-teal-800 dark:text-teal-300",
  },
  note: {
    icon: <BookOpen className="h-4 w-4 shrink-0" />,
    defaultTitle: "Syllabus Note",
    containerClass:
      "border-l-[var(--blog-accent)] bg-[var(--blog-accent-tint)] border-[var(--blog-border)]",
    titleClass: "text-[var(--blog-accent)]",
  },
  callout: {
    icon: <Bell className="h-4 w-4 shrink-0" />,
    defaultTitle: "Important",
    containerClass:
      "border-l-indigo-500 bg-indigo-50/75 border-indigo-200/70 dark:bg-indigo-950/30 dark:border-indigo-800/40 dark:border-l-indigo-400",
    titleClass: "text-indigo-700 dark:text-indigo-300",
  },
};

function Admonition({ variant, title, children }: AdmonitionProps & { variant: Variant }) {
  const c = config[variant];
  const isAlert = variant === "warning" || variant === "callout";

  return (
    <aside
      role="note"
      aria-live={isAlert ? "polite" : undefined}
      className={`not-prose my-6 rounded-r-xl border border-l-4 px-5 py-4 shadow-2xs ${c.containerClass}`}
    >
      <div
        className={`mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${c.titleClass}`}
      >
        <span aria-hidden="true">{c.icon}</span>
        <span>{title ?? c.defaultTitle}</span>
      </div>
      <div className="text-[0.9375rem] leading-relaxed text-[var(--blog-text-secondary)] [&>p]:my-2 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0 [&>ul]:my-2 [&>ul]:pl-5 [&>ul]:list-disc [&>ol]:my-2 [&>ol]:pl-5 [&>ol]:list-decimal">
        {children}
      </div>
    </aside>
  );
}

export function InfoBox(props: AdmonitionProps)    { return <Admonition variant="info"    {...props} />; }
export function WarningBox(props: AdmonitionProps) { return <Admonition variant="warning" {...props} />; }
export function SuccessBox(props: AdmonitionProps) { return <Admonition variant="success" {...props} />; }
export function TipBox(props: AdmonitionProps)     { return <Admonition variant="tip"     {...props} />; }
export function Notes(props: AdmonitionProps)      { return <Admonition variant="note"    {...props} />; }
export function Callout(props: AdmonitionProps)    { return <Admonition variant="callout" {...props} />; }
