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
    title: "Stand apart",
    text: "No templates and no copy-paste systems. Every workflow is designed around how your business actually runs.",
    icon: (
      <svg {...iconProps}>
        <path d="m3 20 9-15 9 15H3z" />
      </svg>
    ),
  },
  {
    title: "Built to last",
    text: "Like the mountain, our systems are made to stay steady. We test properly, document everything and plan for growth.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Business first",
    text: "We start with the problem, not the technology. Every build is tied to a real goal, like faster quotes or fewer lost leads.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 3v18h18" />
        <path d="m7 15 4-4 3 3 5-6" />
      </svg>
    ),
  },
  {
    title: "Partners for the climb",
    text: "We stay involved after launch, improving your systems as your business grows. Your progress is how we measure ours.",
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 14.2A5 5 0 0 1 21 19" />
      </svg>
    ),
  },
];

const Values = () => {
  return (
    <section aria-labelledby="values-title" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
            What we stand for
          </p>
          <h2
            id="values-title"
            className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
          >
            Principles that make us <span className="text-blue-500">different</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
            The ideas behind our name show up in how we work with every client.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {values.map((v, i) => (
            <motion.li
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-gray-950/70 p-6 transition duration-300 hover:border-blue-500/50"
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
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
