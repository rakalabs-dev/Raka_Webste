"use client";

import { motion } from "framer-motion";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const halves = [
  {
    word: "Raka",
    source: "From Rakaposhi",
    text: "Rakaposhi is a peak in the Karakoram that rises sharply on its own, distinct from everything around it. It stands for strength, independence and staying steady whatever the weather.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m3 20 6.5-11 4 6.5L16 11l5 9H3z" />
        <path d="m8 11.5 1.5-2.5 1.5 2.5" />
      </svg>
    ),
  },
  {
    word: "Volt",
    source: "From energy",
    text: "Volt is the industry we serve: EV charging, solar and battery storage. These are the companies moving the world to cleaner power, and the only ones we work with.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 3 4 14h7l-1 7 9-11h-7l1-7z" />
      </svg>
    ),
  },
];

const AboutStory = () => {
  return (
    <section id="our-story" aria-labelledby="our-story-title" className="section-divider relative py-16 max-md:text-center md:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-gray-900/60 px-5 py-12 sm:px-8 md:py-16 lg:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Our story
            </p>
            <h2
              id="our-story-title"
              className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
            >
              The meaning behind the <span className="text-blue-500">name</span>
            </h2>
            <p className="text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
              Two words that say who we are and who we work for.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-[1fr_auto_1fr]">
            {halves.map((h, i) => (
              <motion.div
                key={h.word}
                initial={{ y: 20 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className={`rounded-2xl border border-white/10 bg-gray-950/70 p-6 sm:p-8 ${i === 1 ? "md:col-start-3" : ""}`}
              >
                <div className="mb-5 flex items-center gap-4 max-md:flex-col max-md:gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    {h.icon}
                  </span>
                  <div>
                    <p className={`${headingFont} text-2xl font-bold tracking-tight text-white`}>{h.word}</p>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500">{h.source}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-gray-400 sm:text-base">{h.text}</p>
              </motion.div>
            ))}
            {/* plus sign between the two halves on desktop */}
            <div
              className="hidden items-center justify-center md:col-start-2 md:row-start-1 md:flex"
              aria-hidden="true"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-gray-950 text-lg text-blue-400">
                +
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
