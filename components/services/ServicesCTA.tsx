import Link from "next/link";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const ServicesCTA = () => {
  return (
    <section aria-labelledby="services-cta-title" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-5xl 2xl:max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gray-950/80 px-6 py-14 text-center shadow-[0_30px_80px_-30px_rgba(59,130,246,0.5)] sm:px-12">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <h2
              id="services-cta-title"
              className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
            >
              See what your workflow could look like
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
              Book a free 30-minute workflow review. We&apos;ll look at how leads, quotes and jobs move through
              your business and show you where automation and AI would make the biggest difference.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="https://calendly.com/rakalabs12/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
              >
                Book a free workflow review <span aria-hidden="true">→</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-blue-500/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCTA;
