import Link from "next/link";
import { notFound } from "next/navigation";
import { flags, site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "AutoVolt: EV Survey Quoting Case Study | RakaVolt",
  "How RakaVolt turned an online EV charger purchase into one guided, automated journey: home survey, three-option quote, payment, delivery and installation.",
  "/case-studies/autovolt",
);

const MEDIA = "/Projects/AutoVolt";

const overview = [
  { label: "Client type", value: "Online EV charger retailer with installation, Australia" },
  { label: "Journey", value: "Survey → Quote → Pay → Deliver → Install" },
  { label: "Tools", value: "Zapier, HubSpot, Xero, Google Sheets, Outlook, SMS" },
  { label: "Our role", value: "End-to-end process design and the full automation layer" },
];

const problems = [
  {
    who: "The customer",
    text: "Faces a confusing choice among many chargers, without knowing their phase supply, the best spot in the garage, or whether they need solar compatibility.",
  },
  {
    who: "The retailer",
    text: "Answers the same questions again and again, builds every quote by hand and loses time to avoidable back-and-forth.",
  },
  {
    who: "The installer",
    text: "Arrives with missing details about the home, the cable run and the materials the job needs.",
  },
];

const journey = [
  {
    step: "Survey",
    text: "The customer answers a few plain-language questions about their home on the website.",
  },
  {
    step: "Quote",
    text: "A designed quote shows one recommended charger and two alternatives, each priced as charger plus installation, so the full cost is clear.",
  },
  {
    step: "Pay",
    text: "The customer picks a charger and pays online. A paid invoice is sent automatically.",
  },
  {
    step: "Deliver",
    text: "The charger and accessories are checked and shipped by a delivery partner, with a 3 to 5 day delivery window.",
  },
  {
    step: "Install",
    text: "The team selects an installer, who receives a job quote covering the work, materials and cost. The job closes automatically 5 days after installation if there are no queries.",
  },
];

const surveyRules = [
  ["Phase supply (single or three)", "Which chargers suit the home"],
  ["Solar-capable charger needed?", "Whether a solar-capable model is recommended"],
  ["Location (for example, attached garage)", "Installation approach and job notes for the installer"],
  ["Cable length needed", "Cable and accessories in the job materials"],
  ["Other house details", "Scope of the installer's job quote"],
];

type Actor = "Customer" | "Automatic" | "Team" | "Partner";

const pipeline: { step: string; by: Actor; byLabel: string; notes: string; trigger?: string }[] = [
  {
    step: "Survey submitted",
    by: "Customer",
    byLabel: "Customer",
    trigger: "Trigger 1",
    notes: "Creates the contact and deal in HubSpot and logs the answers in Sheets",
  },
  { step: "Quote generated and emailed", by: "Automatic", byLabel: "Automatic", notes: "Three options, installation included" },
  { step: "Invoice generated", by: "Automatic", byLabel: "Automatic", notes: "Created in Xero" },
  { step: "Payment made", by: "Customer", byLabel: "Customer", notes: "Online payment" },
  {
    step: "Payment verified",
    by: "Automatic",
    byLabel: "Automatic",
    trigger: "Trigger 2",
    notes: "Paid invoice sent from Xero",
  },
  { step: "Order sent to delivery partner", by: "Automatic", byLabel: "Automatic", notes: "Customer told to expect a 3 to 5 day window" },
  { step: "Charger and accessories checked, then shipped", by: "Partner", byLabel: "Team + delivery partner", notes: "Quality check before dispatch" },
  { step: "Installer selected", by: "Team", byLabel: "Team (manual)", notes: "A person decides where judgement is needed" },
  { step: "Installer job quote accepted, job assigned", by: "Team", byLabel: "Installer + team", notes: "Job details, materials and cost" },
  { step: "Job closed", by: "Automatic", byLabel: "Automatic", notes: "Zapier timer, 5 days after installation if there are no queries" },
];

const actorStyle: Record<Actor, string> = {
  Customer: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  Automatic: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  Team: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  Partner: "border-violet-400/30 bg-violet-400/10 text-violet-300",
};

const exceptions = [
  { title: "Failed payment or automation error", text: "Automation logs are checked daily and any step is rerun when needed." },
  { title: "Installer declines", text: "The team reassigns the job manually." },
  { title: "Delivery delay", text: "The customer is given a delivery window rather than a fixed date." },
];

const tools = [
  ["Website survey form", "Collects the customer's answers and starts the flow"],
  ["Zapier", "Connects every tool and runs the automations from two triggers"],
  ["HubSpot", "CRM for contacts, deals and follow-up"],
  ["Google Sheets", "Logs quotes, payments and deliveries"],
  ["Outlook", "Sends quotes and customer emails"],
  ["SMS messaging", "Sends text updates at each step"],
  ["Xero", "Creates invoices and sends the paid invoice"],
  ["Delivery partner", "Ships the charger and accessories to the customer"],
  ["Job status tracker", "Shows the current stage of each job"],
];

const goals = [
  { title: "Less manual quoting", text: "Survey answers feed the quote directly." },
  { title: "Fewer customer questions", text: "One recommendation and two alternatives replace an open-ended choice." },
  { title: "Better installer briefs", text: "Home details, cable length and materials arrive in one job quote." },
  { title: "Customers stay informed", text: "Email and SMS updates go out at every step." },
  { title: "Less admin after the sale", text: "Invoicing, payment checks, delivery handoff and job closing run automatically." },
];

const setup = [
  ["Charger catalogue", "Models, prices and the rules for which home suits which charger (phase supply, solar compatibility)."],
  ["Installation pricing", "How the installation price is set and what it includes."],
  ["Survey questions", "Agreed wording that matches the catalogue rules."],
  ["Accounts and access", "CRM, accounting, email, spreadsheet and automation tools, plus the online payment method."],
  ["Delivery and installer process", "The delivery partner, the installer list and how jobs are offered."],
  ["Message templates", "Email and SMS wording for each step."],
  ["An owner for exceptions", "Someone who checks the logs and handles declined installers and failed runs."],
];

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">{eyebrow}</p>
      <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">{title}</h2>
    </div>
  );
}

export default function AutoVoltCaseStudy() {
  if (!flags.showProof) notFound();

  return (
    <article className="bg-black py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <header className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
              Case study · EV Infrastructure
            </span>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
              Demo build
            </span>
          </div>
          <h1 className="font-heading mb-5 text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            <span className="text-blue-500">AutoVolt</span>: EV Survey Quoting
          </h1>
          <p className="text-lg leading-relaxed text-neutral-300 md:text-xl">
            One guided journey from a short home survey to an installed charger: a clear three-option
            quote, online payment, delivery and installation, with customer updates at every step.
          </p>
        </header>

        {/* Video */}
        <figure className="mb-16">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-gray-950 shadow-[0_24px_80px_-24px_rgba(59,130,246,0.5)]">
            <video
              className="aspect-video w-full"
              controls
              playsInline
              preload="metadata"
              poster={`${MEDIA}/thumbnail.png`}
            >
              <source src={`${MEDIA}/autovolt-promo.mp4`} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          </div>
          <figcaption className="mt-3 text-center text-sm text-neutral-500">
            30-second walkthrough of the AutoVolt demo. Sample data and a fictional brand throughout.
          </figcaption>
        </figure>

        {/* Overview */}
        <dl className="mb-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overview.map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-gray-950/70 p-5">
              <dt className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">{item.label}</dt>
              <dd className="text-sm leading-relaxed text-neutral-200">{item.value}</dd>
            </div>
          ))}
        </dl>

        {/* Problem */}
        <section className="mb-20" aria-labelledby="problem">
          <SectionHeading eyebrow="The problem" title="Buying an EV charger online is harder than it should be" />
          <p className="mb-8 max-w-3xl leading-relaxed text-neutral-300">
            Most customers don&apos;t know which charger suits their home. Without guidance, the retailer
            fills the gap by hand, and the installer pays the price for incomplete information.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {problems.map((p) => (
              <div key={p.who} className="rounded-2xl border border-white/10 bg-gray-950/70 p-6">
                <h3 className="font-heading mb-2 text-lg font-semibold text-white">For {p.who.toLowerCase()}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Journey */}
        <section className="mb-20">
          <SectionHeading eyebrow="The solution" title="One connected customer journey" />
          <p className="mb-8 max-w-3xl leading-relaxed text-neutral-300">
            A guided survey replaces guesswork. From there the whole order runs as one connected flow that
            keeps the customer informed by email and SMS at every step.
          </p>
          <ol className="grid gap-4 md:grid-cols-5">
            {journey.map((j, i) => (
              <li key={j.step} className="relative rounded-2xl border border-white/10 bg-gray-950/70 p-5">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading mb-2 text-lg font-semibold text-white">{j.step}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{j.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Survey logic */}
        <section className="mb-20">
          <SectionHeading eyebrow="Survey and recommendation" title="Only the questions that matter" />
          <p className="mb-8 max-w-3xl leading-relaxed text-neutral-300">
            The survey asks only what is needed to pick the right charger and brief the installer, so the
            customer never has to understand the electrical detail.
          </p>
          <div className="mb-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-[0.1em] text-blue-300">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Survey question</th>
                  <th scope="col" className="px-5 py-3 font-semibold">What it decides</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {surveyRules.map(([q, d]) => (
                  <tr key={q}>
                    <td className="px-5 py-4 font-medium text-white">{q}</td>
                    <td className="px-5 py-4 text-neutral-400">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-6">
              <h3 className="font-heading mb-2 text-lg font-semibold text-white">Three options, one simple price logic</h3>
              <p className="text-sm leading-relaxed text-neutral-300">
                Every quote shows one recommended charger and two alternatives, each priced as charger plus
                installation. The installation price is the same whichever charger is chosen, so comparing
                options stays simple.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-gray-950/70 p-6">
              <h3 className="font-heading mb-2 text-lg font-semibold text-white">Sample scenario</h3>
              <p className="text-sm leading-relaxed text-neutral-300">
                A single-phase home with an attached garage that wants to use solar. The demo recommends the{" "}
                <strong className="text-white">Zappi (tethered)</strong>, with the Tesla Wall Connector Gen 3 and
                the my energy glo as alternatives.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-neutral-500">
                Product names are for illustration only. No affiliation or endorsement is implied, and all demo
                prices are fictional.
              </p>
            </div>
          </div>
        </section>

        {/* Under the hood */}
        <section className="mb-20">
          <SectionHeading eyebrow="Under the hood" title="Two triggers, one automated pipeline" />
          <p className="mb-8 max-w-3xl leading-relaxed text-neutral-300">
            Zapier starts everything from two events: a survey submission and a confirmed payment. People
            stay in the loop only where judgement is needed, such as choosing an installer.
          </p>
          <ol className="space-y-3">
            {pipeline.map((p, i) => (
              <li
                key={p.step}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-gray-950/70 p-4 sm:flex-row sm:items-center sm:gap-5 sm:px-5"
              >
                <span className="text-sm font-bold tabular-nums text-blue-400 sm:w-6">{i + 1}</span>
                <div className="flex-1">
                  <p className="font-medium text-white">
                    {p.step}
                    {p.trigger && (
                      <span className="ml-2 rounded-md bg-blue-600 px-2 py-0.5 align-middle text-[11px] font-semibold uppercase tracking-wide text-white">
                        {p.trigger}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-neutral-400">{p.notes}</p>
                </div>
                <span
                  className={`self-start rounded-full border px-3 py-1 text-xs font-medium sm:self-center ${actorStyle[p.by]}`}
                >
                  {p.byLabel}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-neutral-400">
            Email (Outlook) and SMS updates go out at each step, every job is logged in Google Sheets, and a job
            status tracker shows where each order stands.
          </p>
        </section>

        {/* Exceptions + tools */}
        <div className="mb-20 grid gap-10 lg:grid-cols-2">
          <section>
            <SectionHeading eyebrow="Resilience" title="When something goes wrong" />
            <ul className="space-y-3">
              {exceptions.map((e) => (
                <li key={e.title} className="rounded-2xl border border-white/10 bg-gray-950/70 p-5">
                  <h3 className="font-heading mb-1 font-semibold text-white">{e.title}</h3>
                  <p className="text-sm text-neutral-400">{e.text}</p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <SectionHeading eyebrow="Stack" title="Tools used" />
            <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-gray-950/70">
              {tools.map(([name, role]) => (
                <li key={name} className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:gap-4">
                  <span className="font-medium text-white sm:w-44 sm:shrink-0">{name}</span>
                  <span className="text-sm text-neutral-400">{role}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Goals */}
        <section className="mb-20">
          <SectionHeading eyebrow="Business value" title="What it changes for the business" />
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-neutral-400">
            This is a demo build, so these are design goals rather than measured results.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {goals.map((g) => (
              <div key={g.title} className="rounded-2xl border border-white/10 bg-gray-950/70 p-5">
                <span className="mb-3 block text-blue-400" aria-hidden="true">✓</span>
                <h3 className="font-heading mb-2 font-semibold text-white">{g.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{g.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Setup */}
        <section className="mb-20">
          <SectionHeading eyebrow="Getting started" title="What a business needs to set this up" />
          <dl className="grid gap-4 md:grid-cols-2">
            {setup.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-gray-950/70 p-5">
                <dt className="font-heading mb-1 font-semibold text-white">{title}</dt>
                <dd className="text-sm leading-relaxed text-neutral-400">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 text-sm leading-relaxed text-neutral-300">
            <strong className="text-white">Limits and next steps.</strong> In the original design, installer
            selection and exception handling are manual, and failed runs are found by checking the logs daily.
            A new build could add automatic alerts when a run fails and clear rules for offering jobs to
            installers.
          </div>
        </section>

        {/* Role + transparency */}
        <section className="mb-16 grid gap-6 lg:grid-cols-5">
          <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-600/15 to-transparent p-7 lg:col-span-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">Our role</p>
            <p className="leading-relaxed text-neutral-200">
              RakaVolt designed the end-to-end process and built the automation layer: the Zapier flows, Xero
              invoicing, the delivery handoff and every customer message. For this demo we also built the
              survey front end and the installer job quote from scratch.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gray-950/70 p-7 lg:col-span-2">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">About this demo</p>
            <ul className="space-y-2 text-sm leading-relaxed text-neutral-400">
              <li>Everything shown uses sample data and a fictional brand. No real customers, prices, suppliers or screenshots appear.</li>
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
