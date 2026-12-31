"use client";

import { useEffect, useRef, useState } from "react";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const testimonials = [
  {
    company: "KRC Kankai",
    description: "Automotive rubber spare parts supplier for cars",
    rating: 5,
    review:
      "Raka streamlined our inventory and order management processes. Our operations are now faster and far more efficient.",
  },
  {
    company: "Zarafa Chargers",
    description: "Charger sales and distribution company",
    rating: 4,
    review:
      "With Raka automation and AI integrations, we improved customer inquiries handling and boosted our sales workflow.",
  },
  {
    company: "VFS Global - Portugal",
    description: "Visa appointment automation solution",
    rating: 5,
    review:
      "Raka automated our visa appointment system, significantly improving efficiency and reducing manual workload.",
  },
];

const Star = ({ filled }: { filled: boolean }) => (
  <svg
    className={`h-4 w-4 ${filled ? "text-amber-400" : "text-white/15"}`}
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
  </svg>
);

const TrustSection = () => {
  const sliderRef = useRef<HTMLUListElement>(null);
  const [thumb, setThumb] = useState({ width: 100, left: 0 });

  const update = () => {
    const el = sliderRef.current;
    if (!el) return;
    const width = (el.clientWidth / el.scrollWidth) * 100;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const left = maxScroll > 0 ? (el.scrollLeft / maxScroll) * (100 - width) : 0;
    setThumb({ width, left });
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const showControls = thumb.width < 99.5;

  return (
    <section aria-labelledby="trust-title" className="section-divider relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-gray-900/60 px-5 py-12 sm:px-8 md:py-16 lg:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Testimonials
            </p>
            <h2
              id="trust-title"
              className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
            >
              Trusted by Growing <span className="text-blue-500">Businesses</span>
            </h2>
            <p className="text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
              Join companies that transformed operations with RakaVolt.
            </p>
          </div>

          <ul
            ref={sliderRef}
            onScroll={update}
            className="scrollbar-hide -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-2"
          >
            {testimonials.map((item) => (
              <li
                key={item.company}
                className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-white/10 bg-gray-950/70 p-6 sm:w-[calc(50%-10px)] sm:p-7 lg:w-[calc((100%-40px)/3)]"
              >
                <svg className="mb-4 h-8 w-8 text-blue-500/40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9.5 6C6.5 7 4.5 9.6 4.5 13v5h6v-6h-3c0-2 1-3.6 3-4.4L9.5 6zm10 0c-3 1-5 3.6-5 7v5h6v-6h-3c0-2 1-3.6 3-4.4L19.5 6z" />
                </svg>
                <blockquote className="mb-6 flex-1 text-base leading-relaxed text-gray-200">
                  {item.review}
                </blockquote>
                <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className={`${headingFont} font-semibold text-white`}>{item.company}</p>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                  <div className="flex shrink-0" role="img" aria-label={`Rated ${item.rating} out of 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} filled={i < item.rating} />
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {showControls && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Previous testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-blue-500/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span aria-hidden="true">←</span>
              </button>
              <div className="relative h-1.5 w-40 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div
                  className="absolute top-0 h-full rounded-full bg-blue-500 transition-all duration-200 ease-out"
                  style={{ width: `${thumb.width}%`, left: `${thumb.left}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Next testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-blue-500/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
