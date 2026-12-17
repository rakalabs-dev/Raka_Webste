const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden pb-8 pt-16 md:pb-12 md:pt-24">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 2xl:max-w-4xl">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
          Contact
        </p>
        <h1
          className={`${headingFont} mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl`}
        >
          Tell us what&apos;s <span className="text-blue-500">slowing you down</span>
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
          If you run an EV charging, solar or battery storage business, tell us which tasks eat your
          day. We&apos;ll look at your business first, then tell you what is worth automating.
        </p>
      </div>
    </section>
  );
};

export default ContactHero;
