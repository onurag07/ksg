import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "KSG Interview Prep",
  description: "Role-targeted mock interview setup, session, and rubric feedback.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav aria-label="Primary">
            <Link href="/">Home</Link> | <Link href="/setup">Setup</Link> |{" "}
            <Link href="/interview">Interview</Link> | <Link href="/feedback">Feedback</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
