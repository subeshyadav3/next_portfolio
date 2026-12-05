"use client";

import { useState, FormEvent } from "react";
import { Mail, Check, AlertCircle } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("idle");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--blog-border)] bg-[var(--blog-bg)] p-6 sm:p-8 lg:p-10">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--blog-accent-tint)]">
          <Mail className="h-5 w-5 text-[var(--blog-accent)]" />
        </div>
        <h2 className="mt-3 text-xl sm:text-2xl font-bold text-[var(--blog-text)]">
          Get new study notes &amp; guides
        </h2>
        <p className="mt-1.5 text-sm text-[var(--blog-text-secondary)]">
          Occasional updates when new SEE/BLE practice guides, essays, and IOE resources publish. No spam.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-5 w-full max-w-md flex flex-col gap-2.5 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 rounded-xl border border-[var(--blog-border)] bg-[var(--blog-surface)] px-4 py-2.5 text-sm text-[var(--blog-text)] placeholder:text-[var(--blog-text-muted)] focus:border-[var(--blog-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--blog-accent)]/20"
          />
          <button
            type="submit"
            className="rounded-xl bg-[var(--blog-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--blog-accent-hover)] transition-colors"
          >
            Subscribe
          </button>
        </form>

        {status === "success" && (
          <div className="mt-3 flex items-center justify-center gap-2 text-xs sm:text-sm text-emerald-600 dark:text-emerald-400">
            <Check className="h-4 w-4" />
            <span>Thanks for subscribing!</span>
          </div>
        )}
        {status === "error" && (
          <div className="mt-3 flex items-center justify-center gap-2 text-xs sm:text-sm text-red-600 dark:text-red-400">
            <AlertCircle className="h-4 w-4" />
            <span>Something went wrong. Please try again.</span>
          </div>
        )}
      </div>
    </div>
  );
}
