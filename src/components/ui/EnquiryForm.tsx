"use client";

import { useState, type FormEvent } from "react";

export interface CourseOption {
  slug: string;
  title: string;
}

export interface CenterOption {
  id: string;
  label: string;
}

export function EnquiryForm({
  endpoint,
  mode,
  courseOptions,
  centerOptions,
}: {
  endpoint: "/api/counseling" | "/api/admission";
  mode: "counseling" | "admission";
  courseOptions: CourseOption[];
  centerOptions: CenterOption[];
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [targetYear, setTargetYear] = useState("2027");
  const [courseSlug, setCourseSlug] = useState(courseOptions[0]?.slug ?? "gs-foundation");
  const [centerId, setCenterId] = useState(centerOptions[0]?.id ?? "delhi-orn");
  const [medium, setMedium] = useState<"en" | "hi">("en");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ kind: "idle" | "success" | "error"; text: string }>({
    kind: "idle",
    text: "",
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setFieldErrors({});
    setStatus({ kind: "idle", text: "" });

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          targetYear,
          courseSlug,
          centerId,
          medium,
          message,
          website,
        }),
      });

      const data = (await res.json()) as {
        referenceId?: string;
        summary?: string;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!res.ok) {
        const mapped: Record<string, string> = {};
        if (data.fieldErrors) {
          for (const [k, msgs] of Object.entries(data.fieldErrors)) {
            if (msgs[0]) mapped[k] = msgs[0];
          }
        }
        setFieldErrors(mapped);
        setStatus({
          kind: "error",
          text: data.error ?? "Please verify the highlighted fields and try again.",
        });
        return;
      }

      setStatus({
        kind: "success",
        text: `Request confirmed (${data.referenceId}). ${data.summary ?? "Our academic counselor will contact you shortly."}`,
      });
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus({
        kind: "error",
        text: "Network error submitting request. Call Central Helpline 9654376543 or retry.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card stack-md" noValidate>
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label htmlFor={`${mode}-website`}>Website</label>
        <input
          id={`${mode}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid-2">
        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-name`}>Full Name *</label>
          <input
            id={`${mode}-name`}
            name="name"
            className="form-input"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `${mode}-name-err` : undefined}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Aarav Sharma"
          />
          {fieldErrors.name && <span id={`${mode}-name-err`} className="form-error">{fieldErrors.name}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-phone`}>Mobile Number (10 digits) *</label>
          <input
            id={`${mode}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            className="form-input tabular-nums"
            required
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? `${mode}-phone-err` : undefined}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="9876543210"
          />
          {fieldErrors.phone && <span id={`${mode}-phone-err`} className="form-error">{fieldErrors.phone}</span>}
        </div>
      </div>

      <div className="grid-2">
        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-email`}>Email Address *</label>
          <input
            id={`${mode}-email`}
            name="email"
            type="email"
            className="form-input"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${mode}-email-err` : undefined}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aspirant@example.com"
          />
          {fieldErrors.email && <span id={`${mode}-email-err`} className="form-error">{fieldErrors.email}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-year`}>Target UPSC Year</label>
          <select id={`${mode}-year`} name="targetYear" className="form-input" value={targetYear} onChange={(e) => setTargetYear(e.target.value)}>
            <option value="2026">UPSC CSE 2026</option>
            <option value="2027">UPSC CSE 2027</option>
            <option value="2028">UPSC CSE 2028</option>
          </select>
        </div>
      </div>

      <div className="grid-3">
        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-course`}>Program</label>
          <select id={`${mode}-course`} name="courseSlug" className="form-input" value={courseSlug} onChange={(e) => setCourseSlug(e.target.value)}>
            {courseOptions.map((c) => (
              <option key={c.slug} value={c.slug}>{c.title}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-center`}>Preferred Center / Mode</label>
          <select id={`${mode}-center`} name="centerId" className="form-input" value={centerId} onChange={(e) => setCenterId(e.target.value)}>
            {centerOptions.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-medium`}>Study Medium</label>
          <select id={`${mode}-medium`} name="medium" className="form-input" value={medium} onChange={(e) => setMedium(e.target.value as "en" | "hi")}>
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor={`${mode}-message`}>Questions or Batch Notes</label>
        <textarea
          id={`${mode}-message`}
          name="message"
          rows={3}
          className="form-input"
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? `${mode}-message-err` : undefined}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Optional background, optional subject, or scholarship enquiry"
        />
        {fieldErrors.message && (
          <span id={`${mode}-message-err`} className="form-error">
            {fieldErrors.message}
          </span>
        )}
      </div>

      {status.kind !== "idle" && (
        <div role="status" aria-live="polite" className={`status-banner status-${status.kind}`}>
          {status.text}
        </div>
      )}

      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Submitting..." : mode === "admission" ? "Submit Admission Enquiry" : "Book Free Counseling"}
        </button>
      </div>
    </form>
  );
}
