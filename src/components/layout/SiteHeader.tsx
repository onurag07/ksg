"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";

interface NavSubLink {
  href: string;
  label: string;
  external?: boolean;
}

interface NavSection {
  id: string;
  label: string;
  href?: string;
  items: readonly NavSubLink[];
}

const NAV_SECTIONS: readonly NavSection[] = [
  {
    id: "about",
    label: "About",
    href: "/about",
    items: [
      { href: "/about", label: "About KSG India" },
      { href: "/about/dr-khan", label: "Dr. A.R. Khan" },
      { href: "/about/media-coverage", label: "Media Coverage" },
      { href: "/centers", label: "Centers & Campuses" },
      { href: "/results", label: "Results & Toppers" },
    ],
  },
  {
    id: "courses",
    label: "Courses",
    href: "/courses",
    items: [
      { href: "/courses", label: "All UPSC Courses" },
      { href: "/courses/gs-foundation", label: "GS Foundation & CSAT" },
      { href: "/courses/advance-foundation", label: "Advance Foundation (AFC)" },
      { href: "/courses/kol-online", label: "KSG Online Learning (KOL)" },
      { href: "/courses/pmp-mentorship", label: "PMP Mentorship" },
      { href: "/test-series", label: "Test Series & AWSDP+" },
    ],
  },
  {
    id: "admissions",
    label: "Admissions",
    href: "/admissions",
    items: [
      { href: "/admissions", label: "Admission Overview" },
      { href: "/admissions/fee-structure", label: "Fee Structure" },
      { href: "/admissions/pay-fees", label: "Pay Fees Online" },
      { href: "/contact", label: "Book Free Counseling" },
    ],
  },
  {
    id: "upsc-hub",
    label: "UPSC Hub",
    href: "/upsc-hub",
    items: [
      { href: "/upsc-hub", label: "UPSC Exam Hub" },
      { href: "/upsc-hub/syllabus", label: "UPSC Syllabus" },
      { href: "/pt-shala", label: "PT Shala" },
      { href: "/pyqs-with-dr-a-r-khan", label: "PYQs with Dr. A.R. Khan" },
    ],
  },
  {
    id: "current-affairs",
    label: "Current Affairs",
    href: "/current-affairs",
    items: [
      { href: "/current-affairs", label: "Daily Current Affairs" },
      { href: "/current-affairs/current-connect", label: "Current Connect (CIWP)" },
      { href: "/blog", label: "KSG Blog" },
    ],
  },
] as const;

const MOBILE_NAV_SECTIONS: readonly NavSection[] = [
  ...NAV_SECTIONS,
  {
    id: "students-login",
    label: "Students\u2019 Login",
    items: [
      { href: "/admissions/pay-fees", label: "Pay Fees Online" },
      { href: "https://ksglive.com/", label: "KSG Live Portal", external: true },
    ],
  },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [dismissedDropdown, setDismissedDropdown] = useState<string | null>(null);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const dropdownTriggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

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

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (openDropdown) {
        const activeId = openDropdown;
        setOpenDropdown(null);
        setDismissedDropdown(activeId);
        dropdownTriggerRefs.current[activeId]?.focus();
        return;
      }

      const activeEl = document.activeElement;
      if (activeEl && desktopNavRef.current?.contains(activeEl)) {
        const parentItem = activeEl.closest<HTMLElement>("[data-nav-id]");
        const navId = parentItem?.dataset.navId;
        if (navId) {
          setDismissedDropdown(navId);
          dropdownTriggerRefs.current[navId]?.focus();
        }
      }
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        openDropdown &&
        desktopNavRef.current &&
        !desktopNavRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, [openDropdown]);

  function toggleDropdown(id: string) {
    setDismissedDropdown(null);
    setOpenDropdown((prev) => (prev === id ? null : id));
  }

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="site-preheader" role="region" aria-label="KSG India contact bar">
        <div className="container preheader-inner">
          <div className="preheader-contact">
            <a href="mailto:khanstudygroup@gmail.com" className="preheader-link">
              khanstudygroup@gmail.com
            </a>
            <a href="tel:+919654376543" className="preheader-link tabular-nums">
              +91 96543 76543
            </a>
          </div>
          <div className="preheader-actions">
            <Link href="/admissions/pay-fees" className="preheader-link">
              Pay Fees Online
            </Link>
            <a
              href="https://ksglive.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="preheader-link"
            >
              KSG Live Portal
            </a>
          </div>
        </div>
      </div>
      <div className="container header-inner">
        <Link href="/" className="brand-mark">
          <Image
            src="/images/site/logo.png"
            alt="KSG India"
            width={68}
            height={52}
            priority
            className="brand-logo"
          />
          <span className="brand-text">
            <strong>KSG India</strong>
            <span>Khan Study Group</span>
          </span>
        </Link>

        <nav ref={desktopNavRef} aria-label="Primary" className="desktop-nav">
          <ul className="nav-list">
            {NAV_SECTIONS.map((section) => {
              const isOpen = openDropdown === section.id;
              const isDismissed = dismissedDropdown === section.id;
              const panelId = `nav-panel-${section.id}`;

              return (
                <li
                  key={section.id}
                  data-nav-id={section.id}
                  data-open={isOpen ? "true" : undefined}
                  data-dismissed={isDismissed ? "true" : undefined}
                  className="nav-item nav-dropdown"
                  onMouseLeave={() => {
                    if (isDismissed) setDismissedDropdown(null);
                  }}
                >
                  {section.href ? (
                    <div className="nav-item-trigger">
                      <Link
                        href={section.href}
                        className="nav-link"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {section.label}
                      </Link>
                      <button
                        ref={(el) => {
                          dropdownTriggerRefs.current[section.id] = el;
                        }}
                        type="button"
                        className="nav-dropdown-btn"
                        aria-label={`Toggle ${section.label} submenu`}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleDropdown(section.id)}
                      >
                        <ChevronDownIcon size={14} />
                      </button>
                    </div>
                  ) : (
                    <button
                      ref={(el) => {
                        dropdownTriggerRefs.current[section.id] = el;
                      }}
                      type="button"
                      className="nav-link nav-dropdown-toggle"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleDropdown(section.id)}
                    >
                      <span>{section.label}</span>
                      <ChevronDownIcon size={14} />
                    </button>
                  )}

                  <div id={panelId} className="nav-dropdown-panel">
                    {section.items.map((subItem) =>
                      subItem.external ? (
                        <a
                          key={subItem.href}
                          href={subItem.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nav-dropdown-link"
                          onClick={() => setOpenDropdown(null)}
                        >
                          <span>{subItem.label}</span>
                          <span className="mono-meta" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      ) : (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className="nav-dropdown-link"
                          onClick={() => setOpenDropdown(null)}
                        >
                          {subItem.label}
                        </Link>
                      ),
                    )}
                  </div>
                </li>
              );
            })}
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
              <li>
                <Link
                  ref={firstMobileLinkRef}
                  href="/"
                  className="mobile-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              {MOBILE_NAV_SECTIONS.map((section) => (
                <li
                  key={section.id}
                  className={section.id === "students-login" ? "mobile-nav-student-login" : undefined}
                >
                  <details className="mobile-nav-details">
                    <summary className="mobile-nav-summary">
                      <span>{section.label}</span>
                      <ChevronDownIcon size={16} />
                    </summary>
                    <ul className="mobile-nav-sublist">
                      {section.items.map((subItem) => (
                        <li key={subItem.href}>
                          {subItem.external ? (
                            <a
                              href={subItem.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mobile-nav-link"
                              onClick={() => setMenuOpen(false)}
                            >
                              {subItem.label}
                            </a>
                          ) : (
                            <Link
                              href={subItem.href}
                              className="mobile-nav-link"
                              onClick={() => setMenuOpen(false)}
                            >
                              {subItem.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="mobile-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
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
