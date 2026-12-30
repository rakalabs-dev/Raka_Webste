"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const caseStudies = [
  {
    category: "EV Infrastructure",
    title: "AutoVolt: From Home Survey to Installed EV Charger",
    description:
      "A guided home survey feeds a three-option quote, then payment, invoicing, delivery and installer briefing run as one automated flow, with email and SMS updates at every step.",
    href: "/case-studies/autovolt",
    tags: ["Zapier", "HubSpot", "Xero"],
  },
  {
    category: "EV Infrastructure",
    title: "BidiVolt: Bidirectional Charger Ordering with Network Approval",
    description:
      "The same automated survey-to-install flow, with a home check and DNSP approval gate after payment, so no bidirectional charger ships to a home that cannot be connected.",
    href: "/case-studies/bidivolt",
    tags: ["Zapier", "Approval gate", "Xero"],
  },
  {
    category: "EV Infrastructure",
    title: "PartnerVolt: Selling EV Chargers Through Partner Businesses",
    description:
      "Customers fill in a survey at a partner's premises, the retailer automates everything from quote to install, and zero-dollar record invoices make weekly partner billing clear.",
    href: "/case-studies/partnervolt",
    tags: ["B2B2C", "Zapier", "Xero"],
  },
];

const CaseStudyPreview = () => {
  return (
    <section aria-labelledby="case-studies-title" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
            Case studies
          </p>
          <h2
            id="case-studies-title"
            className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
          >
            Real <span className="text-blue-500">Results</span>, Real{" "}
            <span className="text-blue-500">Impact</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
            See how we transform complex operations into intelligent, scalable business systems.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {caseStudies.map((cs, index) => (
            <motion.li
              key={cs.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              className="h-full"
            >
              <Link
                href={cs.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gray-950/70 p-7 transition duration-300 ease-out hover:border-blue-500/70 hover:shadow-[0_12px_40px_-8px_rgba(59,130,246,0.45)] focus-visible:border-blue-500/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-safe:hover:-translate-y-1 sm:p-9"
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-600/10 blur-3xl transition-opacity duration-300 group-hover:bg-blue-600/20"
                  aria-hidden="true"
                />
                <p className="relative mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
                  {cs.category}
                </p>
                <h3 className={`${headingFont} relative mb-4 text-xl font-bold leading-snug text-white sm:text-2xl`}>
                  {cs.title}
                </h3>
                <p className="relative mb-6 text-sm leading-relaxed text-gray-400 sm:text-base">
                  {cs.description}
                </p>
                <div className="relative mb-6 flex flex-wrap gap-2">
                  {cs.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="relative mt-auto inline-flex items-center gap-1 text-sm font-semibold text-blue-400 transition-colors group-hover:text-blue-300">
                  Read Full Case Study
                  <span aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CaseStudyPreview;
