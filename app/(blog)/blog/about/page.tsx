import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About | Subesh Yadav & Neb Master Study Hub",
  description:
    "About subeshyadav.com.np — created by Subesh Yadav (Pulchowk Campus) combining engineering writing, NEB/SEE/BLE study notes on /blog, and IOE TU past question papers on /ioe.",
  alternates: {
    canonical: `${SITE_URL}/blog/about`,
  },
  openGraph: {
    title: "About | Subesh Yadav & Neb Master Study Hub",
    description:
      "Open study notes, engineering articles, and IOE past question banks curated by Subesh Yadav.",
    url: `${SITE_URL}/blog/about`,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <article className="prose prose-lg max-w-3xl mx-auto px-4 py-12 blog-section">
      {/* Header Section */}
      <header className="mb-12 pb-8 border-b border-[var(--blog-border)]">
        <h1 className="text-4xl font-extrabold text-[var(--blog-text)] mb-4 tracking-tight">
          About This Platform
        </h1>
        <p className="text-lg text-[var(--blog-text-secondary)] leading-relaxed">
          Welcome to <strong>subeshyadav.com.np</strong> (including the{" "}
          <strong>Neb Master</strong> notes archive and <strong>IOE Papers</strong>{" "}
          hub) — an independent educational and software engineering platform built
          by Subesh Yadav for students in Nepal and beyond.
        </p>
      </header>

      {/* Mission Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[var(--blog-text)] mb-4">
          Our Mission
        </h2>
        <p className="text-[var(--blog-text-secondary)] leading-relaxed mb-4">
          Reliable study notes, structured past-year question banks, and practical
          technical guides should be free, fast, and easy to navigate without
          broken file links or paywalls. This site brings together three connected
          resources under one roof:
        </p>
        <p className="text-[var(--blog-text-secondary)] leading-relaxed mb-4">
          Our{" "}
          <Link href="/blog" className="text-[var(--blog-accent)] hover:underline">
            Study Blog
          </Link>{" "}
          covers BLE (Class 8), SEE (Class 10), NEB (Class 11 &amp; 12) notes, and
          technical tutorials, while our{" "}
          <Link href="/ioe" className="text-[var(--blog-accent)] hover:underline">
            IOE Papers Archive
          </Link>{" "}
          organizes Tribhuvan University (TU) engineering syllabi, chapter-sorted
          repeated questions, and exam papers across engineering programs.
        </p>
      </section>

      {/* Offerings Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[var(--blog-text)] mb-4">
          What You Will Find Here
        </h2>
        <ul className="space-y-4 text-[var(--blog-text-secondary)] list-none pl-0">
          <li className="flex items-start gap-3">
            <svg className="w-6 h-6 text-[var(--blog-accent)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
            <span>
              <strong>Exam Study Notes &amp; Guides (/blog):</strong> Structured
              subject notes, grammar guides, and practice materials aligned with
              the CDC/NEB curriculum for Classes 7–12.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-6 h-6 text-[var(--blog-accent)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
            <span>
              <strong>IOE Question Banks &amp; Past Papers (/ioe):</strong>{" "}
              Chapter-wise repeated questions, year-wise exam papers, marking
              schemes, and official syllabi for TU engineering students.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-6 h-6 text-[var(--blog-accent)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
            <span>
              <strong>Developer Portfolio &amp; Engineering Notes (/):</strong>{" "}
              Full-stack web projects, open-source tools, and technical writeups
              built with Next.js, TypeScript, and Cloudflare.
            </span>
          </li>
        </ul>
      </section>

      {/* Author / E-E-A-T Transparency Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[var(--blog-text)] mb-4">
          About the Author
        </h2>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 p-6 rounded-lg bg-[var(--blog-surface)] border border-[var(--blog-border)]">
          <Image
            src="/profile.jpg"
            alt="Subesh Yadav"
            width={112}
            height={112}
            className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover flex-shrink-0 border border-[var(--blog-border)]"
          />
          <div>
            <h3 className="text-xl font-semibold text-[var(--blog-text)] mb-2">
              Subesh Yadav
            </h3>
            <p className="text-[var(--blog-text-secondary)] text-sm leading-relaxed mb-4">
              Subesh Yadav is a Computer Engineering student at Pulchowk Campus
              (IOE, Tribhuvan University) and a full-stack web developer based in
              Kathmandu, Nepal. He builds open educational tools, organizes past
              engineering exam banks, and writes study guides and technical
              articles to make exam preparation more accessible.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link href="/" className="text-[var(--blog-accent)] hover:underline font-medium">
                Portfolio
              </Link>
              <Link href="/ioe" className="text-[var(--blog-accent)] hover:underline font-medium">
                IOE Archive
              </Link>
              <a href="https://github.com/subeshyadav3" target="_blank" rel="noopener noreferrer" className="text-[var(--blog-accent)] hover:underline font-medium">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/subeshyadav3" target="_blank" rel="noopener noreferrer" className="text-[var(--blog-accent)] hover:underline font-medium">
                LinkedIn
              </a>
              <Link href="/blog/author" className="text-[var(--blog-accent)] hover:underline font-medium">
                Author Profile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Credibility Grid */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[var(--blog-text)] mb-4">
          Editorial Standards
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-5 rounded-lg bg-[var(--blog-surface)] border border-[var(--blog-border)]">
            <h3 className="text-base font-semibold text-[var(--blog-text)] mb-2">
              Curriculum Aligned
            </h3>
            <p className="text-[var(--blog-text-secondary)] text-xs leading-normal">
              Notes and question banks follow CDC/NEB blueprints and official TU
              IOE syllabi.
            </p>
          </div>
          <div className="p-5 rounded-lg bg-[var(--blog-surface)] border border-[var(--blog-border)]">
            <h3 className="text-base font-semibold text-[var(--blog-text)] mb-2">
              100% Free Access
            </h3>
            <p className="text-[var(--blog-text-secondary)] text-xs leading-normal">
              All study guides, chapter-wise PYQs, and tools remain open to
              students without paywalls.
            </p>
          </div>
          <div className="p-5 rounded-lg bg-[var(--blog-surface)] border border-[var(--blog-border)]">
            <h3 className="text-base font-semibold text-[var(--blog-text)] mb-2">
              Maintained &amp; Verified
            </h3>
            <p className="text-[var(--blog-text-secondary)] text-xs leading-normal">
              Errors or syllabus updates reported by readers are reviewed and
              corrected promptly.
            </p>
          </div>
        </div>
      </section>

      {/* Compliance Links */}
      <section className="mb-12 p-5 rounded-lg bg-[var(--blog-surface)]/40 border border-[var(--blog-border)] border-dashed">
        <h2 className="text-xl font-semibold text-[var(--blog-text)] mb-2">
          Compliance &amp; Privacy
        </h2>
        <p className="text-sm text-[var(--blog-text-secondary)] leading-relaxed">
          Please review our{" "}
          <Link href="/blog/privacy" className="text-[var(--blog-accent)] hover:underline font-medium">
            Privacy Policy
          </Link>
          ,{" "}
          <Link href="/blog/terms" className="text-[var(--blog-accent)] hover:underline font-medium">
            Terms of Service
          </Link>
          , and{" "}
          <Link href="/blog/disclaimer" className="text-[var(--blog-accent)] hover:underline font-medium">
            Disclaimer
          </Link>{" "}
          for details on data handling, educational references, and advertising.
        </p>
      </section>

      {/* CTA Footer */}
      <footer className="pt-8 border-t border-[var(--blog-border)]">
        <p className="text-center text-[var(--blog-text-muted)] text-sm">
          Have a correction, suggestion, or question? Reach out via our{" "}
          <Link href="/blog/contact" className="text-[var(--blog-accent)] hover:underline font-semibold">
            Contact Page
          </Link>
          .
        </p>
      </footer>
    </article>
  );
}
