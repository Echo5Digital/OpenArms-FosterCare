import { siteConfig } from "@/lib/site-config";
import { organizationSchema, pageSchema, pageUrl } from "@/lib/schema";
import { christmasFaqs } from "./faqs";
import { DONATE_URL } from "./shared";

const PATH = "/christmas-giving-2026";

/** Search terms of the page, used for its meta keywords and in its structured data. */
export const christmasKeywords = [
  "Christmas donations for foster children",
  "foster care Christmas gifts",
  "holiday giving campaign",
  "support foster children",
];

/** Absolute URL of a file in /public (some of the file names contain spaces). */
const asset = (file: string) => `${siteConfig.url}/${encodeURIComponent(file)}`;

/** The Donorbox page without the editor-preview parameters that the link used on the page still carries. */
function donateUrl() {
  const url = new URL(DONATE_URL);
  url.searchParams.delete("preview");
  url.searchParams.delete("save");
  return url.toString();
}

/**
 * Structured data (JSON-LD) of the Christmas Giving 2026 page. The usual page, breadcrumb and FAQ nodes, plus what is
 * special to this page: its keywords and main picture, the campaign video, and a donate action that points at the
 * Donorbox form. Everything refers to the site's organization node by its id, so nothing is repeated.
 */
export function christmasPageSchema({ title, description }: { title: string; description: string }) {
  const url = pageUrl(PATH);
  const orgId = organizationSchema()["@id"];
  const videoId = `${url}#video`;

  const video = {
    "@type": "VideoObject",
    "@id": videoId,
    name: "Open Arms Christmas Giving 2026 campaign video",
    description:
      "For some children, Christmas doesn't feel like Christmas. This short film introduces the Open Arms Christmas Giving 2026 campaign, which brings joy, belonging, and hope to children and young people in foster care.",
    thumbnailUrl: asset("christmas-giving-2026-video-thumbnail.jpg"),
    uploadDate: "2026-12-03",
    duration: "PT38S",
    contentUrl: asset("Open holiday giving.mp4"),
    inLanguage: "en-US",
    publisher: { "@id": orgId },
  };

  const donate = {
    "@type": "DonateAction",
    name: "Donate to Open Arms Christmas Giving 2026",
    description:
      "Give a one-time or monthly gift to help provide Christmas gift boxes and support for children and young people in foster care.",
    recipient: { "@id": orgId },
    target: {
      "@type": "EntryPoint",
      urlTemplate: donateUrl(),
      actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"],
    },
  };

  const base = pageSchema({
    path: PATH,
    name: title,
    description,
    breadcrumb: "Christmas Giving 2026",
    imageUrl: asset("OpenArms Foster Care Christmas Banner.jpeg"),
    faqs: christmasFaqs,
    extra: [video],
  });

  return {
    ...base,
    "@graph": base["@graph"].map((node) =>
      node["@type"] === "WebPage"
        ? { ...node, keywords: christmasKeywords.join(", "), video: { "@id": videoId }, potentialAction: donate }
        : node,
    ),
  };
}
