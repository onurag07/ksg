import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/counseling/route";
import { resetRateLimiter } from "@/lib/ksg/rate-limit";

function makeRequest(body: unknown, ip = "192.0.2.10", contentType = "application/json") {
  return new Request("http://localhost:3000/api/counseling", {
    method: "POST",
    headers: { "content-type": contentType, "x-forwarded-for": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/counseling", () => {
  beforeEach(() => resetRateLimiter());

  it("returns 201 with referenceId for valid counseling payload", async () => {
    const res = await POST(
      makeRequest({
        name: "Rohan Mehta",
        phone: "9876543210",
        email: "rohan@example.com",
        targetYear: "2027",
        courseSlug: "gs-foundation",
        centerId: "delhi-orn",
        medium: "en",
      }),
    );
    expect(res.status).toBe(201);
    const json = (await res.json()) as { referenceId: string; status: string };
    expect(json.referenceId).toMatch(/^KSG-CNS-/);
    expect(json.status).toBe("received");
  });

  it("returns 400 on malformed JSON or invalid fields", async () => {
    const badJson = await POST(makeRequest("{not-json"));
    expect(badJson.status).toBe(400);

    const invalidFields = await POST(
      makeRequest({ name: "R", phone: "123", email: "nope", courseSlug: "gs-foundation", centerId: "delhi-orn" }),
    );
    expect(invalidFields.status).toBe(400);
  });

  it("returns 429 after exceeding per-IP rate limit", async () => {
    const payload = {
      name: "Rohan Mehta",
      phone: "9876543210",
      email: "rohan@example.com",
      courseSlug: "gs-foundation",
      centerId: "delhi-orn",
    };
    for (let i = 0; i < 10; i += 1) {
      const ok = await POST(makeRequest(payload, "198.51.100.7"));
      expect(ok.status).toBe(201);
    }
    const blocked = await POST(makeRequest(payload, "198.51.100.7"));
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("retry-after")).toBeTruthy();
  });
});
