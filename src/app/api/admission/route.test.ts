import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/admission/route";
import { resetRateLimiter } from "@/lib/ksg/rate-limit";

describe("POST /api/admission", () => {
  beforeEach(() => resetRateLimiter());

  it("returns 201 with KSG-ADM referenceId for valid enquiry", async () => {
    const req = new Request("http://localhost:3000/api/admission", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.5" },
      body: JSON.stringify({
        name: "Priya Nair",
        phone: "9811122233",
        email: "priya@example.com",
        targetYear: "2027",
        courseSlug: "kol-online",
        centerId: "kol-online",
        medium: "hi",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(201);
    const json = (await res.json()) as { referenceId: string };
    expect(json.referenceId).toMatch(/^KSG-ADM-/);
  });

  it("rejects honeypot-filled bots with 400", async () => {
    const req = new Request("http://localhost:3000/api/admission", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.6" },
      body: JSON.stringify({
        name: "Bot User",
        phone: "9811122233",
        email: "bot@example.com",
        courseSlug: "kol-online",
        centerId: "delhi-orn",
        website: "https://spam.example",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
