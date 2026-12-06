"use client";

import { useState } from "react";

export default function InterviewPage() {
  const [micState, setMicState] = useState<"idle" | "active" | "denied">("idle");
  const [answer, setAnswer] = useState("");

  async function requestMic() {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setMicState("denied");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      setMicState("active");
    } catch {
      setMicState("denied");
    }
  }

  return (
    <section>
      <h1>Interview Session</h1>
      <p id="question-prompt">
        Walk through how you diagnose and fix a slow server-rendered Next.js route.
      </p>
      <div>
        <button type="button" onClick={requestMic}>
          Enable Microphone
        </button>
        {micState === "denied" && (
          <p role="status">Microphone unavailable or denied. Use text mode below to answer.</p>
        )}
      </div>
      <form action="/feedback" method="get">
        <label htmlFor="text-answer">Text answer (always available)</label>
        <textarea
          id="text-answer"
          name="answer"
          rows={4}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
        <button type="submit">Submit Answer</button>
      </form>
    </section>
  );
}
