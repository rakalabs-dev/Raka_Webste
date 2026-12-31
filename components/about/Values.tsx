"use client";

import { motion } from "framer-motion";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const iconProps = {
  className: "h-6 w-6",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const values = [
  {
    title: "Analysis before anything",
    text: "We study your business potential first. If something is not worth automating, we say so.",
    icon: (
      <svg {...iconProps}>
        <path d="m3 20 9-15 9 15H3z" />
      </svg>
    ),
  },
  {
    title: "Finished workflows",
    text: "We automate the process from end to end, then test and document it. No half-connected tools left for you to sort out.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Outcomes over technology",
    text: "Every build is tied to a real goal, like faster quotes or fewer lost leads. The tools come second.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 3v18h18" />
        <path d="m7 15 4-4 3 3 5-6" />
      </svg>
    ),
  },
  {
    title: "One person, start to finish",
    text: "As a solo studio, whoever reviews your workflow also builds and supports it. Nothing gets lost in a handover.",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
];

const Values = () => {
  return (
    <section aria-labelledby="values-title" className="section-divider relative py-16 max-md:text-center md:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
            How we work
          </p>
          <h2
            id="values-title"
            className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
          >
            What you can <span className="text-blue-500">expect from us</span>
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {values.map((v, i) => (
            <motion.li
              key={v.title}
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-gray-950/70 p-6 transition duration-300 hover:border-blue-500/50"
            >
              <span className="mb-5 max-md:mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                {v.icon}
              </span>
              <h3 className={`${headingFont} mb-2 text-lg font-semibold text-white`}>{v.title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{v.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Values;
