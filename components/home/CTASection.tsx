const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const CTASection = () => {
  return (
    <section aria-labelledby="home-cta-title" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-5xl 2xl:max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gray-950/80 px-6 py-14 text-center shadow-[0_30px_80px_-30px_rgba(59,130,246,0.5)] sm:px-12 md:py-16">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative">
            <h2
              id="home-cta-title"
              className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
            >
              Ready to Transform Your <span className="text-blue-500">Business</span>?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
              Schedule a free consultation and discover how intelligent automation, AI integration,
              and workflow optimization can accelerate your business growth.
            </p>
            <a
              href="https://calendly.com/rakalabs12/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
            >
              Book Free Discovery Call <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
