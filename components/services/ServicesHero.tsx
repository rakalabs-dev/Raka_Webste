"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const jumpLinks = [
  { label: "Business Automation", href: "#business-automation" },
  { label: "CRM Optimization", href: "#crm-optimization" },
  { label: "Full Stack Web", href: "#full-stack-web-solutions" },
  { label: "AI Chatbots", href: "#ai-chatbots-for-business" },
];

const pipeline = [
  { title: "Enquiry arrives", meta: "Website, chatbot or email" },
  { title: "AI reads and qualifies it", meta: "Job type, location, urgency" },
  { title: "CRM updated", meta: "Contact and deal created in HubSpot" },
  { title: "Quote built and sent", meta: "Your pricing rules, branded PDF" },
  { title: "Follow-up scheduled", meta: "Reminder if the client goes quiet" },
];

const ServicesHero = () => {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* soft background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl 2xl:max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8">
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
            Services
          </p>
          <h1
            className={`${headingFont} mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl 2xl:text-[4.25rem]`}
          >
            AI and automation that <span className="text-blue-500">runs your operations</span>
          </h1>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
            We connect your website, CRM, quoting and accounts into one system, then add AI where it
            saves real time: reading enquiries, qualifying leads and answering customers. Built for EV
            charging and renewable energy businesses.
          </p>

          <div className="mb-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://calendly.com/rakalabs12/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
            >
              Book a free workflow review <span aria-hidden="true">→</span>
            </a>
            <a
              href="#process"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-blue-500/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
            >
              How we work
            </a>
          </div>

          <nav aria-label="Jump to a service">
            <ul className="flex flex-wrap gap-2">
              {jumpLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 transition hover:border-blue-500/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>

        {/* LIVE PIPELINE VISUAL */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative"
        >
          <div className="rounded-2xl border border-white/10 bg-gray-950/80 p-5 shadow-[0_30px_80px_-20px_rgba(59,130,246,0.4)] backdrop-blur sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <p className="font-mono text-xs text-gray-400">lead-to-quote · example</p>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Running
              </span>
            </div>

            <ol className="relative">
              {pipeline.map((step, i) => (
                <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
                  {/* connector with travelling pulse */}
                  {i < pipeline.length - 1 && (
                    <span
                      className="absolute left-[17px] top-9 bottom-0 w-px overflow-hidden bg-white/10"
                      aria-hidden="true"
                    >
                      <motion.span
                        className="absolute left-0 h-6 w-px bg-linear-to-b from-transparent via-blue-400 to-transparent"
                        initial={{ top: "-30%" }}
                        animate={{ top: "110%" }}
                        transition={{
                          duration: 1.2,
                          delay: i * 1.2,
                          repeat: Infinity,
                          repeatDelay: (pipeline.length - 2) * 1.2,
                          ease: "easeInOut",
                        }}
                      />
                    </span>
                  )}
                  <span
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono text-xs ${
                      i === 1
                        ? "border-blue-400/60 bg-blue-500/15 text-blue-200"
                        : "border-white/10 bg-gray-900 text-gray-300"
                    }`}
                  >
                    {i === 1 ? "AI" : String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1">
                    <p className="text-sm font-medium text-white">{step.title}</p>
                    <p className="text-xs text-gray-400">{step.meta}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesHero;
