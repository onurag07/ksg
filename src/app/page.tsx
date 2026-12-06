import Link from "next/link";

export default function HomePage() {
  return (
    <section>
      <h1>Interview Prep Studio</h1>
      <p>Configure a mock session, answer questions by voice or text, and review rubric feedback.</p>
      <p>
        <Link href="/setup">Start setup</Link>
      </p>
    </section>
  );
}
