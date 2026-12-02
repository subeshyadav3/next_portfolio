import { readFile } from "node:fs/promises";
import path from "node:path";
import { QUESTION_SLUG_MAP, normalizeQuestionsData } from "./data";
import type { IoeSubjectQuestions } from "./types";

const CLOUDFLARE_CONTEXT_SYMBOL = Symbol.for("__cloudflare-context__");

type AssetsContext = {
  env?: {
    ASSETS?: {
      fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
    };
  };
};

async function loadQuestionFile(slug: string): Promise<IoeSubjectQuestions | null> {
  const safeSlug = path.basename(slug);
  if (!safeSlug || safeSlug !== slug || safeSlug.includes("..")) {
    return null;
  }

  // On Cloudflare Workers, read from static ASSETS so question JSONs don't bloat the Worker bundle.
  const cfContext = (globalThis as Record<symbol, AssetsContext | undefined>)[
    CLOUDFLARE_CONTEXT_SYMBOL
  ];
  if (cfContext?.env?.ASSETS) {
    try {
      const res = await cfContext.env.ASSETS.fetch(
        new Request(`https://assets.local/ioe-questions/${safeSlug}.json`)
      );
      if (res.ok) {
        return normalizeQuestionsData(await res.json());
      }
    } catch {
      // Fall through to filesystem check if running in Node/dev.
    }
  }

  try {
    const filePath = path.join(process.cwd(), "data", "ioe", "questions", `${safeSlug}.json`);
    const raw = await readFile(filePath, "utf-8");
    return normalizeQuestionsData(JSON.parse(raw));
  } catch {
    return null;
  }
}

export async function getSubjectQuestions(
  subjectSlug: string
): Promise<IoeSubjectQuestions | null> {
  if (!subjectSlug) return null;
  const target = QUESTION_SLUG_MAP[subjectSlug] || subjectSlug;
  const result = await loadQuestionFile(target);
  if (result || target === subjectSlug) return result;
  return loadQuestionFile(subjectSlug);
}
