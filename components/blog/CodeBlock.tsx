import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import githubDark from "shiki/themes/github-dark.mjs";
import langBash from "shiki/langs/bash.mjs";
import langC from "shiki/langs/c.mjs";
import langCpp from "shiki/langs/cpp.mjs";
import langCss from "shiki/langs/css.mjs";
import langHtml from "shiki/langs/html.mjs";
import langJs from "shiki/langs/javascript.mjs";
import langJson from "shiki/langs/json.mjs";
import langJsx from "shiki/langs/jsx.mjs";
import langMarkdown from "shiki/langs/markdown.mjs";
import langPython from "shiki/langs/python.mjs";
import langSql from "shiki/langs/sql.mjs";
import langTs from "shiki/langs/typescript.mjs";
import langTsx from "shiki/langs/tsx.mjs";
import langVb from "shiki/langs/vb.mjs";
import langYaml from "shiki/langs/yaml.mjs";
import { CopyButton } from "./CopyButton";

const LANG_ALIASES: Record<string, string> = {
  js: "javascript",
  ts: "typescript",
  py: "python",
  sh: "bash",
  shell: "bash",
  zsh: "bash",
  basic: "vb",
  md: "markdown",
  yml: "yaml",
};

const SUPPORTED_LANGS = new Set([
  "bash",
  "c",
  "cpp",
  "css",
  "html",
  "javascript",
  "json",
  "jsx",
  "markdown",
  "python",
  "sql",
  "typescript",
  "tsx",
  "vb",
  "yaml",
]);

let highlighterPromise: Promise<HighlighterCore> | null = null;

function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [githubDark],
      langs: [
        langBash,
        langC,
        langCpp,
        langCss,
        langHtml,
        langJs,
        langJson,
        langJsx,
        langMarkdown,
        langPython,
        langSql,
        langTs,
        langTsx,
        langVb,
        langYaml,
      ],
      engine: createJavaScriptRegexEngine({ forgiving: true }),
    });
  }
  return highlighterPromise;
}

interface CodeBlockProps {
  children?: React.ReactNode;
  className?: string;
}

function extractCodeAndLang(children: React.ReactNode): { code: string; lang: string } {
  let code = "";
  let lang = "text";

  if (Array.isArray(children)) {
    for (const child of children) {
      if (child && typeof child === "object" && "props" in child) {
        const props = (child as { props?: { className?: string; children?: React.ReactNode } }).props;
        if (props?.className?.includes("language-")) {
          lang = props.className.replace(/.*language-/, "").split(" ")[0] || "text";
        }
        code = extractText(props?.children);
      } else {
        code = extractText(child);
      }
    }
  } else if (children && typeof children === "object" && "props" in children) {
    const props = (children as { props?: { className?: string; children?: React.ReactNode } }).props;
    if (props?.className?.includes("language-")) {
      lang = props.className.replace(/.*language-/, "").split(" ")[0] || "text";
    }
    code = extractText(props?.children);
  } else {
    code = extractText(children);
  }

  return { code: code.trimEnd(), lang };
}

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (node && typeof node === "object" && "props" in node) {
    return extractText((node as { props?: { children?: React.ReactNode } }).props?.children);
  }
  return "";
}

export async function CodeBlock({ children }: CodeBlockProps) {
  const { code, lang } = extractCodeAndLang(children);
  const normalized = LANG_ALIASES[lang.toLowerCase()] ?? lang.toLowerCase();
  const targetLang = SUPPORTED_LANGS.has(normalized) ? normalized : "text";

  let highlighted = "";
  try {
    const highlighter = await getHighlighter();
    highlighted = highlighter.codeToHtml(code, {
      lang: targetLang,
      theme: "github-dark",
    });
  } catch {
    highlighted = "";
  }

  return (
    <div className="code-block relative group my-8 rounded-xl border border-[var(--blog-border)] bg-[#0d1117] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--blog-border)]/30 bg-[#161b22]">
        <span className="text-xs text-[var(--blog-text-muted)] uppercase tracking-wider">
          {lang}
        </span>
        <CopyButton code={code} />
      </div>
      <div className="overflow-x-auto p-4">
        {highlighted ? (
          <div
            className="text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        ) : (
          <pre className="text-sm leading-relaxed text-gray-100">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
