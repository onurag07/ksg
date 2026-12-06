import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import AdmissionsPage from "@/app/admissions/page";
import FeeStructurePage from "@/app/admissions/fee-structure/page";
import PayFeesPage from "@/app/admissions/pay-fees/page";
import ContactPage from "@/app/contact/page";

describe("Admissions, Fee Structure, Pay Fees, and Contact routes", () => {
  it("renders AdmissionsPage with admission steps, form, and links to fee structure and pay fees", async () => {
    const html = renderToStaticMarkup(await AdmissionsPage());
    expect(html).toContain("Admissions");
    expect(html).toMatch(/admission\s+(steps|process)|step\s*1|01\b/i);
    expect(html).toMatch(/<form\b/i);
    expect(html).toMatch(/\/api\/admission|Submit Admission Request|Admission Enquiry/);
    expect(html).toContain("/admissions/fee-structure");
    expect(html).toContain("/admissions/pay-fees");
  });

  it("renders FeeStructurePage with official fee figures, installment/scholarship notes, and pay-fees link", async () => {
    const html = renderToStaticMarkup(await FeeStructurePage());
    expect(html).toContain("Fee Structure");
    expect(html).toContain("1,57,000");
    expect(html).toContain("2,24,000");
    expect(html).toMatch(/installment/i);
    expect(html).toMatch(/scholarship/i);
    expect(html).toContain("/admissions/pay-fees");
  });

  it("renders PayFeesPage with NEFT and Razorpay instructions without requiring a database connection", async () => {
    const html = renderToStaticMarkup(await PayFeesPage());
    expect(html).toContain("Pay Fees");
    expect(html).toContain("NEFT");
    expect(html).toContain("Razorpay");
  });

  it("renders ContactPage with Book Free Counseling, central helpline, and center contact details", async () => {
    const html = renderToStaticMarkup(await ContactPage());
    expect(html).toContain("Contact");
    expect(html).toContain("Book Free Counseling");
    expect(html).toContain("9654376543");
    expect(html).toContain("Old Rajendra Nagar");
    expect(html).toContain("Bhopal");
    expect(html).toContain("Indore");
  });
});
