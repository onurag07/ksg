"use client";

export type StudyLanguage = "en" | "hi";

export function LanguageToggle({
  value,
  onChange,
}: {
  value: StudyLanguage;
  onChange: (lang: StudyLanguage) => void;
}) {
  return (
    <div role="group" aria-label="Study material language" className="row-wrap" style={{ gap: 8 }}>
      <button
        type="button"
        aria-pressed={value === "en"}
        className={value === "en" ? "btn btn-primary" : "btn btn-secondary"}
        onClick={() => onChange("en")}
      >
        English
      </button>
      <button
        type="button"
        aria-pressed={value === "hi"}
        className={value === "hi" ? "btn btn-primary" : "btn btn-secondary"}
        onClick={() => onChange("hi")}
      >
        हिन्दी (Hindi)
      </button>
    </div>
  );
}
