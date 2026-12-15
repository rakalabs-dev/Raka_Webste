"use client";

import Image from "next/image";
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

const benefits = [
  {
    title: "Proven ROI",
    description: "Our clients see an average 40% reduction in operational costs within 6 months.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 3v18h18" />
        <path d="m7 15 4-4 3 3 5-6" />
      </svg>
    ),
  },
  {
    title: "Scalable Solutions",
    description: "Technology that grows with your business, from startup to enterprise.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="14" width="5" height="7" rx="1" />
        <rect x="10" y="9" width="5" height="12" rx="1" />
        <rect x="17" y="3" width="4" height="18" rx="1" />
      </svg>
    ),
  },
  {
    title: "Expert Support",
    description: "Dedicated team ensuring your systems run smoothly 24/7.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const Benefits = () => {
  return (
    <section aria-labelledby="benefits-title" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div
              className="absolute -inset-px rounded-3xl bg-linear-to-br from-blue-500/50 via-transparent to-cyan-400/30"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-gray-950 shadow-[0_30px_80px_-20px_rgba(59,130,246,0.4)]">
              <Image
                src="/pictures/HomePage/homepic2.png"
                alt="Business results with RAKA VOLT"
                fill
                sizes="(min-width: 1024px) 560px, 92vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Why RAKA VOLT
            </p>
            <h2
              id="benefits-title"
              className={`${headingFont} mb-8 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
            >
              Why Businesses Choose <span className="text-blue-500">Raka Volt</span>
            </h2>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-gray-950/70 p-5 transition duration-300 hover:border-blue-500/50"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.12, duration: 0.5 }}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    {benefit.icon}
                  </span>
                  <div>
                    <h3 className={`${headingFont} mb-1 text-lg font-semibold text-white`}>{benefit.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-400 sm:text-base">{benefit.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
