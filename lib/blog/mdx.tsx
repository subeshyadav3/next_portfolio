import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import remarkMath from "remark-math";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypeExternalLinks from "rehype-external-links";

import { mdxComponents } from "@/components/blog/mdx-components";
import { TocItem } from "./types";
import { slugifyText } from "./slugs";

/* -------------------------------------------------------------------------- */
/*  Compile MDX source → React tree                                           */
/* -------------------------------------------------------------------------- */

export async function compilePostMdx(
  source: string,
  category: string
): Promise<React.ReactNode> {
  // Pre-process the source: legacy MDX/markdown mixes HTML and MDX.
  // MDX requires self-closing tags like <br />, but many existing posts
  // use HTML <br>. Normalize them so MDX can parse without choking.
  let processed = normalizeMarkdownHeadings(source);
  processed = normalizeLegacyHtml(processed);

  // Strip "## Table of Contents" section — the <TableOfContents> React
  // component already renders this, so the MDX version creates visual
  // duplication below the footer.
  processed = stripTocSection(processed);

  return (
    <MDXRemote
      source={processed}
      components={mdxComponents(category)}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm, remarkDirective, remarkMath],
          rehypePlugins: [
            [
              rehypeRaw,
              {
                // Allow MDX-specific nodes to pass through unprocessed
                passThrough: [
                  "mdxJsxFlowElement",
                  "mdxJsxTextElement",
                  "mdxFlowExpression",
                  "mdxTextExpression",
                  "mdxjsEsm",
                ],
              },
            ],
            rehypeSlug,
            [
              rehypeAutolinkHeadings,
              { behavior: "append", properties: { className: ["heading-anchor"] } },
            ],
            rehypeKatex,
            [
              rehypeExternalLinks,
              { target: "_blank", rel: ["noopener", "noreferrer", "nofollow"] },
            ],
            // NOTE: rehype-sanitize is intentionally omitted here.
            // MDX content is authored/trusted (not user input), and sanitization
            // strips HTML rendered by custom components (aside, dt, dd, footer,
            // button, dl, etc.), causing entire content blocks to disappear.
          ],
        },
        parseFrontmatter: false,
        // next-mdx-remote defaults blockJS to true, which strips `{...}` JSX
        // prop expressions (e.g. <FAQ items={[...]} /> height={900}). Content is
        // trusted/self-authored, so expressions are allowed and dangerous JS
        // calls stay blocked by CreateRemoveDangerousCallsPlugin.
        blockJS: false,
      }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Source normalization — handle legacy HTML in MDX                          */
/* -------------------------------------------------------------------------- */

/**
 * Tags that must be self-closed in MDX (and JSX). Convert <br> → <br />,
 * <hr> → <hr />, <img ...> → <img ... />. The trailing `>` becomes ` />`
 * unless it's already self-closed.
 */
const SELF_CLOSING_TAGS = new Set([
  "br",
  "hr",
  "img",
  "input",
  "meta",
  "link",
  "source",
  "track",
  "wbr",
  "col",
  "area",
  "base",
  "embed",
  "param",
]);

function normalizeLegacyHtml(src: string): string {
  // 1. <tag> → <tag /> for self-closing tags (only when not already closed)
  let out = src.replace(
    /<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^<>]*?)(\/?)>/g,
    (match, closing, tag, attrs, selfClose) => {
      const lower = tag.toLowerCase();
      if (closing) return match; // already a closing tag like </p>
      if (selfClose) return match; // already self-closing
      if (SELF_CLOSING_TAGS.has(lower)) {
        // Strip a trailing space if any, then add ` />`
        const trimmed = match.replace(/>\s*$/, "");
        return `${trimmed} />`;
      }
      return match;
    }
  );
  // 2. Display math \[...\] → $$...$$. The installed remark-math v6 does NOT
  //    recognize \[...\] delimiters, so braces like {Q} inside them get
  //    treated as JSX expressions (ReferenceError: Q is not defined) and the
  //    formulas render as broken LaTeX text. Convert to line-based $$ blocks,
  //    which remark-math does tokenize as math.
  out = out
    .replace(/^\s*\\\[\s*$/gm, "$$$$")
    .replace(/^\s*\\\]\s*$/gm, "$$$$")
    .replace(/^\s*\*\*Tags:\*\*.*$/gim, "");
  return out;
}

/* -------------------------------------------------------------------------- */
/*  Heading normalization & TOC extraction                                    */
/* -------------------------------------------------------------------------- */

function normalizeMarkdownHeadings(src: string): string {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  let inFence = false;
  let sawFirstContent = false;
  const bodyLines: string[] = [];

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      sawFirstContent = true;
      bodyLines.push(line);
      continue;
    }
    if (!inFence && !sawFirstContent) {
      if (line.trim() === "") {
        bodyLines.push(line);
        continue;
      }
      sawFirstContent = true;
      if (/^#\s+/.test(line)) {
        continue;
      }
    }
    bodyLines.push(line);
  }

  let hasBodyH1 = false;
  inFence = false;
  for (const line of bodyLines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (!inFence && /^#\s+/.test(line)) {
      hasBodyH1 = true;
      break;
    }
  }

  if (!hasBodyH1) return bodyLines.join("\n");

  inFence = false;
  return bodyLines
    .map((line) => {
      if (/^\s*```/.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (!inFence && /^#{1,3}\s+/.test(line)) {
        return `#${line}`;
      }
      return line;
    })
    .join("\n");
}

function stripTocSection(src: string): string {
  // Strip ALL "## Table of Contents" blocks — matches the heading and every
  // subsequent line that contains a markdown link [...]/(...)/--- divider,
  // until a blank-line or non-link line is encountered.
  return src.replace(
    /^##\s+Table\s+of\s+Contents\s*\n(?:.*?\[.*?\]\(.*?\).*\n?)*\n?/gm,
    ""
  );
}

/* -------------------------------------------------------------------------- */
/*  Headings / TOC                                                            */
/* -------------------------------------------------------------------------- */

export function slugifyHeading(text: string): string {
  return slugifyText(
    text
      .replace(/\*\*/g, "")
      .replace(/__/g, "")
      .trim()
  );
}

export function extractTableOfContents(content: string): TocItem[] {
  const normalized = stripTocSection(normalizeMarkdownHeadings(content));
  const lines = normalized.split("\n");
  const items: TocItem[] = [];
  const seenIds = new Map<string, number>();
  let inFence = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,4})\s+(.+)$/.exec(line);
    if (!match) continue;

    const level = match[1].length;
    const text = match[2].replace(/\*\*/g, "").replace(/__/g, "").trim();
    if (/^table of contents$/i.test(text)) continue;

    const baseId = slugifyHeading(text);
    const count = seenIds.get(baseId) ?? 0;
    seenIds.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;
    items.push({ id, text, level });
  }

  return items;
}
