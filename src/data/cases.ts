export type ProofCase = {
  slug: string;
  title: string;
  kicker: string;
  goal: string;
  labels: string[];
  problem: string;
  buildGoal: string;
  pageSections: string[];
  conversionLogic: string[];
  technicalNotes: string[];
  deliverables: string[];
  spotlight: {
    title: string;
    items: string[];
  };
};

export const cases: ProofCase[] = [
  {
    slug: "auto-body",
    title: "Auto Body Lead Gen Landing — CRO + Local SEO Demo",
    kicker: "Emergency intent / local service / tracking placeholders",
    goal: "This page is for applying to auto-body and local-service CRO jobs.",
    labels: ["Demo build", "Proof concept", "No client data"],
    problem:
      "Many repair pages bury the emergency action behind slow galleries, thin trust copy, and desktop-first forms. A same-day rescue needs to make the phone call, quote request, and service area obvious immediately.",
    buildGoal:
      "Create a fast mobile-first lead page with emergency intent above the fold, a visible form, service cards, trust signals, and a repeatable neighborhood page structure.",
    pageSections: [
      "Above-the-fold emergency intent with phone CTA and quote CTA",
      "Sticky mobile click-to-call bar",
      "Lead form: name, phone, zip, damage description",
      "Trust row: rating, review count, insurance-friendly, local shop",
      "Service cards for collision repair, dents, paint, bumper repair",
      "Neighborhood landing page template example",
      "FAQ and handoff notes",
    ],
    conversionLogic: [
      "Make call and quote actions available before browsing work examples.",
      "Ask only for fields needed to qualify the first response.",
      "Use insurance-friendly and local-shop signals without inventing client results.",
      "Repeat neighborhood intent with a reusable local page pattern.",
    ],
    technicalNotes: [
      "LocalBusiness + Service schema placeholder explanation included for real business details.",
      "CallRail DNI placeholder for phone-number swap after account access.",
      "GTM / GA4 / Meta Pixel placeholders for lead and click events.",
      "Fast mobile-first layout with no stock media dependency.",
    ],
    deliverables: [
      "Responsive landing page structure",
      "Mobile call bar",
      "Lead form markup and labels",
      "Tracking placeholder map",
      "Local SEO/schema notes",
      "Handoff checklist",
    ],
    spotlight: {
      title: "Auto-body form fields",
      items: ["Name", "Phone", "Zip", "Damage description"],
    },
  },
  {
    slug: "local-service",
    title: "Local Service Rescue Page — Calls, Forms, Mobile",
    kicker: "Emergency plumbing demo / service calls / mobile QA",
    goal: "This proof shows a practical rescue structure for urgent local-service pages.",
    labels: ["Demo build", "Example structure", "No client data"],
    problem:
      "Local-service visitors often arrive from mobile search with an immediate problem. If the call button, service area, form, and trust cues are hard to find, the page loses the lead.",
    buildGoal:
      "Build a compact emergency plumbing-style page that prioritizes click-to-call, a short form, map/trust placeholders, FAQ, and local SEO basics.",
    pageSections: [
      "Mobile CTA bar",
      "Short emergency service form",
      "Map and service-area placeholder",
      "Review/trust section without fake quotes",
      "FAQ for response time, pricing, access, and service radius",
      "Basic local SEO checklist",
    ],
    conversionLogic: [
      "Keep the primary action visible on small screens.",
      "Use trust placeholders that can be swapped for real business data.",
      "Answer common objections before the form.",
      "Keep each section short enough for mobile scanning.",
    ],
    technicalNotes: [
      "Use tel/mailto-ready CTAs until real booking software is provided.",
      "Reserve a map block without loading third-party scripts by default.",
      "Add metadata that matches the service page intent.",
      "Keep form fields accessible with visible labels.",
    ],
    deliverables: [
      "Mobile-first page",
      "Form and call CTA",
      "Local SEO checklist",
      "FAQ section",
      "Trust/map placeholder notes",
    ],
    spotlight: {
      title: "Local SEO checklist",
      items: ["Service + city title", "NAP placeholder", "FAQ content", "Schema notes"],
    },
  },
  {
    slug: "b2b-health",
    title: "B2B Health Science Webflow Site — 5-Page Structure",
    kicker: "Webflow-ready / compliance-safe / CMS resources",
    goal: "This proof shows the information architecture for a small B2B health-science Webflow build.",
    labels: ["Proof concept", "Example structure", "No client data"],
    problem:
      "Technical health-science companies need credibility and clarity, but the copy must avoid unsupported medical claims. The site structure has to guide buyers without overpromising.",
    buildGoal:
      "Map a five-page Webflow-style site with a clear homepage, service/product pages, credibility blocks, compliance-safe placeholders, CMS-ready resources, and a simple CTA flow.",
    pageSections: [
      "Homepage: category, problem, product/service overview, credibility, CTA",
      "Product or service detail sections",
      "Compliance-safe copy placeholder blocks",
      "Resources/news CMS template",
      "About/credibility page outline",
      "Contact CTA flow",
    ],
    conversionLogic: [
      "Lead with category clarity before technical depth.",
      "Separate evidence placeholders from claims.",
      "Give procurement and scientific evaluators different scan paths.",
      "Use repeated CTAs that request a conversation, not a consumer-style purchase.",
    ],
    technicalNotes: [
      "CMS-ready resource/news cards can map to Webflow collections.",
      "No PHI, patient data, medical advice, or unsupported outcomes.",
      "Metadata should describe the company category, not make regulated claims.",
      "Reusable section model for five-page builds.",
    ],
    deliverables: [
      "Five-page sitemap",
      "Homepage section plan",
      "Reusable credibility blocks",
      "CMS resource template",
      "Compliance-safe copy notes",
    ],
    spotlight: {
      title: "Five-page map",
      items: ["Home", "Solutions", "Resources", "About", "Contact"],
    },
  },
  {
    slug: "shopify-rescue",
    title: "Shopify Product Page Rescue — Theme/CSS/Liquid Fix Demo",
    kicker: "Theme-safe / product CTA / CSS and Liquid notes",
    goal: "This proof is for Shopify theme, CSS, Liquid, and conversion rescue tasks.",
    labels: ["Demo build", "Proof concept", "No client data"],
    problem:
      "A product page can look broken after theme edits: cramped mobile layout, weak buy box hierarchy, hidden delivery details, and fragile custom CSS applied directly to the live theme.",
    buildGoal:
      "Show a theme-safe rescue structure with before/after cards, a sticky product CTA, trust/FAQ areas, and notes for staging before live theme changes.",
    pageSections: [
      "Broken product page problem framing",
      "Before/after style cards",
      "Sticky product CTA",
      "FAQ, reviews, delivery, and returns trust blocks",
      "Theme-safe fix notes",
      "Duplicate theme/staging warning",
      "CSS/Liquid/custom section notes",
    ],
    conversionLogic: [
      "Make product title, price, variants, and add-to-cart readable first.",
      "Move trust and delivery details near the buying decision.",
      "Avoid visual fixes that create theme maintenance debt.",
      "Document every changed template, section, and CSS selector.",
    ],
    technicalNotes: [
      "Duplicate the theme or work in staging before editing production.",
      "Prefer scoped CSS and custom sections over brittle global overrides.",
      "Liquid changes should include rollback notes.",
      "Tracking hooks can be mapped for add-to-cart and checkout clicks.",
    ],
    deliverables: [
      "Before/after issue map",
      "Scoped CSS plan",
      "Liquid/custom section notes",
      "Sticky CTA pattern",
      "Theme handoff checklist",
    ],
    spotlight: {
      title: "Rescue focus",
      items: ["Mobile hierarchy", "Variant clarity", "Sticky CTA", "Theme-safe rollback"],
    },
  },
  {
    slug: "agency-overflow",
    title: "Agency Overflow Support — Webflow/Framer/Shopify",
    kicker: "White-label / small tasks / clean handoff",
    goal: "This proof is for agencies that need fast implementation support without adding client-management load.",
    labels: ["Example structure", "Proof concept", "No client data"],
    problem:
      "Agencies often need a reliable builder for small scoped tasks: Webflow sections, responsive fixes, Shopify CSS, Framer cleanup, QA passes, and handoff documentation.",
    buildGoal:
      "Present a white-label support structure with task types, a QA checklist, Loom/change-list placeholders, and clear boundaries around client communication.",
    pageSections: [
      "White-label positioning",
      "Small tasks list",
      "Handoff checklist",
      "Loom/change-list placeholder",
      "QA checklist",
      "No client communication if not needed",
    ],
    conversionLogic: [
      "Reduce agency risk by showing scope control and documentation.",
      "Make it easy to assign a task without a discovery call.",
      "Show QA discipline for mobile, forms, links, and tracking placeholders.",
      "Keep communication through the agency unless otherwise requested.",
    ],
    technicalNotes: [
      "Works best with prepared tickets, Figma links, staging access, and brand rules.",
      "Can provide change lists instead of client-facing strategy docs.",
      "No secrets should be sent through screenshots or public notes.",
      "Each task ends with a focused handoff summary.",
    ],
    deliverables: [
      "Scoped task pass",
      "Responsive QA notes",
      "Change list",
      "Loom placeholder",
      "Agency handoff checklist",
    ],
    spotlight: {
      title: "Small task menu",
      items: ["Webflow section", "Framer cleanup", "Shopify CSS", "Mobile QA"],
    },
  },
];

export function getCase(slug: string) {
  return cases.find((proofCase) => proofCase.slug === slug);
}
