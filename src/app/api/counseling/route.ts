import { handleEnquiryPost } from "@/lib/ksg/rate-limit";
import { CounselingRequestSchema } from "@/lib/ksg/schemas";

/**
 * Public POST endpoint for 1-on-1 UPSC counseling bookings.
 */
export async function POST(request: Request) {
  return handleEnquiryPost(request, {
    bucket: "counseling",
    referencePrefix: "KSG-CNS-",
    schema: CounselingRequestSchema,
    buildSummary: (data) => `Counseling slot queued for ${data.courseSlug} (${data.medium.toUpperCase()}).`,
  });
}
