import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TelegramIcon,
  WhatsAppChannelIcon,
  WhatsAppChatIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/ui/Icons";

type SocialLink = {
  href: string;
  label: string;
  title: string;
  ariaLabel: string;
  Icon: ComponentType<{ size?: number }>;
};

const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    href: "https://www.youtube.com/@ksg_ias",
    label: "YouTube",
    title: "YouTube",
    ariaLabel: "KSG India on YouTube",
    Icon: YouTubeIcon,
  },
  {
    href: "https://t.me/ksgindia",
    label: "Telegram",
    title: "Telegram",
    ariaLabel: "KSG India on Telegram",
    Icon: TelegramIcon,
  },
  {
    href: "https://www.instagram.com/ksg_ias/",
    label: "Instagram",
    title: "Instagram",
    ariaLabel: "KSG India on Instagram",
    Icon: InstagramIcon,
  },
  {
    href: "https://www.facebook.com/KSGIAS",
    label: "Facebook",
    title: "Facebook",
    ariaLabel: "KSG India on Facebook",
    Icon: FacebookIcon,
  },
  {
    href: "https://x.com/KSG_IAS",
    label: "X",
    title: "X",
    ariaLabel: "KSG India on X",
    Icon: XIcon,
  },
  {
    href: "https://www.linkedin.com/company/ksg-india/",
    label: "LinkedIn",
    title: "LinkedIn",
    ariaLabel: "KSG India on LinkedIn",
    Icon: LinkedInIcon,
  },
  {
    href: "https://whatsapp.com/channel/0029Va9fN9e7Noa9w9cK6G1l",
    label: "WhatsApp Channel",
    title: "WhatsApp Channel (Official Updates)",
    ariaLabel: "KSG India WhatsApp Channel (Official Updates)",
    Icon: WhatsAppChannelIcon,
  },
  {
    href: "https://wa.me/919654376543",
    label: "WhatsApp Chat",
    title: "WhatsApp Chat (Counselor Support)",
    ariaLabel: "Chat with KSG India Counselor on WhatsApp",
    Icon: WhatsAppChatIcon,
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <Image
              src="/images/site/logo.png"
              alt="KSG India"
              width={64}
              height={49}
              className="footer-logo"
            />
            <div>
              <p className="eyebrow">KHAN STUDY GROUP · EST. 2008</p>
              <h2 className="footer-heading" style={{ marginBlock: "4px 0" }}>
                Civic Academy for Civil Services
              </h2>
            </div>
          </div>
          <p className="muted-copy">
            Structured General Studies, CSAT, Personalized Mentorship (PMP), and Answer Writing
            across offline campuses and KSG Online Learning (KOL).
          </p>
          <p className="mono-meta" style={{ marginTop: 10 }}>
            Central Helpline:{" "}
            <a href="tel:+919654376543" className="tabular-nums">
              9654376543
            </a>
            <br />
            Email:{" "}
            <a href="mailto:khanstudygroup@gmail.com">khanstudygroup@gmail.com</a>
          </p>
          <ul className="footer-social-list" aria-label="KSG India social channels">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.Icon;
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.title}
                    aria-label={social.ariaLabel}
                    className="footer-social-link"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Programs &amp; Practice</h3>
          <ul className="footer-links">
            <li><Link href="/courses">All Programs</Link></li>
            <li><Link href="/courses/gs-foundation">GS Foundation &amp; CSAT</Link></li>
            <li><Link href="/courses/advance-foundation">Advance Foundation (AFC)</Link></li>
            <li><Link href="/courses/kol-online">KSG Online Learning (KOL)</Link></li>
            <li><Link href="/test-series">Test Series &amp; AWSDP+</Link></li>
            <li><Link href="/pt-shala">PT Shala</Link></li>
            <li><Link href="/mains-2025">Mains 2025</Link></li>
            <li><Link href="/prayas-ksg-mppsc">PRAYAS KSG MPPSC</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Aspirant Resources</h3>
          <ul className="footer-links">
            <li><Link href="/upsc-hub">UPSC Exam Hub</Link></li>
            <li><Link href="/pyqs-with-dr-a-r-khan">PYQs with Dr. A.R. Khan</Link></li>
            <li><Link href="/current-affairs">Current Affairs &amp; Blog</Link></li>
            <li><Link href="/results">Results &amp; Toppers</Link></li>
            <li><Link href="/reviews">Student Reviews</Link></li>
            <li><Link href="/about">About Dr. A.R. Khan</Link></li>
            <li><Link href="/cbop">CBOP</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Campuses &amp; Governance</h3>
          <ul className="footer-links">
            <li><Link href="/centers">All 8 City Centers</Link></li>
            <li><Link href="/centers/delhi-rajendra-nagar">Delhi (Rajendra Nagar)</Link></li>
            <li><Link href="/centers/bhopal">Bhopal Campus</Link></li>
            <li><Link href="/centers/indore">Indore Campus</Link></li>
            <li><Link href="/admissions">Admission &amp; Fee Portal</Link></li>
            <li><Link href="/career">Careers at KSG</Link></li>
            <li><Link href="/terms">Terms &amp; Policies</Link></li>
            <li><Link href="/contact">Book Free Counseling</Link></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} KSG India (Khan Study Group). All rights reserved.</p>
        <p className="mono-meta">Bilingual Support: English &amp; हिन्दी</p>
      </div>
    </footer>
  );
}
