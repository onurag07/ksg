import { handleEnquiryPost } from "@/lib/ksg/rate-limit";
import { AdmissionEnquirySchema } from "@/lib/ksg/schemas";

/**
 * Public POST endpoint for KSG program admission enquiries.
 */
export async function POST(request: Request) {
  return handleEnquiryPost(request, {
    bucket: "admission",
    referencePrefix: "KSG-ADM-",
    schema: AdmissionEnquirySchema,
    buildSummary: (data) => `Admission enquiry registered for ${data.courseSlug} (Target ${data.targetYear}).`,
  });
}
