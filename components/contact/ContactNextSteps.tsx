const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const steps = [
  {
    title: "We read your message",
    text: "We look at your business, your tools and the problem you described before we get back to you.",
  },
  {
    title: "Free workflow review",
    text: "A 30-minute call where we map how leads, quotes and jobs move through your business today.",
  },
  {
    title: "A clear plan",
    text: "You get a straightforward recommendation: what to automate first, how it works, and what it involves.",
  },
];

const ContactNextSteps = () => {
  return (
    <section aria-labelledby="next-steps-title" className="section-divider relative py-16 max-md:text-center md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[1440px]">
        <div className="rounded-3xl border border-white/10 bg-gray-900/60 px-5 py-12 sm:px-8 md:py-16 lg:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              What happens next
            </p>
            <h2
              id="next-steps-title"
              className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl`}
            >
              From first message to <span className="text-blue-500">a clear plan</span>
            </h2>
            <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
              No pressure and no jargon. Just a clear conversation about where automation and AI
              would make the biggest difference.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-white/10 bg-gray-950/70 p-6 sm:p-7">
                <span className="mb-4 max-md:mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 font-mono text-sm text-blue-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={`${headingFont} mb-2 text-lg font-semibold text-white`}>{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400 sm:text-base">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ContactNextSteps;
