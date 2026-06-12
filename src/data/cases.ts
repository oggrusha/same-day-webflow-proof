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
  visual: {
    image: string;
    scene: string;
    previewTitle: string;
    previewSubtitle: string;
    chips: string[];
  };
};

export const cases: ProofCase[] = [
  {
    slug: "auto-body",
    title: "Auto Body Lead Gen Landing — CRO + Local SEO Demo",
    kicker: "Emergency intent / local service / tracking placeholders",
    goal: "Use this link when a job asks for auto-body, repair-shop, or local-service CRO work.",
    labels: ["Demo build", "Proof concept", "No client data"],
    problem:
      "A repair-shop page often hides the call button under galleries, review widgets, and desktop-only spacing. The first pass needs the phone number, quote form, and service area in front of the visitor.",
    buildGoal:
      "Build the mobile lead path first: emergency headline, call CTA, quote form, trust row, service cards, and a neighborhood-page pattern.",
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
    visual: {
      image: "/assets/auto-body-hero.png",
      scene: "Auto Body",
      previewTitle: "Auto Body Repair in Los Angeles",
      previewSubtitle: "/auto-body-repair-in-pacoima-ca",
      chips: ["Demo proof - not a client result", "Lead form", "LocalBusiness", "CallRail DNI"],
    },
  },
  {
    slug: "local-service",
    title: "Local Service Rescue Page — Calls, Forms, Mobile",
    kicker: "Emergency plumbing demo / service calls / mobile QA",
    goal: "Use this link for emergency plumbing, dental repair, HVAC, locksmith, and similar call-first jobs.",
    labels: ["Demo build", "Example structure", "No client data"],
    problem:
      "Local-service visitors usually land from mobile search while they are trying to solve one problem. If the call button, service area, or form is buried, they leave.",
    buildGoal:
      "Build a compact emergency-service page with click-to-call, a short form, map/trust placeholders, FAQ, and local SEO basics.",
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
    visual: {
      image: "/assets/local-service.png",
      scene: "Local Service",
      previewTitle: "Emergency service page",
      previewSubtitle: "Mobile CTA / booking form / service area",
      chips: ["Demo proof - not a client result", "Emergency CTA", "Short form", "FAQ strip"],
    },
  },
  {
    slug: "b2b-health",
    title: "B2B Health Science Webflow Site — 5-Page Structure",
    kicker: "Webflow-ready / compliance-safe / CMS resources",
    goal: "Use this link for small B2B health-science Webflow jobs that need structure before polish.",
    labels: ["Proof concept", "Example structure", "No client data"],
    problem:
      "Health-science pages need credibility without loose medical claims. Buyers still need a clear path through the product, proof placeholders, resources, and contact flow.",
    buildGoal:
      "Map a five-page Webflow-style site: homepage, service/product sections, credibility blocks, compliance-safe placeholders, CMS-ready resources, and contact CTA.",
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
    visual: {
      image: "/assets/b2b-health.png",
      scene: "B2B Health",
      previewTitle: "B2B health science Webflow structure",
      previewSubtitle: "Category clarity / resources CMS / contact CTA",
      chips: ["Demo proof - not a client result", "Compliance-safe", "CMS resources", "No medical claims"],
    },
  },
  {
    slug: "shopify-rescue",
    title: "Shopify Product Page Rescue — Theme/CSS/Liquid Fix Demo",
    kicker: "Theme-safe / product CTA / CSS and Liquid notes",
    goal: "Use this link for Shopify theme cleanup, CSS fixes, Liquid edits, and product-page rescue jobs.",
    labels: ["Demo build", "Proof concept", "No client data"],
    problem:
      "A product page can look broken after theme edits: cramped mobile layout, weak buy box hierarchy, hidden delivery details, and fragile custom CSS applied directly to the live theme.",
    buildGoal:
      "Show a theme-safe fix path with before/after cards, sticky product CTA, trust/FAQ areas, and staging notes before live theme changes.",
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
    visual: {
      image: "/assets/shopify-rescue.png",
      scene: "Shopify",
      previewTitle: "Product page rescue",
      previewSubtitle: "Duplicate theme first / scoped CSS / rollback notes",
      chips: ["Demo proof - not a client result", "Sticky CTA", "Scoped CSS", "Duplicate theme"],
    },
  },
  {
    slug: "agency-overflow",
    title: "Agency Overflow Support — Webflow/Framer/Shopify",
    kicker: "White-label / small tasks / clean handoff",
    goal: "Use this link when an agency needs a builder for scoped Webflow, Framer, or Shopify tasks.",
    labels: ["Example structure", "Proof concept", "No client data"],
    problem:
      "Agencies often need help with the small tickets that block delivery: Webflow sections, responsive fixes, Shopify CSS, Framer cleanup, QA passes, and handoff notes.",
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
    visual: {
      image: "/assets/agency-overflow.png",
      scene: "Agency",
      previewTitle: "Agency overflow task board",
      previewSubtitle: "Tickets / QA / Loom placeholder / handoff",
      chips: ["Demo proof - not a client result", "White-label", "QA checklist", "Change list"],
    },
  },
];

export function getCase(slug: string) {
  return cases.find((proofCase) => proofCase.slug === slug);
}
