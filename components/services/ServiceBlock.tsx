"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Capability = { title: string; text: string };

type Props = {
  id: string;
  title: string;
  summary: string;
  capabilities: Capability[];
  stack: string[];
  visual: ReactNode;
  reverse?: boolean;
};

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const ServiceBlock = ({ id, title, summary, capabilities, stack, visual, reverse }: Props) => {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section-divider relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* TEXT */}
          <motion.div
            className={`min-w-0 max-md:text-center ${reverse ? "lg:order-2" : ""}`}
            initial={{ y: 24 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h2
              id={`${id}-title`}
              className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
            >
              {title}
            </h2>
            <p className="mb-8 text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">{summary}</p>

            <ul className="mb-8 grid gap-4 sm:grid-cols-2">
              {capabilities.map((c) => (
                <li key={c.title} className="flex gap-3 max-md:flex-col max-md:items-center max-md:gap-2">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{c.title}</p>
                    <p className="text-sm leading-relaxed text-gray-400">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-2 max-md:justify-center">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-gray-500">Built with</span>
              {stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          {/* VISUAL */}
          <motion.div
            className={`min-w-0 ${reverse ? "lg:order-1" : ""}`}
            initial={{ y: 24 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {visual}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceBlock;
