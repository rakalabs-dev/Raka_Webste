import SectionHeading from "./SectionHeading";

const steps = [
  {
    title: "Audit",
    text: "We analyze your business potential: how enquiries, quotes and jobs move today, and where automation would help most.",
  },
  {
    title: "Build",
    text: "You see a clear plan first. Then we build the workflow in stages and test it with your real data.",
  },
  {
    title: "Launch",
    text: "The workflow goes live alongside your existing tools, with documentation and a walkthrough for the people using it.",
  },
  {
    title: "Support",
    text: "We stay involved after launch, fixing issues and adjusting the workflow as your business changes.",
  },
];

const principles = [
  {
    title: "A person stays in control",
    text: "AI handles the routine work. Anything unusual is flagged for someone to review.",
  },
  {
    title: "Works with your tools",
    text: "We build around the CRM, accounting and job software you already use.",
  },
  {
    title: "You own it",
    text: "Accounts, workflows and code stay in your name, documented and easy to hand over.",
  },
];

const HowItWorks = ({ showPrinciples = false }: { showPrinciples?: boolean }) => (
  <section id="how-it-works" aria-labelledby="how-it-works-title" className="section-divider relative py-16 max-md:text-center md:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[1440px]">
      <div className="rounded-3xl border border-white/10 bg-gray-900/60 px-5 py-12 sm:px-8 md:py-16 lg:px-10">
        <SectionHeading
          id="how-it-works-title"
          eyebrow="How it works"
          title={
            <>
              We study the business <span className="text-blue-500">before we build</span>
            </>
          }
        />

        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-blue-500/50 pt-5">
              <h3 className="mb-2 text-xl font-semibold text-white">
                <span className="mr-2 text-blue-400">{i + 1}.</span>
                {step.title}
              </h3>
              <p className="text-base leading-relaxed text-gray-400">{step.text}</p>
            </li>
          ))}
        </ol>

        {showPrinciples && (
          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 md:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title}>
                <dt className="mb-1 font-semibold text-white">{p.title}</dt>
                <dd className="text-sm leading-relaxed text-gray-400">{p.text}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  </section>
);

export default HowItWorks;
