import Link from "next/link";
import { site } from "@/lib/site";

export type Actor = "Customer" | "Automatic" | "Team" | "Partner";

type Item = { title: string; text: string };

export type CaseStudy = {
  name: string;
  subtitle: string;
  intro: string;
  video: { src: string; poster: string; caption: string };
  overview: { label: string; value: string }[];
  problem: { title: string; intro: string; items: { who: string; text: string }[] };
  journey: { intro: string; steps: (Item & { highlight?: boolean })[] };
  survey: {
    rules: [string, string][];
    priceNote: string;
    scenario?: string;
    scenarioNote?: string;
  };
  /** Optional section explaining who is involved, e.g. a partner sales model. */
  parties?: {
    eyebrow: string;
    title: string;
    intro: string;
    rows: { who: string; experience: string; does: string }[];
    note: Item;
    footnote?: string;
  };
  /** Optional extra stage, e.g. a manual approval gate. */
  gate?: { eyebrow: string; title: string; intro: string; steps: Item[]; prevents: string };
  pipeline: {
    title: string;
    intro: string;
    steps: { step: string; by: Actor; byLabel: string; notes: string; trigger?: string }[];
    footer: string;
  };
  exceptions: Item[];
  tools: [string, string][];
  goals: Item[];
  setup: [string, string][];
  /** Optional legal, privacy or accounting points to check before launch. */
  considerations?: { intro: string; items: Item[] };
  limits: string;
  role: string;
};

const actorStyle: Record<Actor, string> = {
  Customer: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  Automatic: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  Team: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  Partner: "border-violet-400/30 bg-violet-400/10 text-violet-300",
};

// Static class names so Tailwind keeps them.
const lgCols: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

const card = "rounded-2xl border border-white/10 bg-gray-950/70";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">{eyebrow}</p>
      <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">{title}</h2>
    </div>
  );
}

function Lead({ children }: { children: React.ReactNode }) {
  return <p className="mb-8 max-w-3xl max-md:mx-auto leading-relaxed text-neutral-300">{children}</p>;
}

export default function ProjectCaseStudy({ cs }: { cs: CaseStudy }) {
  return (
    <article className="max-md:text-center bg-black py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <header className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
              Case study · EV Infrastructure
            </span>
          </div>
          <h1 className="font-heading mb-5 text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            <span className="text-blue-500">{cs.name}</span>: {cs.subtitle}
          </h1>
          <p className="text-lg leading-relaxed text-neutral-300 md:text-xl">{cs.intro}</p>
        </header>

        {/* Video */}
        <figure className="mb-16">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-gray-950 shadow-[0_24px_80px_-24px_rgba(59,130,246,0.5)]">
            <video className="aspect-video w-full" controls playsInline preload="metadata" poster={cs.video.poster}>
              <source src={cs.video.src} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          </div>
          <figcaption className="mt-3 text-center text-sm text-neutral-500">{cs.video.caption}</figcaption>
        </figure>

        {/* Overview */}
        <dl className={`mb-20 grid grid-cols-1 max-md:mb-14 gap-4 sm:grid-cols-2 ${lgCols[cs.overview.length] ?? "lg:grid-cols-4"}`}>
          {cs.overview.map((item) => (
            <div key={item.label} className={`${card} p-5`}>
              <dt className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">{item.label}</dt>
              <dd className="text-sm leading-relaxed text-neutral-200">{item.value}</dd>
            </div>
          ))}
        </dl>

        {/* Problem */}
        <section className="section-divider relative mb-20 max-md:mb-14 max-md:pt-14">
          <SectionHeading eyebrow="The problem" title={cs.problem.title} />
          <Lead>{cs.problem.intro}</Lead>
          <div className="grid gap-4 md:grid-cols-3">
            {cs.problem.items.map((p) => (
              <div key={p.who} className={`${card} p-6`}>
                <h3 className="font-heading mb-2 text-lg font-semibold text-white">For {p.who}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Journey */}
        <section className="section-divider relative mb-20 max-md:mb-14 max-md:pt-14">
          <SectionHeading eyebrow="The solution" title="One connected customer journey" />
          <Lead>{cs.journey.intro}</Lead>
          <ol className={`grid gap-4 sm:grid-cols-2 md:grid-cols-3 ${lgCols[cs.journey.steps.length] ?? "lg:grid-cols-5"}`}>
            {cs.journey.steps.map((j, i) => (
              <li
                key={j.title}
                className={`rounded-2xl border p-5 ${
                  j.highlight ? "border-emerald-400/40 bg-emerald-400/5" : "border-white/10 bg-gray-950/70"
                }`}
              >
                <span
                  className={`mb-3 max-md:mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ${
                    j.highlight ? "bg-emerald-600" : "bg-blue-600"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading mb-2 text-lg font-semibold text-white">{j.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{j.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Survey logic */}
        <section className="section-divider relative mb-20 max-md:mb-14 max-md:pt-14">
          <SectionHeading eyebrow="Survey and recommendation" title="Only the questions that matter" />
          <Lead>
            The survey asks only what is needed to pick the right charger and brief the installer, so the customer
            never has to understand the electrical detail.
          </Lead>
          <div className="mb-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-[0.1em] text-blue-300">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Survey question</th>
                  <th scope="col" className="px-5 py-3 font-semibold">What it decides</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {cs.survey.rules.map(([q, d]) => (
                  <tr key={q}>
                    <td className="px-5 py-4 font-medium text-white">{q}</td>
                    <td className="px-5 py-4 text-neutral-400">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={`grid gap-4 ${cs.survey.scenario ? "md:grid-cols-2" : ""}`}>
            <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-6">
              <h3 className="font-heading mb-2 text-lg font-semibold text-white">Three options, one simple price logic</h3>
              <p className="text-sm leading-relaxed text-neutral-300">{cs.survey.priceNote}</p>
            </div>
            {cs.survey.scenario && (
            <div className={`${card} p-6`}>
              <h3 className="font-heading mb-2 text-lg font-semibold text-white">Sample scenario</h3>
              <p className="text-sm leading-relaxed text-neutral-300">{cs.survey.scenario}</p>
              {cs.survey.scenarioNote && (
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">{cs.survey.scenarioNote}</p>
              )}
              <p className="mt-3 text-xs leading-relaxed text-neutral-500">
                Product names are for illustration only. No affiliation or endorsement is implied, and all demo prices
                are fictional.
              </p>
            </div>
            )}
          </div>
        </section>

        {/* Optional parties */}
        {cs.parties && (
          <section className="section-divider relative mb-20 max-md:mb-14 max-md:pt-14">
            <SectionHeading eyebrow={cs.parties.eyebrow} title={cs.parties.title} />
            <Lead>{cs.parties.intro}</Lead>
            <div className="grid gap-4 md:grid-cols-3">
              {cs.parties.rows.map((r) => (
                <div key={r.who} className={`${card} flex flex-col p-6`}>
                  <h3 className="font-heading mb-4 text-lg font-semibold text-white">{r.who}</h3>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">What they experience</p>
                  <p className="mb-4 text-sm leading-relaxed text-neutral-400">{r.experience}</p>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">What they do</p>
                  <p className="text-sm leading-relaxed text-neutral-400">{r.does}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-400/5 p-6">
              <h3 className="font-heading mb-2 text-lg font-semibold text-white">{cs.parties.note.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-300">{cs.parties.note.text}</p>
              {cs.parties.footnote && (
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">{cs.parties.footnote}</p>
              )}
            </div>
          </section>
        )}

        {/* Optional gate */}
        {cs.gate && (
          <section className="section-divider relative mb-20 max-md:mb-14 max-md:pt-14">
            <SectionHeading eyebrow={cs.gate.eyebrow} title={cs.gate.title} />
            <Lead>{cs.gate.intro}</Lead>
            <ol className={`grid gap-4 sm:grid-cols-2 ${lgCols[cs.gate.steps.length] ?? "lg:grid-cols-4"}`}>
              {cs.gate.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-emerald-400/30 bg-emerald-400/5 p-5">
                  <span className="mb-3 block text-sm font-bold tabular-nums text-emerald-300">Step {i + 1}</span>
                  <h3 className="font-heading mb-2 font-semibold text-white">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-400">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-2xl border border-white/10 bg-gray-950/70 p-5 text-sm leading-relaxed text-neutral-300">
              <strong className="text-white">What this prevents.</strong> {cs.gate.prevents}
            </div>
          </section>
        )}

        {/* Under the hood */}
        <section className="section-divider relative mb-20 max-md:mb-14 max-md:pt-14">
          <SectionHeading eyebrow="Under the hood" title={cs.pipeline.title} />
          <Lead>{cs.pipeline.intro}</Lead>
          <ol className="space-y-3">
            {cs.pipeline.steps.map((p, i) => (
              <li
                key={p.step}
                className={`${card} flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-5 sm:px-5`}
              >
                <span className="text-sm font-bold tabular-nums text-blue-400 sm:w-6">{i + 1}</span>
                <div className="flex-1">
                  <p className="font-medium text-white">
                    {p.step}
                    {p.trigger && (
                      <span className="ml-2 inline-block whitespace-nowrap rounded-md bg-blue-600 px-2 py-0.5 align-middle text-[11px] font-semibold uppercase tracking-wide text-white">
                        {p.trigger}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-neutral-400">{p.notes}</p>
                </div>
                <span
                  className={`self-start max-md:self-center rounded-full border px-3 py-1 text-xs font-medium sm:self-center ${actorStyle[p.by]}`}
                >
                  {p.byLabel}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-neutral-400">{cs.pipeline.footer}</p>
        </section>

        {/* Exceptions + tools */}
        <div className="section-divider relative mb-20 grid gap-10 max-md:mb-14 max-md:pt-14 lg:grid-cols-2">
          <section>
            <SectionHeading eyebrow="Resilience" title="When something goes wrong" />
            <ul className="space-y-3">
              {cs.exceptions.map((e) => (
                <li key={e.title} className={`${card} p-5`}>
                  <h3 className="font-heading mb-1 font-semibold text-white">{e.title}</h3>
                  <p className="text-sm text-neutral-400">{e.text}</p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <SectionHeading eyebrow="Stack" title="Tools used" />
            <ul className={`${card} divide-y divide-white/10`}>
              {cs.tools.map(([name, role]) => (
                <li key={name} className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:gap-4">
                  <span className="font-medium text-white sm:w-44 sm:shrink-0">{name}</span>
                  <span className="text-sm text-neutral-400">{role}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Goals */}
        <section className="section-divider relative mb-20 max-md:mb-14 max-md:pt-14">
          <SectionHeading eyebrow="Business value" title="What it changes for the business" />
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-neutral-400">
            This is a demo build, so these are design goals rather than measured results.
          </p>
          <div className={`grid gap-4 sm:grid-cols-2 ${cs.goals.length === 6 ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
            {cs.goals.map((g) => (
              <div key={g.title} className={`${card} p-5`}>
                <span className="mb-3 block text-blue-400" aria-hidden="true">✓</span>
                <h3 className="font-heading mb-2 font-semibold text-white">{g.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{g.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Setup */}
        <section className="section-divider relative mb-20 max-md:mb-14 max-md:pt-14">
          <SectionHeading eyebrow="Getting started" title="What a business needs to set this up" />
          <dl className="grid gap-4 md:grid-cols-2">
            {cs.setup.map(([title, text]) => (
              <div key={title} className={`${card} p-5`}>
                <dt className="font-heading mb-1 font-semibold text-white">{title}</dt>
                <dd className="text-sm leading-relaxed text-neutral-400">{text}</dd>
              </div>
            ))}
          </dl>
          {cs.considerations && (
            <div className="mt-6 rounded-2xl border border-white/10 bg-gray-950/70 p-6">
              <h3 className="font-heading mb-2 text-lg font-semibold text-white">Points to confirm before launch</h3>
              <p className="mb-4 text-sm leading-relaxed text-neutral-400">{cs.considerations.intro}</p>
              <ul className="grid gap-4 md:grid-cols-3">
                {cs.considerations.items.map((c) => (
                  <li key={c.title}>
                    <p className="mb-1 font-semibold text-white">{c.title}</p>
                    <p className="text-sm leading-relaxed text-neutral-400">{c.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 text-sm leading-relaxed text-neutral-300">
            <strong className="text-white">Limits and next steps.</strong> {cs.limits}
          </div>
        </section>

        {/* Role + transparency */}
        <section className="section-divider relative mb-16 grid gap-6 max-md:pt-14 lg:grid-cols-5">
          <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-600/15 to-transparent p-7 lg:col-span-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">Our role</p>
            <p className="leading-relaxed text-neutral-200">{cs.role}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gray-950/70 p-7 lg:col-span-2">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">About this demo</p>
            <ul className="space-y-2 text-sm leading-relaxed text-neutral-400">
              <li>
                Everything shown uses sample data and a fictional brand. No real customers, partners, prices,
                suppliers or screenshots appear.
              </li>
              <li>No measured results are claimed.</li>
              <li>Charger names are used for illustration only.</li>
            </ul>
          </div>
        </section>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-heading text-xl font-semibold text-white">Want a flow like this for your business?</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={site.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              {site.bookingLabel}
            </a>
            <Link
              href="/portfolio"
              className="rounded-full border border-white/15 px-6 py-3 font-semibold text-neutral-200 transition hover:border-blue-500/60"
            >
              ← Back to portfolio
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
