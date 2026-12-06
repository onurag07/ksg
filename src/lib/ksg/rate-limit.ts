import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import type { z } from "zod";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;
const MAX_BYTES = 16_384;
const MAX_TRACKED_KEYS = 500;
const hits = new Map<string, number[]>();

function pruneExpiredHits(now: number): void {
  for (const [entryKey, timestamps] of hits.entries()) {
    const valid = timestamps.filter((ts) => now - ts < WINDOW_MS);
    if (valid.length === 0) {
      hits.delete(entryKey);
    } else if (valid.length !== timestamps.length) {
      hits.set(entryKey, valid);
    }
  }
}

function extractClientIp(headers: Headers): string {
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp.slice(0, 64);
  }
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const candidate = parts.at(-1);
    if (candidate) {
      return candidate.slice(0, 64);
    }
  }
  return "local";
}

/**
 * Sliding-window per-key rate limiter (10 requests per 60-second window).
 */
export function checkRateLimit(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
  if (hits.size > MAX_TRACKED_KEYS) {
    pruneExpiredHits(now);
    if (hits.size > MAX_TRACKED_KEYS && !hits.has(key)) {
      const oldestKey = hits.keys().next().value;
      if (oldestKey !== undefined) {
        hits.delete(oldestKey);
      }
    }
  }

  const recent = (hits.get(key) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    const oldest = recent[0] ?? now;
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000)) };
  }
  recent.push(now);
  hits.set(key, recent);
  return { allowed: true, retryAfterSec: 0 };
}

/**
 * Clears all recorded rate-limit hits (used for test isolation).
 */
export function resetRateLimiter(): void {
  hits.clear();
}

export interface EnquiryHandlerConfig<T> {
  bucket: string;
  referencePrefix: string;
  schema: z.ZodType<T>;
  buildSummary: (data: T) => string;
}

/**
 * Shared POST handler for public enquiry endpoints enforcing JSON content-type,
 * per-IP rate limiting, a 16 KB payload cap, Zod validation, and zero PII logging.
 */
export async function handleEnquiryPost<T>(
  request: Request,
  config: EnquiryHandlerConfig<T>,
): Promise<NextResponse> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }

  const ip = extractClientIp(request.headers);
  const rate = checkRateLimit(`${config.bucket}:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before retrying." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } },
    );
  }

  const declaredBytes = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredBytes) && declaredBytes > MAX_BYTES) {
    return NextResponse.json({ error: "Payload exceeds 16 KB limit." }, { status: 413 });
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (Buffer.byteLength(rawText, "utf8") > MAX_BYTES) {
    return NextResponse.json({ error: "Payload exceeds 16 KB limit." }, { status: 413 });
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: "Malformed JSON request body." }, { status: 400 });
  }

  const result = config.schema.safeParse(parsedJson);
  if (!result.success) {
    return NextResponse.json(
      {
        error: "Please fix the highlighted validation errors.",
        fieldErrors: result.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const referenceId = `${config.referencePrefix}${randomUUID().slice(0, 6).toUpperCase()}`;
  return NextResponse.json(
    {
      referenceId,
      status: "received",
      submittedAt: new Date().toISOString(),
      summary: config.buildSummary(result.data),
    },
    { status: 201 },
  );
}
