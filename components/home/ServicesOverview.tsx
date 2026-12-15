"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, MotionConfig, Variants } from "framer-motion";

/* =========================
   Fonts
   The site's --font-body / --font-heading variables currently resolve to an
   invalid value (see app/globals.css :root), so each one carries a
   sans-serif fallback here. Once the variables are fixed globally, these
   pick up Work Sans / Sora automatically.
========================= */

const bodyFont =
  "[font-family:var(--font-body,ui-sans-serif,system-ui,sans-serif)]";
const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

/* =========================
   Animation Variants
========================= */

const headingContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const cardContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* =========================
   Content
========================= */

type Service = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  icon: ReactNode;
};

const iconProps = {
  className: "h-6 w-6",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

const services: Service[] = [
  {
    title: "Business Automation",
    description:
      "Automate quoting, invoicing and lead routing so your team spends less time on admin and more time closing jobs.",
    tags: ["Quotes", "Invoicing", "Lead routing"],
    href: "/services#business-automation",
    icon: (
      <svg {...iconProps}>
        <path d="M13 3 4 14h7l-1 7 9-11h-7l1-7z" />
      </svg>
    ),
  },
  {
    title: "CRM Optimization",
    description:
      "A clean, structured pipeline that shows where every lead stands, so follow-ups happen on time and nothing slips through.",
    tags: ["HubSpot", "Pipeline", "Data cleanup"],
    href: "/services#crm-optimization",
    icon: (
      <svg {...iconProps}>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </svg>
    ),
  },
  {
    title: "Full Stack Web Solutions",
    description:
      "Fast, reliable websites and web apps that connect to the tools you already use and turn visitors into enquiries.",
    tags: ["Next.js", "Web apps", "Integrations"],
    href: "/services#full-stack-web-solutions",
    icon: (
      <svg {...iconProps}>
        <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  },
  {
    title: "AI Chatbots for Business",
    description:
      "Answer customer questions instantly and qualify leads around the clock, then hand warm prospects straight to your team.",
    tags: ["Lead qualification", "Support", "Website"],
    href: "/services#ai-chatbots-for-business",
    icon: (
      <svg {...iconProps}>
        <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z" />
        <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth={2.5} />
      </svg>
    ),
  },
];

/* =========================
   Component
========================= */

const ServicesOverview = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="services-overview-heading"
        className={`relative py-16 md:py-24 ${bodyFont}`}
      >
        <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-gray-900/60 px-5 py-12 backdrop-blur-sm sm:px-8 md:py-16 lg:px-10">
            {/* ================= HEADING ================= */}
            <motion.div
              className="mx-auto mb-12 max-w-2xl text-center md:mb-14"
              variants={headingContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.p
                variants={fadeUp}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
                What we do
              </motion.p>

              <motion.h2
                id="services-overview-heading"
                variants={fadeUp}
                className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
              >
                Solutions that drive <span className="text-blue-500">growth</span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl"
              >
                Automation, CRM and AI systems built for EV charging and renewable
                energy businesses, so quotes go out faster and fewer leads get lost.
              </motion.p>
            </motion.div>

            {/* ================= SERVICES GRID ================= */}
            <motion.ul
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
              variants={cardContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              {services.map((service) => (
                <motion.li key={service.title} variants={fadeUp} className="h-full">
                  <Link
                    href={service.href}
                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-gray-950/70 p-6 transition duration-300 ease-out hover:border-blue-500/70 hover:shadow-[0_12px_40px_-8px_rgba(59,130,246,0.45)] focus-visible:border-blue-500/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1"
                  >
                    <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400 transition-colors duration-300 group-hover:border-blue-500/60 group-hover:bg-blue-500/15">
                      {service.icon}
                    </span>

                    <h3 className={`${headingFont} mb-2 text-lg font-semibold text-white`}>
                      {service.title}
                    </h3>

                    <p className="mb-5 text-sm leading-relaxed text-gray-400">
                      {service.description}
                    </p>

                    <ul className="mb-6 flex flex-wrap gap-2" aria-label="Includes">
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-blue-400 transition-colors group-hover:text-blue-300">
                      Learn more
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            {/* ================= CTA ================= */}
            <div className="mt-12 flex justify-center md:mt-14">
              <a
                href="https://calendly.com/rakalabs12/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:bg-blue-500 hover:shadow-blue-500/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
              >
                Book a free workflow review
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default ServicesOverview;
