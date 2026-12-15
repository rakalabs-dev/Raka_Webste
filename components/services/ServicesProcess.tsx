"use client";

import { motion } from "framer-motion";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const steps = [
  {
    title: "Workflow review",
    text: "A free call where we map how enquiries, quotes and jobs move through your business today, and where time gets lost.",
  },
  {
    title: "System design",
    text: "A clear blueprint of the tools, data flow and AI steps, so you know exactly what will be built before we start.",
  },
  {
    title: "Build and test",
    text: "We build in stages and test with your real data, so each part works properly before it touches customers.",
  },
  {
    title: "Launch and improve",
    text: "We hand over with documentation, train your team, and keep refining the system as your business changes.",
  },
];

const principles = [
  {
    title: "AI with guardrails",
    text: "AI handles the routine work. Anything unusual is flagged for a person to review.",
  },
  {
    title: "Works with your tools",
    text: "We build around the CRM, accounting and job software you already use.",
  },
  {
    title: "You own it",
    text: "Accounts, workflows and code stay in your name, documented and easy to hand over.",
  },
];

const ServicesProcess = () => {
  return (
    <section id="process" aria-labelledby="process-title" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-gray-900/60 px-5 py-12 sm:px-8 md:py-16 lg:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              How we work
            </p>
            <h2
              id="process-title"
              className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
            >
              From messy workflow to <span className="text-blue-500">reliable system</span>
            </h2>
            <p className="text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
              A simple, step-by-step process so you always know what&apos;s being built and why.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative rounded-2xl border border-white/10 bg-gray-950/70 p-6"
              >
                <span className="mb-4 block font-mono text-sm text-blue-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={`${headingFont} mb-2 text-lg font-semibold text-white`}>{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{s.text}</p>
              </motion.li>
            ))}
          </ol>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 md:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">{p.title}</p>
                  <p className="text-sm leading-relaxed text-gray-400">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesProcess;
