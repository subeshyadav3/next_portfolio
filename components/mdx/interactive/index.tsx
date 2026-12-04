"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Accordion                                                                 */
/* -------------------------------------------------------------------------- */

export interface AccordionItem {
  title: string;
  body: ReactNode;
}

interface AccordionProps {
  items?: AccordionItem[];
  title?: string;
  children?: ReactNode;
  defaultOpen?: number;
}

export function Accordion(props: AccordionProps) {
  const { defaultOpen } = props;
  const items: AccordionItem[] = props.items
    ? props.items
    : props.children !== undefined
      ? [{ title: props.title ?? "", body: props.children }]
      : [];

  const [open, setOpen] = useState<number | null>(defaultOpen ?? null);
  if (items.length === 0) return null;

  return (
    <div className="my-6 divide-y divide-[var(--blog-border)] rounded-lg border border-[var(--blog-border)] not-prose overflow-hidden">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-[0.9375rem] font-medium text-[var(--blog-text)] hover:bg-[var(--blog-bg)] dark:hover:bg-[var(--blog-surface)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blog-accent)]"
              aria-expanded={isOpen}
            >
              <span>{it.title}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--blog-text-muted)] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <div className="px-4 pb-4 pt-1 text-[0.9375rem] leading-relaxed text-[var(--blog-text-secondary)]">
                {it.body}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  FAQ — semantic + FAQPage JSON-LD schema                                   */
/* -------------------------------------------------------------------------- */

interface FaqItem {
  question: string;
  answer: ReactNode;
}

interface FAQProps {
  items?: FaqItem[];
  children?: ReactNode;
}

export function FAQ({ items, children }: FAQProps) {
  const faqItems = items ?? (children ? parseFaqItems(children) : []);
  const [open, setOpen] = useState<number | null>(0);

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stringifyAnswer(it.answer),
      },
    })),
  };
  if (faqItems.length === 0) return null;
  return (
    <div className="my-6 not-prose">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <dl className="divide-y divide-[var(--blog-border)] overflow-hidden rounded-lg border border-[var(--blog-border)]">
        {faqItems.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={i}>
              <dt>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-[0.9375rem] font-semibold text-[var(--blog-text)] transition-colors hover:bg-[var(--blog-bg)] dark:hover:bg-[var(--blog-surface)] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blog-accent)]"
                >
                  <span>{it.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--blog-text-muted)] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </dt>
              {isOpen && (
                <dd
                  id={`faq-answer-${i}`}
                  className="px-4 pb-4 pt-1 text-[0.9375rem] leading-relaxed text-[var(--blog-text-secondary)]"
                >
                  {it.answer}
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </div>
  );
}

function stringifyAnswer(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(stringifyAnswer).join(" ");
  if (node && typeof node === "object" && "props" in node) {
    return stringifyAnswer((node as { props: { children: ReactNode } }).props.children);
  }
  return "";
}

function stringifyChildren(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(stringifyChildren).join("");
  if (node && typeof node === "object" && "type" in node && "props" in node) {
    const el = node as { type: unknown; props: { children?: ReactNode } };
    const inner = stringifyChildren(el.props?.children);
    const tag = typeof el.type === "string" ? el.type : "";
    if (tag === "br") return "\n";
    if (["p", "div", "li", "h2", "h3", "h4", "blockquote"].includes(tag)) {
      return `${inner}\n`;
    }
    return inner;
  }
  return "";
}

function parseFaqItems(children: ReactNode): FaqItem[] {
  const text = stringifyChildren(children).replace(/\r\n/g, "\n").trim();
  if (!text) return [];

  const items: FaqItem[] = [];
  // Matches both raw markdown (**Question**: / **Answer**:) and compiled MDX
  // where **Question** has been rendered as <strong>Question</strong>.
  const qaRegex =
    /(?:^|\n)\s*(?:\*\*)?(?:Question|Q)\s*\d*(?:\*\*)?\s*:\s*([\s\S]*?)\n?\s*(?:\*\*)?(?:Answer|A)(?:\*\*)?\s*:\s*([\s\S]*?)(?=\n\s*(?:\*\*)?(?:Question|Q)\s*\d*(?:\*\*)?\s*:|$)/gi;
  let match;
  while ((match = qaRegex.exec(text)) !== null) {
    const question = match[1].replace(/\*\*/g, "").trim();
    const answer = match[2].trim();
    if (question && answer) {
      items.push({ question, answer });
    }
  }
  return items;
}

/* -------------------------------------------------------------------------- */
/*  Mermaid — lazy-loaded (the lib is heavy)                                  */
/* -------------------------------------------------------------------------- */

import dynamic from "next/dynamic";

export const Mermaid = dynamic(
  () => import("./mermaid-client").then((m) => m.MermaidClient),
  { ssr: false, loading: () => <div className="my-6 rounded bg-[var(--blog-surface)] p-4 text-sm text-[var(--blog-text-muted)]">Rendering diagram…</div> }
);
