import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CentersPage from "@/app/centers/page";
import CenterDetailPage, {
  dynamicParams as centerDynamicParams,
  generateStaticParams as generateCenterStaticParams,
} from "@/app/centers/[id]/page";
import UpscHubPage from "@/app/upsc-hub/page";
import UpscTopicPage, {
  dynamicParams as upscTopicDynamicParams,
  generateStaticParams as generateUpscTopicStaticParams,
} from "@/app/upsc-hub/[topic]/page";
import CurrentAffairsPage from "@/app/current-affairs/page";
import CurrentConnectPage from "@/app/current-affairs/current-connect/page";

describe("Centers, UPSC Hub, and Current Affairs routes", () => {
  it("renders CentersPage with Old Rajendra Nagar and contact phone", async () => {
    const html = renderToStaticMarkup(await CentersPage());
    expect(html).toContain("Old Rajendra Nagar");
    expect(html).toContain("9811293743");
  });

  it("exports static center params and renders delhi-rajendra-nagar detail", async () => {
    expect(centerDynamicParams).toBe(false);
    const params = await generateCenterStaticParams();
    expect(params.some((p) => p.id === "delhi-rajendra-nagar")).toBe(true);
    expect(params.some((p) => p.id === "bhopal")).toBe(true);
    expect(params.some((p) => p.id === "indore")).toBe(true);

    const detailEl = await CenterDetailPage({
      params: Promise.resolve({ id: "delhi-rajendra-nagar" }),
    });
    const html = renderToStaticMarkup(detailEl);
    expect(html).toContain("20B, First Floor Old Rajender Nagar");
    expect(html).toContain("9811293743");
  });

  it("renders UpscHubPage and exports static params for UpscTopicPage", async () => {
    const hubHtml = renderToStaticMarkup(await UpscHubPage());
    expect(hubHtml).toContain("UPSC Exam Hub");
    expect(hubHtml).toContain("https://www.ksgindia.com/mock");

    expect(upscTopicDynamicParams).toBe(false);
    const topicParams = await generateUpscTopicStaticParams();
    for (const topic of [
      "syllabus",
      "book-list",
      "prelims",
      "mains",
      "interviews",
      "notification",
      "pyqs",
    ]) {
      expect(topicParams.some((p) => p.topic === topic)).toBe(true);
    }
    // Keep UpscTopicPage referenced so unused-import lint checks stay clean
    expect(typeof UpscTopicPage).toBe("function");
  });

  it("renders CurrentAffairsPage and CurrentConnectPage with Current Connect and HIeFeeds", async () => {
    const affairsHtml = renderToStaticMarkup(await CurrentAffairsPage());
    expect(affairsHtml).toContain("Current Connect");
    expect(affairsHtml).toContain("HIeFeeds");

    const connectHtml = renderToStaticMarkup(await CurrentConnectPage());
    expect(connectHtml).toContain("Current Connect");
    expect(connectHtml).toContain("HIeFeeds");
  });
});
