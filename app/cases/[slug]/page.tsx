import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCase } from "@/src/data/cases";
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
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="eyebrow">{proofCase.kicker}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-[#f5f0e8] md:text-7xl">
              {proofCase.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[#c9c1b4]">{proofCase.goal}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {proofCase.labels.map((label) => (
                <span
                  className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-xs font-bold text-[#b7b0a4]"
                  key={label}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          <aside className="proof-tile soft-card rounded-lg p-6 lg:translate-y-6">
            <h2 className="text-xl font-black text-[#f5f0e8]">{proofCase.spotlight.title}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {proofCase.spotlight.items.map((item) => (
                <div className="rounded-md border border-white/10 bg-[#0c0f13] p-4" key={item}>
                  <p className="text-sm font-black text-[#d2a84f]">{item}</p>
                </div>
              ))}
            </div>
          </aside>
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
        <a className="button-secondary focus-ring px-3 text-sm" href="tel:+10000000000">
          Call placeholder
        </a>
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
              <p className="eyebrow">CTA back to contact</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-[#f5f0e8]">
                Want this adapted to a live page?
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-[#b7b0a4]">
                Send the current URL, access constraints, and the smallest business outcome this
                pass needs to support.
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
