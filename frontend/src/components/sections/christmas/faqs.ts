import type { Faq } from "@/lib/content/faqs";

/**
 * Questions of the Christmas Giving 2026 page. The FAQ section shows them and the page also sends them to search
 * engines as FAQ structured data, so the two always match.
 */
export const christmasFaqs: Faq[] = [
  {
    question: "What is the Christmas Giving 2026 campaign?",
    answer:
      "Open Arms Christmas Giving 2026 is a holiday campaign created to help bring joy, hope, and encouragement to children and young people in foster care.",
  },
  {
    question: "How will my donation be used?",
    answer:
      "Donations help support Christmas gift boxes, holiday giving efforts, and meaningful support for children and young people in care.",
  },
  {
    question: "Can I make a recurring (monthly) gift?",
    answer: "Yes. Supporters can choose one-time or recurring monthly giving through the donation form.",
  },
  {
    question: "Can my workplace or community group get involved?",
    answer:
      "Absolutely. Groups, churches, businesses, and community partners can help by donating, sharing the campaign, or organizing collective giving.",
  },
];
