"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FileText } from "lucide-react";
import { useActiveSection } from "../../hooks/useActiveSection";
import { IOE_UI_VISIBLE } from "@/lib/ioe/config";

const NAV_IDS = [
  "home",
  "about",
  "tech",
  "stats",
  "education",
  "experiences",
  "projects",
  "writing",
  "contact",
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const active = useActiveSection(NAV_IDS);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMenuOpen) {
        setIsMenuOpen(false);
        document.body.style.overflow = "";
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? "hidden" : "";
      return next;
    });
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "";
  };

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#experiences", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
    { href: "/blog", label: "Blog" },
    ...(IOE_UI_VISIBLE ? [{ href: "/ioe", label: "IOE Papers" }] : []),
  ];

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    href: string
  ) => {
    closeMenu();
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-base/85 backdrop-blur-md"
          onClick={closeMenu}
        />
      )}

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-between px-6 pt-20 pb-10 bg-surface/95 backdrop-blur-xl mobile-nav">
          <button
            type="button"
            onClick={closeMenu}
            className="absolute top-4 right-4 flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-elevated transition-colors"
            aria-label="Close menu"
          >
            <span className="block w-5 h-0.5 bg-primary rotate-45 translate-y-0.5 transition-all duration-300" />
            <span className="block w-5 h-0.5 bg-primary -rotate-45 -translate-y-0.5 transition-all duration-300" />
          </button>

          <div className="flex flex-col gap-5 mt-4">
            <span className="mono text-[10px] uppercase tracking-widest text-muted">
              Navigation
            </span>
            {navLinks.map((link, i) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  scroll={false}
                  onClick={(e) => handleClick(e, link.href)}
                  className="mobile-nav-item flex items-center justify-between py-2 border-b border-white/5"
                  style={{ animationDelay: `${i * 55}ms` }}
                >
                  <span
                    className={`text-xl font-semibold transition-colors ${
                      isActive ? "text-green" : "text-primary hover:text-green"
                    }`}
                  >
                    {link.label}
                  </span>
                  <span className="mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="space-y-4">
            <a
              href="/resume_new.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="w-full mono text-xs uppercase tracking-widest px-5 py-3.5 rounded-lg inline-flex items-center justify-center gap-2 border nav-resume"
              style={{
                borderColor: "var(--accent-green)",
                color: "var(--accent-green)",
                backgroundColor: "rgba(61, 214, 140, 0.08)",
              }}
            >
              <FileText size={14} />
              View Resume
            </a>
            <p className="text-center mono text-[11px] text-muted">
              Subesh Yadav · Pulchowk, Nepal
            </p>
          </div>
        </div>
      )}

      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-16 py-3.5 sm:py-4 transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        } bg-glass border-b border-custom`}
      >
        <Link
          href="#home"
          scroll={false}
          onClick={(e) => handleClick(e, "#home")}
          className="inline-flex items-center gap-2.5 shrink-0"
        >
          <Image
            src="/logo.svg"
            alt="Subesh Yadav Logo"
            width={32}
            height={32}
            className="w-8 h-8"
            priority
          />
          <span className="mono text-xs font-medium text-primary hidden sm:inline md:hidden lg:inline">
            subesh.dev
          </span>
        </Link>

        {/* Desktop navigation — CSS-driven so mobile never flashes desktop links */}
        <div
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <Link
                key={link.href}
                href={link.href}
                scroll={false}
                onClick={(e) => handleClick(e, link.href)}
                className={`nav-link transition-colors whitespace-nowrap ${
                  isActive ? "nav-link--active" : "hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="/resume_new.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="Resume"
            className="mono text-xs px-4 py-2 border rounded-md nav-resume whitespace-nowrap"
            style={{
              borderColor: "var(--accent-green)",
              color: "var(--accent-green)",
            }}
          >
            Resume
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={toggleMenu}
          className="flex md:hidden flex-col justify-center items-center w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] z-[60]"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span
            className={`block w-5 h-0.5 bg-green transition-all duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-green my-1 transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-green transition-all duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </nav>
    </>
  );
}
