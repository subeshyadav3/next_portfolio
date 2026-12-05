"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, ChevronDown, Menu, X, BookOpen, ArrowUpRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { ThemeToggle } from "@/components/blog/ThemeToggle";
import { Newsletter } from "@/components/blog/Newsletter";
import { getCategoryAccent } from "@/lib/blog/categories";

interface NavItem {
  label: string;
  href?: string;
  color?: string;
  children?: { label: string; href: string }[];
}

const BLOG_NAV: NavItem[] = [
  { label: "Essays", href: "/blog/category/essays", color: getCategoryAccent("essays") },
  { label: "Stories", href: "/blog/category/stories", color: getCategoryAccent("stories") },
  {
    label: "Exam Notes",
    color: getCategoryAccent("class-10"),
    children: [
      { label: "Class 7", href: "/blog/category/class-7" },
      { label: "Class 8 (BLE)", href: "/blog/category/class-8" },
      { label: "Class 9", href: "/blog/category/class-9" },
      { label: "Class 10 (SEE)", href: "/blog/category/class-10" },
      { label: "Class 11", href: "/blog/category/class-11" },
      { label: "Class 12 (NEB)", href: "/blog/category/class-12" },
    ],
  },
  { label: "IOE Hub", href: "/ioe", color: getCategoryAccent("class-12") },
  { label: "About", href: "/blog/about", color: getCategoryAccent("essays") },
  { label: "Contact", href: "/blog/contact", color: getCategoryAccent("essays") },
];

const QUICK_RIBBON = [
  { label: "All Guides", href: "/blog", exact: true },
  { label: "Class 10 (SEE)", href: "/blog/category/class-10" },
  { label: "Class 8 (BLE)", href: "/blog/category/class-8" },
  { label: "Class 11", href: "/blog/category/class-11" },
  { label: "Class 12", href: "/blog/category/class-12" },
  { label: "Essays", href: "/blog/category/essays" },
  { label: "Stories", href: "/blog/category/stories" },
  { label: "IOE Papers", href: "/ioe" },
];

function useIsActive(href?: string, exact = false): boolean {
  const pathname = usePathname();
  if (!href) return false;
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopNavItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isActive = useIsActive(item.href);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (item.children) {
    return (
      <div
        className="relative"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          className="flex items-center gap-1 text-sm font-medium transition-colors"
          style={{ color: open ? item.color : "var(--blog-text-secondary)" }}
        >
          {item.label}
          <ChevronDown
            className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
        {open && (
          <div
            role="menu"
            className="absolute top-full left-0 mt-2 w-48 rounded-xl border border-[var(--blog-border)] bg-[var(--blog-surface)] shadow-lg py-1.5"
          >
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                role="menuitem"
                className="block px-4 py-2 text-sm text-[var(--blog-text-secondary)] hover:bg-[var(--blog-bg)] hover:text-[var(--blog-text)] transition-colors"
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href!}
      className="text-sm font-medium transition-colors whitespace-nowrap"
      style={{
        color: isActive ? item.color : "var(--blog-text-secondary)",
      }}
    >
      {item.label}
    </Link>
  );
}

function MobileNavItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [expanded, setExpanded] = useState(false);

  if (item.children) {
    return (
      <div className="border-b border-[var(--blog-border)]">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={`mobile-submenu-${item.label}`}
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center justify-between py-3 text-base font-medium text-[var(--blog-text)]"
        >
          {item.label}
          <ChevronDown
            className={`h-5 w-5 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
        {expanded && (
          <div id={`mobile-submenu-${item.label}`} className="pb-2 pl-4 space-y-1">
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={onNavigate}
                className="block py-2 text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)]"
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href!}
      onClick={onNavigate}
      className="block py-3 text-base font-medium text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] border-b border-[var(--blog-border)]"
    >
      {item.label}
    </Link>
  );
}

function SearchInput({ onClose }: { onClose?: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/blog/search?q=${encodeURIComponent(trimmed)}`);
    }
    onClose?.();
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex-1">
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search essays, grammar, notes..."
        className="w-full rounded-xl border border-[var(--blog-border)] bg-[var(--blog-surface)] py-2 pl-9 pr-8 text-sm text-[var(--blog-text)] placeholder:text-[var(--blog-text-muted)] focus:border-[var(--blog-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--blog-accent)]"
      />
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--blog-text-muted)]" />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--blog-text-muted)] hover:text-[var(--blog-text)]"
          aria-label="Clear search"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </form>
  );
}

function RibbonLink({
  item,
}: {
  item: { label: string; href: string; exact?: boolean };
}) {
  const isActive = useIsActive(item.href, item.exact);
  return (
    <Link
      href={item.href}
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
        isActive
          ? "bg-[var(--blog-accent)] text-white shadow-2xs"
          : "text-[var(--blog-text-secondary)] hover:bg-[var(--blog-surface2)] hover:text-[var(--blog-text)]"
      }`}
    >
      {item.label}
    </Link>
  );
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  return (
    <div className="blog-section min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-[var(--blog-border)] bg-[var(--blog-surface)]/92 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-15 items-center justify-between gap-4">
            {/* Editorial wordmark — zero external image latency */}
            <Link
              href="/blog"
              className="flex items-center gap-2.5 shrink-0 group"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--blog-accent)] text-white shadow-2xs transition-transform group-hover:scale-105">
                <BookOpen className="h-4.5 w-4.5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-base sm:text-lg font-bold tracking-tight text-[var(--blog-text)]">
                  Neb <span className="text-[var(--blog-accent)]">Master</span>
                </span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-[var(--blog-text-muted)]">
                  Study &amp; Writing
                </span>
              </span>
            </Link>

            {!searchOpen && (
              <nav
                aria-label="Primary blog navigation"
                className="hidden md:flex items-center gap-6 lg:gap-7"
              >
                {BLOG_NAV.map((item) => (
                  <DesktopNavItem key={item.label} item={item} />
                ))}
              </nav>
            )}

            {searchOpen && (
              <div className="hidden md:flex flex-1 max-w-md animate-in fade-in slide-in-from-right-2 duration-200">
                <SearchInput onClose={() => setSearchOpen(false)} />
              </div>
            )}

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Link
                href="/"
                className="hidden xl:inline-flex items-center gap-1 rounded-lg border border-[var(--blog-border)] bg-[var(--blog-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--blog-text-secondary)] hover:border-[var(--blog-accent)] hover:text-[var(--blog-accent)] transition-colors"
              >
                <span>Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <ThemeToggle />
              <button
                type="button"
                className="hidden md:flex p-2 rounded-lg hover:bg-[var(--blog-bg)] transition-colors"
                aria-label={searchOpen ? "Close search" : "Search"}
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen(!searchOpen)}
              >
                {searchOpen ? (
                  <X className="h-4.5 w-4.5 text-[var(--blog-text-secondary)]" />
                ) : (
                  <Search className="h-4.5 w-4.5 text-[var(--blog-text-secondary)]" />
                )}
              </button>
              <button
                type="button"
                className="md:hidden p-2 rounded-lg hover:bg-[var(--blog-bg)] transition-colors"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? (
                  <X className="h-5 w-5 text-[var(--blog-text-secondary)]" />
                ) : (
                  <Menu className="h-5 w-5 text-[var(--blog-text-secondary)]" />
                )}
              </button>
            </div>
          </div>

          {/* Slim Quick-Track Ribbon for 1-tap navigation on mobile and desktop */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-t border-[var(--blog-border)]/70 py-2 scrollbar-none">
            {QUICK_RIBBON.map((item) => (
              <RibbonLink key={item.href} item={item} />
            ))}
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[var(--blog-border)] bg-[var(--blog-bg)]">
            <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 space-y-1">
              {BLOG_NAV.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  onNavigate={() => setMobileOpen(false)}
                />
              ))}
              <Link
                href="/blog/search"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-base font-medium text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] border-b border-[var(--blog-border)]"
              >
                Search Articles
              </Link>
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3 text-sm font-medium text-[var(--blog-accent)]"
              >
                <span>Back to Developer Portfolio</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[var(--blog-border)] bg-[var(--blog-surface)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Newsletter />
          </div>

          {/* Balanced 4-column footer grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xl font-bold text-[var(--blog-text)]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--blog-accent)] text-white">
                  <BookOpen className="h-3.5 w-3.5" />
                </span>
                <span>
                  Neb <span className="text-[var(--blog-accent)]">Master</span>
                </span>
              </Link>
              <p className="mt-3 text-sm text-[var(--blog-text-secondary)] leading-relaxed">
                Curated study notes, exam prep guides, essays, and literature resources aligned with Nepali curricula.
              </p>
              <Link
                href="/blog/author"
                className="mt-3 inline-flex items-center text-sm font-semibold text-[var(--blog-accent)] hover:underline"
              >
                Meet the author →
              </Link>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--blog-text-muted)]">
                Study Tracks
              </h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link href="/blog/category/class-10" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    Class 10 (SEE) Guides
                  </Link>
                </li>
                <li>
                  <Link href="/blog/category/class-8" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    Class 8 (BLE) Notes
                  </Link>
                </li>
                <li>
                  <Link href="/blog/category/class-11" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    Class 11 &amp; 12 (NEB)
                  </Link>
                </li>
                <li>
                  <Link href="/blog/category/essays" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    Essays &amp; Writing
                  </Link>
                </li>
                <li>
                  <Link href="/ioe" className="text-sm font-medium text-[var(--blog-accent)] hover:underline">
                    IOE Question Papers Hub
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--blog-text-muted)]">
                Site &amp; Policies
              </h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link href="/blog/about" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog/contact" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/blog/privacy" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/blog/terms" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/blog/disclaimer" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    Disclaimer
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new Event("open-privacy-choices"))}
                    className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors text-left"
                  >
                    Privacy Choices
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--blog-text-muted)]">
                Connect
              </h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link href="/" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    Developer Portfolio
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/subeshyadav3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/subeshyadav3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <Link href="/blog/rss.xml" className="text-sm text-[var(--blog-text-secondary)] hover:text-[var(--blog-accent)] transition-colors">
                    RSS Feed
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--blog-border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--blog-text-muted)]">
            <p>© {new Date().getFullYear()} Neb Master · Subesh Yadav. All rights reserved.</p>
            <p>Educational guides &amp; literature crafted for clarity.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
