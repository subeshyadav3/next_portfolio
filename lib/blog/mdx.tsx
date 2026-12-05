import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import remarkMath from "remark-math";
import remarkRehype, { type Options as RemarkRehypeOptions } from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypeExternalLinks from "rehype-external-links";
import { toJsxRuntime, type Components, type Jsx } from "hast-util-to-jsx-runtime";
import type { Expression } from "estree";

import { mdxComponents } from "@/components/blog/mdx-components";
import { TocItem } from "./types";
import { slugifyText } from "./slugs";

/* -------------------------------------------------------------------------- */
/*  Safe zero-eval ESTree evaluator (Workers / strict CSP safe)               */
/* -------------------------------------------------------------------------- */

const MDX_PASSTHROUGH_NODES = [
  "mdxJsxFlowElement",
  "mdxJsxTextElement",
  "mdxFlowExpression",
  "mdxTextExpression",
  "mdxjsEsm",
];

function evaluateStaticExpression(
  expr: Expression | null | undefined,
  components: Record<string, unknown> = {}
): unknown {
  if (!expr) return undefined;

  switch (expr.type) {
    case "Literal":
      return expr.value;

    case "Identifier":
      if (expr.name === "undefined") return undefined;
      if (expr.name === "NaN") return Number.NaN;
      if (expr.name === "Infinity") return Number.POSITIVE_INFINITY;
      if (Object.prototype.hasOwnProperty.call(components, expr.name)) {
        return components[expr.name];
      }
      return undefined;

    case "MemberExpression": {
      if (expr.object.type === "Super") return undefined;
      const obj = evaluateStaticExpression(expr.object, components);
      if (!obj || typeof obj !== "object") return undefined;
      const key =
        !expr.computed && expr.property.type === "Identifier"
          ? expr.property.name
          : expr.property.type !== "PrivateIdentifier"
            ? String(evaluateStaticExpression(expr.property, components))
            : undefined;
      if (key !== undefined && Object.prototype.hasOwnProperty.call(obj, key)) {
        return (obj as Record<string, unknown>)[key];
      }
      return undefined;
    }

    case "UnaryExpression": {
      const arg = evaluateStaticExpression(expr.argument, components);
      if (expr.operator === "-") return -Number(arg);
      if (expr.operator === "+") return +Number(arg);
      if (expr.operator === "!") return !arg;
      if (expr.operator === "~") return ~Number(arg);
      if (expr.operator === "void") return undefined;
      if (expr.operator === "typeof") return typeof arg;
      return undefined;
    }

    case "BinaryExpression": {
      if (expr.left.type === "PrivateIdentifier") return undefined;
      const left = evaluateStaticExpression(expr.left, components);
      const right = evaluateStaticExpression(expr.right, components);
      if (expr.operator === "+") {
        return typeof left === "string" || typeof right === "string"
          ? `${String(left ?? "")}${String(right ?? "")}`
          : Number(left) + Number(right);
      }
      if (expr.operator === "-") return Number(left) - Number(right);
      if (expr.operator === "*") return Number(left) * Number(right);
      if (expr.operator === "/") return Number(left) / Number(right);
      if (expr.operator === "%") return Number(left) % Number(right);
      return undefined;
    }

    case "TemplateLiteral":
      if (expr.expressions.length === 0) {
        return expr.quasis.map((q) => q.value.cooked ?? q.value.raw).join("");
      }
      return expr.quasis.reduce((acc, quasi, idx) => {
        const chunk = quasi.value.cooked ?? quasi.value.raw;
        const val =
          idx < expr.expressions.length
            ? String(evaluateStaticExpression(expr.expressions[idx], components) ?? "")
            : "";
        return acc + chunk + val;
      }, "");

    case "ArrayExpression": {
      const out: unknown[] = [];
      for (const item of expr.elements) {
        if (!item) {
          out.push(undefined);
        } else if (item.type === "SpreadElement") {
          const spreadVal = evaluateStaticExpression(item.argument, components);
          if (Array.isArray(spreadVal)) out.push(...spreadVal);
        } else {
          out.push(evaluateStaticExpression(item, components));
        }
      }
      return out;
    }

    case "ObjectExpression": {
      const obj: Record<string, unknown> = {};
      for (const prop of expr.properties) {
        if (prop.type === "SpreadElement") {
          const spreadVal = evaluateStaticExpression(prop.argument, components);
          if (spreadVal && typeof spreadVal === "object") {
            Object.assign(obj, spreadVal);
          }
          continue;
        }
        let key: string | undefined;
        if (!prop.computed && prop.key.type === "Identifier") {
          key = prop.key.name;
        } else if (prop.key.type === "Literal") {
          key = String(prop.key.value);
        } else if (prop.computed) {
          key = String(evaluateStaticExpression(prop.key, components));
        }
        if (key !== undefined && prop.value.type !== "ObjectPattern" && prop.value.type !== "ArrayPattern" && prop.value.type !== "AssignmentPattern" && prop.value.type !== "RestElement") {
          obj[key] = evaluateStaticExpression(prop.value, components);
        }
      }
      return obj;
    }

    default:
      return undefined;
  }
}

/* -------------------------------------------------------------------------- */
/*  Compile MDX source → React tree (zero eval / new Function)                */
/* -------------------------------------------------------------------------- */

const mdxProcessor = unified()
  .use(remarkParse)
  .use(remarkMdx)
  .use(remarkGfm)
  .use(remarkDirective)
  .use(remarkMath)
  .use(remarkRehype, {
    allowDangerousHtml: true,
    passThrough: MDX_PASSTHROUGH_NODES as unknown as RemarkRehypeOptions["passThrough"],
  })
  .use(rehypeRaw, {
    passThrough: MDX_PASSTHROUGH_NODES,
  })
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: "append",
    properties: { className: ["heading-anchor"] },
  })
  .use(rehypeKatex)
  .use(rehypeExternalLinks, {
    target: "_blank",
    rel: ["noopener", "noreferrer", "nofollow"],
  });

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

  const components = mdxComponents(category);
  const mdast = mdxProcessor.parse(processed);
  const hast = await mdxProcessor.run(mdast);

  return toJsxRuntime(hast, {
    Fragment,
    jsx: jsx as Jsx,
    jsxs: jsxs as Jsx,
    development: false,
    ignoreInvalidStyle: true,
    components: components as Partial<Components>,
    createEvaluater: () => ({
      evaluateExpression: (expr) => evaluateStaticExpression(expr, components),
      evaluateProgram: () => undefined,
    }),
  });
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
