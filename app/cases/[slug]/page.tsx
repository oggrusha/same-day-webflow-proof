import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCase, type ProofCase } from "@/src/data/cases";
import { contact } from "@/src/data/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cases.map((proofCase) => ({ slug: proofCase.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const proofCase = getCase(slug);

  if (!proofCase) {
    return {};
  }

  return {
    title: proofCase.title,
    description: proofCase.goal,
    openGraph: {
      title: proofCase.title,
      description: proofCase.goal,
      type: "article",
    },
  };
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="soft-card rounded-lg p-6">
      <h2 className="text-xl font-black text-[#f5f0e8]">{title}</h2>
      <ul className="mt-5 grid gap-3">
        {items.map((item) => (
          <li className="flex gap-3 leading-7 text-[#b7b0a4]" key={item}>
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#d2a84f]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BrowserChrome({ children }: { children: ReactNode }) {
  return (
    <div className="mock-browser">
      <div className="mock-browser__bar">
        <span />
        <span />
        <span />
        <strong>Demo proof structure - not a client result</strong>
      </div>
      {children}
    </div>
  );
}

function AutoBodyVisual({ proofCase }: { proofCase: ProofCase }) {
  return (
    <BrowserChrome>
      <div className="case-visual case-visual--auto" style={{ backgroundImage: `url(${proofCase.visual.image})` }}>
        <div className="case-visual__shade" />
        <div className="case-preview-grid relative z-10">
          <div>
            <p className="eyebrow">Emergency intent / local SEO</p>
            <h2>Auto Body Repair in Los Angeles</h2>
            <p>Fast quote path, mobile call bar, insurance-friendly trust row, and a local page URL pattern.</p>
            <div className="trust-row">
              {["4.8 rating placeholder", "Insurance-friendly", "Local shop", "Mobile-first QA"].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="service-grid">
              {["Collision repair", "Bumper repair", "Paint repair", "Dent repair"].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="url-preview">/auto-body-repair-in-pacoima-ca</div>
          </div>
          <div className="lead-form-card">
            <h3>Damage quote</h3>
            {["Name", "Phone", "Zip", "Damage description"].map((field) => (
              <div className="form-line" key={field}>{field}</div>
            ))}
            <div className="demo-callbar">Demo call bar</div>
          </div>
        </div>
        <div className="tracking-strip relative z-10">
          {["LocalBusiness", "Service", "CallRail DNI", "GTM", "GA4", "Meta Pixel"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </BrowserChrome>
  );
}

function ShopifyVisual({ proofCase }: { proofCase: ProofCase }) {
  return (
    <BrowserChrome>
      <div className="case-visual case-visual--shopify" style={{ backgroundImage: `url(${proofCase.visual.image})` }}>
        <div className="case-visual__shade" />
        <div className="rescue-grid relative z-10">
          <article>
            <p className="eyebrow">Before</p>
            <h3>Cramped product page</h3>
            <p>Weak CTA, hidden delivery info, fragile global CSS, unclear mobile hierarchy.</p>
          </article>
          <article>
            <p className="eyebrow">After</p>
            <h3>Theme-safe rescue</h3>
            <p>Clear buy box, sticky CTA, delivery/returns trust, scoped selectors, rollback note.</p>
          </article>
        </div>
        <div className="tracking-strip relative z-10">
          {["Duplicate theme first", "Rollback notes", "Scoped CSS", "Liquid sections"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </BrowserChrome>
  );
}

function B2BHealthVisual({ proofCase }: { proofCase: ProofCase }) {
  return (
    <BrowserChrome>
      <div className="case-visual case-visual--b2b" style={{ backgroundImage: `url(${proofCase.visual.image})` }}>
        <div className="case-visual__shade" />
        <div className="enterprise-map relative z-10">
          {["Category clarity", "Credibility blocks", "Resources CMS", "Contact CTA"].map((item) => (
            <div key={item}>
              <span />
              <strong>{item}</strong>
              <small>Compliance-safe placeholder copy</small>
            </div>
          ))}
        </div>
        <div className="tracking-strip relative z-10">
          {["No medical claims", "No PHI", "Evidence placeholders", "CMS-ready"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </BrowserChrome>
  );
}

function LocalServiceVisual({ proofCase }: { proofCase: ProofCase }) {
  return (
    <BrowserChrome>
      <div className="case-visual case-visual--local" style={{ backgroundImage: `url(${proofCase.visual.image})` }}>
        <div className="case-visual__shade" />
        <div className="phone-mock relative z-10">
          <div className="phone-notch" />
          <h2>Emergency service near you</h2>
          <div className="demo-callbar">Demo call bar</div>
          {["Name", "Phone", "Zip / area"].map((field) => (
            <div className="form-line" key={field}>{field}</div>
          ))}
          <div className="map-block">Map / service-area placeholder</div>
          <div className="faq-strip">FAQ: response time / access / radius</div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function AgencyVisual({ proofCase }: { proofCase: ProofCase }) {
  return (
    <BrowserChrome>
      <div className="case-visual case-visual--agency" style={{ backgroundImage: `url(${proofCase.visual.image})` }}>
        <div className="case-visual__shade" />
        <div className="task-board relative z-10">
          {["Webflow section", "Shopify CSS", "Framer cleanup", "Mobile QA"].map((ticket) => (
            <article key={ticket}>
              <strong>{ticket}</strong>
              <span>Assigned / scoped / ready for handoff</span>
            </article>
          ))}
        </div>
        <div className="tracking-strip relative z-10">
          {["QA checklist", "Loom placeholder", "Change list", "White-label handoff", "No client comms unless requested"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </BrowserChrome>
  );
}

function CaseVisual({ proofCase }: { proofCase: ProofCase }) {
  if (proofCase.slug === "auto-body") return <AutoBodyVisual proofCase={proofCase} />;
  if (proofCase.slug === "shopify-rescue") return <ShopifyVisual proofCase={proofCase} />;
  if (proofCase.slug === "b2b-health") return <B2BHealthVisual proofCase={proofCase} />;
  if (proofCase.slug === "local-service") return <LocalServiceVisual proofCase={proofCase} />;
  return <AgencyVisual proofCase={proofCase} />;
}

export default async function CasePage({ params }: PageProps) {
  const { slug } = await params;
  const proofCase = getCase(slug);

  if (!proofCase) {
    notFound();
  }

  return (
    <div className="case-page-shell">
      <section className="container-x py-14 md:py-20">
        <Link className="focus-ring text-sm font-black text-[#d2a84f]" href="/#proof">
          Back to proof cases
        </Link>
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <p className="eyebrow">{proofCase.kicker}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-[#f5f0e8] md:text-6xl">
              {proofCase.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[#c9c1b4]">{proofCase.goal}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {proofCase.visual.chips.map((label) => (
                <span
                  className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-xs font-bold text-[#b7b0a4]"
                  key={label}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          <CaseVisual proofCase={proofCase} />
        </div>
      </section>

      <section className="border-t border-white/10 py-12">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          <article className="soft-card rounded-lg p-6">
            <h2 className="text-xl font-black text-[#f5f0e8]">Problem</h2>
            <p className="mt-4 leading-8 text-[#b7b0a4]">{proofCase.problem}</p>
          </article>
          <article className="soft-card rounded-lg p-6">
            <h2 className="text-xl font-black text-[#f5f0e8]">Build goal</h2>
            <p className="mt-4 leading-8 text-[#b7b0a4]">{proofCase.buildGoal}</p>
          </article>
        </div>
      </section>

      <section className="section-pad border-t border-white/10">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          <DetailBlock title="Page sections" items={proofCase.pageSections} />
          <DetailBlock title="Conversion logic" items={proofCase.conversionLogic} />
          <DetailBlock title="Technical notes" items={proofCase.technicalNotes} />
          <DetailBlock title="What I would deliver" items={proofCase.deliverables} />
        </div>
      </section>

      <div className="mobile-case-bar sm:hidden">
        <div className="button-secondary px-3 text-sm" aria-label="Demo call bar">
          Demo call bar
        </div>
        <a
          className="button-primary focus-ring px-3 text-sm"
          href={`mailto:${contact.email}?subject=${encodeURIComponent(proofCase.title)}`}
        >
          Send brief
        </a>
      </div>

      <section className="border-t border-white/10 py-14">
        <div className="container-x soft-card rounded-lg p-7 md:p-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-[#f5f0e8]">
                Want this adapted to a live page?
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-[#b7b0a4]">
                Send the URL, access constraints, and the smallest business outcome this pass needs.
              </p>
            </div>
            <a
              className="button-primary focus-ring"
              href={`mailto:${contact.email}?subject=${encodeURIComponent(proofCase.title)}`}
            >
              Contact from this case
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
