import BookButton from "./BookButton";

/** Closing section: one per page, always last. */
const ClosingCTA = () => (
  <section aria-labelledby="closing-cta-title" className="section-divider relative py-16 md:py-24">
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 2xl:max-w-6xl">
      <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gray-950/80 px-6 py-14 text-center shadow-[0_30px_80px_-30px_rgba(59,130,246,0.5)] sm:px-12 md:py-16">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <h2
            id="closing-cta-title"
            className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl"
          >
            Find out what your business could <span className="text-blue-500">stop doing by hand</span>
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
            In a free 30-minute review, we look at how your leads, quotes and jobs move, and show you
            where automation and AI can transform your business and significantly reduce manual workload.
          </p>
          <BookButton />
        </div>
      </div>
    </div>
  </section>
);

export default ClosingCTA;
