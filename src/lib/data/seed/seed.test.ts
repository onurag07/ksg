import { describe, expect, it } from "vitest";
import { PORTAL_LINKS, SEED_PROGRAMS } from "@/lib/data/seed/programs";
import { SEED_CENTERS } from "@/lib/data/seed/centers";
import { SEED_TOPPERS, filterToppers } from "@/lib/data/seed/results";
import { SEED_UPSC_HUB, filterHubResources } from "@/lib/data/seed/upsc-hub";

describe("KSG seed catalog — programs & portal links", () => {
  it("includes all flagship and institutional program slugs", () => {
    const slugs = SEED_PROGRAMS.map((p) => p.slug);

    expect(slugs).toEqual(
      expect.arrayContaining([
        "gs-foundation",
        "kol-online",
        "advance-foundation",
        "pmp-mentorship",
        "awsdp-plus",
        "neev-ncert",
        "pt-shala",
        "nitya-parikshan",
        "cbop",
        "prayas-ksg-mppsc",
        "pyqs-with-dr-a-r-khan",
      ]),
    );
  });

  it("exposes PORTAL_LINKS with ksglive.com and ksgindia.com/mock", () => {
    const serialized = JSON.stringify(PORTAL_LINKS);
    expect(serialized).toContain("ksglive.com");
    expect(serialized).toContain("https://www.ksgindia.com/mock");
  });
});

describe("KSG seed catalog — centers", () => {
  it("includes verified KSG center phone numbers", () => {
    const digitsOnlyPhones = SEED_CENTERS.map((c) => c.phone.replace(/\D/g, ""));
    for (const phone of ["9811293743", "7509975361", "9893772941", "9717380832"]) {
      expect(digitsOnlyPhones.some((p) => p.includes(phone))).toBe(true);
    }
  });

  it("includes address, counselingHours, upcomingBatchDate, medium, and fee/installment notes for every center", () => {
    expect(SEED_CENTERS.length).toBeGreaterThanOrEqual(4);

    for (const center of SEED_CENTERS) {
      const record = center as Record<string, unknown>;
      expect(center.address.trim().length).toBeGreaterThan(5);
      expect(center.counselingHours.trim().length).toBeGreaterThan(0);
      expect(center.upcomingBatchDate.trim().length).toBeGreaterThan(0);
      expect(center.medium.trim().length).toBeGreaterThan(0);

      const feeOrInstallmentNote =
        record.feeNotes ?? record.installmentNotes ?? record.feeInstallmentNotes;
      expect(typeof feeOrInstallmentNote).toBe("string");
      expect(String(feeOrInstallmentNote).trim().length).toBeGreaterThan(0);
    }
  });
});

describe("KSG seed catalog — toppers & results", () => {
  it("filters SEED_TOPPERS by year, program, and optionalSubject", () => {
    expect(SEED_TOPPERS.length).toBeGreaterThanOrEqual(3);
    expect(filterToppers({})).toHaveLength(SEED_TOPPERS.length);

    const sample = SEED_TOPPERS[0];

    const byYear = filterToppers({ year: sample.year });
    expect(byYear.length).toBeGreaterThanOrEqual(1);
    expect(byYear.every((t) => t.year === sample.year)).toBe(true);

    const byProgram = filterToppers({ program: sample.program });
    expect(byProgram.length).toBeGreaterThanOrEqual(1);
    expect(byProgram.every((t) => t.program === sample.program)).toBe(true);

    const byOptional = filterToppers({ optionalSubject: sample.optionalSubject });
    expect(byOptional.length).toBeGreaterThanOrEqual(1);
    expect(byOptional.every((t) => t.optionalSubject === sample.optionalSubject)).toBe(true);

    const combined = filterToppers({
      year: sample.year,
      program: sample.program,
      optionalSubject: sample.optionalSubject,
    });
    expect(combined.length).toBeGreaterThanOrEqual(1);
    expect(
      combined.every(
        (t) =>
          t.year === sample.year &&
          t.program === sample.program &&
          t.optionalSubject === sample.optionalSubject,
      ),
    ).toBe(true);
  });
});

describe("KSG seed catalog — UPSC Hub & bilingual current affairs", () => {
  it("supports filtering SEED_UPSC_HUB by stage (Prelims, Mains, Interview) and year", () => {
    expect(SEED_UPSC_HUB.length).toBeGreaterThanOrEqual(3);

    for (const stage of ["Prelims", "Mains", "Interview"] as const) {
      const byStage = filterHubResources({ stage });
      expect(byStage.length).toBeGreaterThanOrEqual(1);
      expect(byStage.every((item) => item.stage === stage)).toBe(true);
    }

    const sampleYear = SEED_UPSC_HUB[0].year;
    const byYear = filterHubResources({ year: sampleYear });
    expect(byYear.length).toBeGreaterThanOrEqual(1);
    expect(byYear.every((item) => item.year === sampleYear)).toBe(true);
  });

  it("includes bilingual EN/HI current affairs briefs", () => {
    const bilingualItems = SEED_UPSC_HUB.filter(
      (item) =>
        typeof item.title === "string" &&
        item.title.trim().length > 0 &&
        typeof item.titleHi === "string" &&
        item.titleHi.trim().length > 0 &&
        typeof item.summary === "string" &&
        item.summary.trim().length > 0 &&
        typeof item.summaryHi === "string" &&
        item.summaryHi.trim().length > 0,
    );

    expect(bilingualItems.length).toBeGreaterThanOrEqual(1);
  });
});
