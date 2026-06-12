import Link from "next/link";
import { cases, type ProofCase } from "@/src/data/cases";
import { contact, faqs, pricing, processSteps, services } from "@/src/data/site";

const mailto = `mailto:${contact.email}?subject=Same-day%20site%20rescue&body=Page%20link%3A%0AScope%3A%0ATimeline%3A`;

const marqueeItems = [
  "Webflow build",
  "CRO landing",
  "Shopify rescue",
  "Mobile QA",
  "CMS templates",
  "Tracking placeholders",
  "Handoff notes",
  "Agency overflow",
];

function SectionHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black leading-tight text-[#f5f0e8] md:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-[#b7b0a4]">{text}</p>
    </div>
  );
}

function MiniPreview({ proofCase, compact = false }: { proofCase: ProofCase; compact?: boolean }) {
  return (
    <div
      className={`mini-preview ${compact ? "min-h-44" : "min-h-64"}`}
      style={{ backgroundImage: `url(${proofCase.visual.image})` }}
      aria-label={`${proofCase.visual.scene} visual preview`}
    >
      <div className="mini-preview__shade" />
      <div className="relative z-10 flex h-full min-h-44 flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1 text-xs font-black uppercase text-[#f5f0e8]">
            {proofCase.visual.scene}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#73c5a0]" aria-hidden="true" />
        </div>
        <div>
          <p className="max-w-sm text-xl font-black leading-tight text-[#f5f0e8]">
            {proofCase.visual.previewTitle}
          </p>
          <p className="mt-2 text-sm font-bold text-[#d2a84f]">{proofCase.visual.previewSubtitle}</p>
        </div>
      </div>
    </div>
  );
}

function ProofCockpit() {
  const featured = cases[0];

  return (
    <div className="cockpit-frame">
      <div className="cockpit-topbar">
        <div className="flex gap-2" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p>proof cockpit / static demo scenes</p>
      </div>
      <div className="cockpit-grid">
        <div className="cockpit-main">
          <MiniPreview proofCase={featured} />
          <div className="cockpit-browser">
            <div className="browser-row">
              <span>/auto-body-repair-in-pacoima-ca</span>
              <strong>Demo proof</strong>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {["Name", "Phone", "Zip", "Damage description"].map((field) => (
                <div className="rounded-md border border-white/15 bg-black/30 p-3 text-xs font-black text-[#f5f0e8]" key={field}>
                  {field}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="cockpit-side">
          {cases.slice(1).map((proofCase) => (
            <Link
              className="cockpit-chip focus-ring"
              href={`/cases/${proofCase.slug}`}
              key={proofCase.slug}
            >
              <span>{proofCase.visual.scene}</span>
              <small>{proofCase.visual.previewSubtitle}</small>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MarqueeStrip() {
  return (
    <div className="marquee-shell" aria-label="Services">
      <div className="marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function BeforeAfter() {
  return (
    <section className="section-pad border-t border-white/10">
      <div className="container-x">
        <SectionHeader
          eyebrow="Before / after"
          title="A rescue pass should make the next action obvious."
          text="The point is not to decorate a broken page. It is to move the CTA, shorten the path, mark tracking, and leave notes someone can inspect."
        />
        <div className="comparison-grid">
          <article className="comparison-panel comparison-panel--before">
            <p className="eyebrow">Before</p>
            <h3>Buried work</h3>
            {["CTA below the fold", "Broken mobile spacing", "Unclear form", "No tracking map"].map(
              (item) => (
                <div className="comparison-row" key={item}>
                  <span aria-hidden="true" />
                  {item}
                </div>
              ),
            )}
          </article>
          <article className="comparison-panel comparison-panel--after">
            <p className="eyebrow">After</p>
            <h3>Reviewable handoff</h3>
            {["Visible CTA", "Short form", "Mobile QA", "Event placeholders", "Handoff note"].map(
              (item) => (
                <div className="comparison-row" key={item}>
                  <span aria-hidden="true" />
                  {item}
                </div>
              ),
            )}
          </article>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="container-x flex min-h-[calc(100dvh-4rem)] flex-col justify-center py-16">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div>
            <p className="eyebrow">Same-Day Site Rescue</p>
            <h1 className="hero-title mt-5 text-5xl font-black leading-[0.94] text-[#f5f0e8] sm:text-6xl md:text-8xl">
              I build urgent <em>Webflow</em>, landing and Shopify pages that need to convert.
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-[#c9c1b4]">
              Proof-first builds for prepared briefs: mobile CTA, lead forms, CMS templates,
              tracking placeholders, and handoff notes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="button-primary focus-ring" href={mailto}>
                Send me the broken page
              </a>
              <a className="button-secondary focus-ring" href="#proof">
                View proof cases
              </a>
            </div>
          </div>
          <ProofCockpit />
        </div>
        <div className="mt-12 grid gap-3 border-y border-white/10 py-5 text-sm font-bold text-[#c9c1b4] sm:grid-cols-2 lg:grid-cols-4">
          {["Same-day scope", "Mobile-first QA", "Clean handoff", "No fake rebuilds"].map(
            (item) => (
              <div className="flex items-center gap-3" key={item}>
                <span className="h-2 w-2 rounded-full bg-[#73c5a0]" aria-hidden="true" />
                {item}
              </div>
            ),
          )}
        </div>
      </section>

      <MarqueeStrip />
      <BeforeAfter />

      <section className="section-pad border-t border-white/10" id="services">
        <div className="container-x">
          <SectionHeader
            eyebrow="Services"
            title="Small scopes I can actually finish."
            text="The offer stays narrow on purpose: page builds, fixes, and conversion passes with enough QA to hand over without a long call."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {services.map((service) => (
              <div className="proof-tile soft-card rounded-lg p-5" key={service}>
                <div className="mb-5 h-1.5 w-12 rounded-full bg-[#d2a84f]" />
                <h3 className="text-lg font-black leading-7 text-[#f5f0e8]">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/10" id="proof">
        <div className="container-x">
          <SectionHeader
            eyebrow="Proof cases"
            title="Image-backed proof pages for proposal links."
            text="Each card opens a demo structure. No fake results, no fake client names, no invented screenshots."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {cases.map((proofCase) => (
              <Link
                className="proof-tile soft-card focus-ring group rounded-lg p-4 transition duration-200 hover:-translate-y-1 hover:border-[#d2a84f]/50"
                href={`/cases/${proofCase.slug}`}
                key={proofCase.slug}
              >
                <MiniPreview proofCase={proofCase} compact />
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#d2a84f]/30 bg-[#d2a84f]/10 px-3 py-1 text-xs font-bold text-[#d2a84f]">
                    Demo proof - not a client result
                  </span>
                  {proofCase.labels.map((label) => (
                    <span
                      className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-[#b7b0a4]"
                      key={label}
                    >
                      {label}
                    </span>
                  ))}
                </div>
                <h3 className="mt-5 text-2xl font-black leading-tight text-[#f5f0e8]">
                  {proofCase.title}
                </h3>
                <p className="mt-3 text-sm font-bold text-[#d2a84f]">{proofCase.kicker}</p>
                <p className="mt-4 leading-7 text-[#b7b0a4]">{proofCase.goal}</p>
                <span className="mt-6 inline-flex font-black text-[#f5f0e8] group-hover:text-[#d2a84f]">
                  Open case
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/10" id="pricing">
        <div className="container-x">
          <SectionHeader
            eyebrow="Fixed scope pricing"
            title="Simple entry points for urgent work."
            text="These are starting scopes for application conversations. If the job is bigger, I split the first useful pass from the later rebuild."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {pricing.map((card) => (
              <article className="proof-tile soft-card rounded-lg p-6" key={card.name}>
                <h3 className="text-xl font-black text-[#f5f0e8]">{card.name}</h3>
                <p className="font-editorial mt-4 text-3xl font-semibold text-[#d2a84f]">
                  {card.price}
                </p>
                <p className="mt-4 text-sm leading-6 text-[#b7b0a4]">{card.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/10">
        <div className="container-x">
          <SectionHeader
            eyebrow="Process"
            title="A short loop with a visible finish line."
            text="I need the link, assets, and target outcome first. Then I keep the fix small enough to review."
          />
          <ol className="grid gap-4 md:grid-cols-5">
            {processSteps.map((step, index) => (
              <li className="soft-card rounded-lg p-5" key={step}>
                <span className="text-sm font-black text-[#d2a84f]">0{index + 1}</span>
                <p className="mt-3 text-base font-black leading-7 text-[#f5f0e8]">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad border-t border-white/10" id="contact">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
              Send the page, the brief, and the part that is blocking launch.
            </h2>
          </div>
          <div className="soft-card rounded-lg p-6">
            <dl className="grid gap-5">
              <div>
                <dt className="text-sm font-black text-[#d2a84f]">Email</dt>
                <dd className="mt-1 break-words text-lg font-bold text-[#f5f0e8]">
                  <a className="focus-ring hover:text-[#d2a84f]" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-black text-[#d2a84f]">Telegram</dt>
                <dd className="mt-1 text-lg font-bold text-[#f5f0e8]">{contact.telegram}</dd>
              </div>
              <div>
                <dt className="text-sm font-black text-[#d2a84f]">GitHub</dt>
                <dd className="mt-1 break-words text-lg font-bold text-[#f5f0e8]">
                  <a className="focus-ring hover:text-[#d2a84f]" href={contact.github}>
                    {contact.github}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/10">
        <div className="container-x">
          <SectionHeader
            eyebrow="FAQ"
            title="Straight answers before access changes hands."
            text="A small fix needs boring clarity: what is broken, what changes, and what gets checked before handoff."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <article className="soft-card rounded-lg p-6" key={faq.question}>
                <h3 className="text-lg font-black text-[#f5f0e8]">{faq.question}</h3>
                <p className="mt-3 leading-7 text-[#b7b0a4]">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-16">
        <div className="container-x soft-card rounded-lg p-7 md:p-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="eyebrow">Ready link</p>
              <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                Send the broken page and the smallest useful scope.
              </h2>
            </div>
            <a className="button-primary focus-ring" href={mailto}>
              Email the page
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
