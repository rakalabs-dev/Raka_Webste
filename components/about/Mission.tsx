"use client";

import { motion } from "framer-motion";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const items = [
  {
    label: "Why we exist",
    title: "Transform your business with the power of AI",
    text: "Good people in this industry spend too much of the day copying data, chasing quotes and updating systems. We turn those daily repetitive tasks into automation, and use AI where it makes a real difference, so the time goes back into winning and delivering work.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    ),
  },
  {
    label: "Who we work with",
    title: "Renewable energy businesses, and nobody else",
    text: "EV charging, solar and battery storage. Working in one industry means we already know how your quotes, surveys, installs and follow-ups fit together. We know our clients exactly, so we spend our time on your business instead of learning your industry.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

const Mission = () => {
  return (
    <section aria-label="Why we exist and who we work with" className="section-divider relative py-16 max-md:text-center md:py-24">
      <div className="mx-auto grid max-w-7xl 2xl:max-w-[1440px] grid-cols-1 gap-5 px-4 sm:px-6 md:grid-cols-2 lg:gap-6 lg:px-8">
        {items.map((item, i) => (
          <motion.article
            key={item.label}
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gray-950/80 p-8 sm:p-10"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-600/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="mb-6 flex items-center gap-3 max-md:flex-col">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  {item.icon}
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">{item.label}</p>
              </div>
              <h2 className={`${headingFont} mb-4 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl`}>
                {item.title}
              </h2>
              <p className="text-base leading-relaxed text-gray-400">{item.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Mission;
