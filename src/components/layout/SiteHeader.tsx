"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/test-series", label: "Test Series" },
  { href: "/centers", label: "Centers" },
  { href: "/results", label: "Results" },
  { href: "/upsc-hub", label: "UPSC Hub" },
  { href: "/current-affairs", label: "Current Affairs" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    firstMobileLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container header-inner">
        <Link href="/" className="brand-mark">
          <span className="brand-monogram" aria-hidden="true">KSG</span>
          <span className="brand-text">
            <strong>KSG India</strong>
            <span>Khan Study Group</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="desktop-nav">
          <ul className="nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <Link href="/admissions" className="btn btn-secondary">
            Admissions
          </Link>
          <Link href="/contact" className="btn btn-accent">
            Book Counseling
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile" className="mobile-nav">
          <div className="container mobile-nav-inner">
            <ul>
              {NAV_LINKS.map((item, index) => (
                <li key={item.href}>
                  <Link
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    className="mobile-nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admissions" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  Admissions &amp; Fees
                </Link>
              </li>
              <li>
                <Link href="/contact" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  Book Counseling
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
