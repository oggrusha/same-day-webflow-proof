import Link from "next/link";
import { cases } from "@/src/data/cases";
import { contact, faqs, pricing, processSteps, services } from "@/src/data/site";

const mailto = `mailto:${contact.email}?subject=Same-day%20site%20rescue&body=Page%20link%3A%0AScope%3A%0ATimeline%3A`;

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

export default function Home() {
  return (
    <>
      <section className="container-x flex min-h-[calc(100dvh-4rem)] flex-col justify-center py-16">
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <p className="eyebrow">Same-Day Site Rescue</p>
            <h1 className="hero-title mt-5 text-5xl font-black leading-[0.94] text-[#f5f0e8] sm:text-6xl md:text-8xl">
              I build and fix <em>Webflow</em>, landing and Shopify pages that need to convert
              fast.
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-9 text-[#c9c1b4]">
              Same-day rescue for broken pages, urgent landing builds, mobile issues, lead
              forms, tracking placeholders, CMS templates, and clean handoff.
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
          <div className="soft-card rounded-lg p-4 md:p-5 lg:-rotate-1">
            <div className="rounded-md border border-white/10 bg-[#0c0f13] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-sm font-black text-[#f5f0e8]">Scope board</span>
                <span className="rounded-full border border-[#d2a84f]/30 px-3 py-1 text-xs font-bold text-[#d2a84f]">
                  24-72h proof
                </span>
              </div>
              <div className="mt-4 grid gap-3">
                {[
                  ["Mobile issue", "CTA and form moved above the fold"],
                  ["Landing build", "Prepared copy converted into sections"],
                  ["Shopify rescue", "Scoped CSS and Liquid notes"],
                  ["Handoff", "QA list, changed files, tracking placeholders"],
                ].map(([label, text]) => (
                  <div
                    className="grid grid-cols-[6.5rem_1fr] gap-3 rounded-md border border-white/10 bg-white/[0.035] p-3"
                    key={label}
                  >
                    <span className="text-xs font-black uppercase text-[#d2a84f]">{label}</span>
                    <span className="text-sm leading-6 text-[#c9c1b4]">{text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                {[
                  ["05", "proof routes"],
                  ["00", "fake claims"],
                  ["01", "handoff note"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="font-editorial text-3xl font-semibold text-[#f5f0e8]">
                      {value}
                    </p>
                    <p className="metric-label mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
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

      <section className="section-pad border-t border-white/10" id="proof">
        <div className="container-x">
          <SectionHeader
            eyebrow="Proof cases"
            title="Proof pages for the jobs I send proposals to."
            text="These are not client wins. They show how I would structure the page, what I would track, and where I would keep scope tight."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {cases.map((proofCase) => (
              <Link
                className="proof-tile soft-card focus-ring group rounded-lg p-6 transition duration-200 hover:-translate-y-1 hover:border-[#d2a84f]/50"
                href={`/cases/${proofCase.slug}`}
                key={proofCase.slug}
              >
                <div className="flex flex-wrap gap-2">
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

      <section className="section-pad border-t border-white/10" id="contact">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Contact placeholders</p>
            <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
              Replace these before sending applications.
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
