import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="eyebrow">KHAN STUDY GROUP · EST. 2008</p>
          <h2 className="footer-heading">Civic Academy for Civil Services</h2>
          <p className="muted-copy">
            Structured General Studies, CSAT, Personalized Mentorship (PMP), and Answer Writing across offline campuses and KSG Online Learning (KOL).
          </p>
          <p className="mono-meta">
            Central Helpline: <a href="tel:+919654376543" className="tabular-nums">9654376543</a>
          </p>
        </div>

        <div>
          <h3 className="footer-col-title">Programs</h3>
          <ul className="footer-links">
            <li><Link href="/courses">All Programs</Link></li>
            <li><Link href="/courses/gs-foundation">GS Foundation &amp; CSAT</Link></li>
            <li><Link href="/courses/advance-foundation">Advance Foundation (AFC)</Link></li>
            <li><Link href="/courses/kol-online">KSG Online Learning (KOL)</Link></li>
            <li><Link href="/test-series">Test Series &amp; AWSDP+</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Aspirant Resources</h3>
          <ul className="footer-links">
            <li><Link href="/upsc-hub">UPSC Exam Hub</Link></li>
            <li><Link href="/current-affairs">Current Affairs &amp; Blog</Link></li>
            <li><Link href="/results">Results &amp; Toppers</Link></li>
            <li><Link href="/about">About Dr. A.R. Khan</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Campuses &amp; Admissions</h3>
          <ul className="footer-links">
            <li><Link href="/centers">Old Rajendra Nagar &amp; 7 Cities</Link></li>
            <li><Link href="/admissions">Admission &amp; Fee Portal</Link></li>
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
