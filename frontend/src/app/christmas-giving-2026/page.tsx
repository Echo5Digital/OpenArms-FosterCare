import type { Metadata } from "next";
import { pageSchema } from "@/lib/schema";
import { christmasFaqs } from "@/components/sections/christmas/faqs";
import { ChristmasGivingPage as ChristmasGivingContent } from "@/components/sections/christmas-giving-page";

const title = "Christmas Giving 2026 – Open Arms Foster Care";
const description =
  "Help make Christmas brighter for children in foster care. Join Open Arms Foster Care's Christmas Giving 2026 campaign and share the joy of giving.";

export const metadata: Metadata = {
  // the full title already carries the brand, so skip the "| Open Arms Foster Care" suffix from the layout template
  title: { absolute: title },
  description,
  keywords: [
    "Christmas donations for foster children",
    "foster care Christmas gifts",
    "holiday giving campaign",
    "support foster children",
  ],
  alternates: { canonical: "/christmas-giving-2026" },
  openGraph: { title, description, url: "/christmas-giving-2026" },
};

export default function ChristmasGiving2026Page() {
  const schema = pageSchema({
    path: "/christmas-giving-2026",
    name: title,
    description,
    breadcrumb: "Christmas Giving 2026",
    faqs: christmasFaqs,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ChristmasGivingContent />
    </>
  );
}
