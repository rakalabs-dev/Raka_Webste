"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const container: Variants = {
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

const stats = [
  { value: "60%", label: "Less manual work" },
  { value: "40%", label: "Better pipeline visibility" },
  { value: "2×", label: "Faster operations" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16">
      {/* background: glow + faint grid */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* Left */}
          <motion.div variants={container} initial="hidden" animate="visible">
            <motion.p
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
              </span>
              AI &amp; automation for EV and renewable energy
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className={`${headingFont} mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl 2xl:text-[4.25rem]`}
            >
              Building the Digital Systems Powering the{" "}
              <span className="bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                Future of EV
              </span>{" "}
              &amp;{" "}
              <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Renewable Energy
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mb-8 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl"
            >
              RAKA VOLT builds intelligent systems that automate workflows, connect your tools,
              and help EV charging and renewable energy businesses scale faster with less manual
              work.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
              >
                Let&apos;s Start Now <span aria-hidden="true">→</span>
              </Link>
              <a
                href="https://calendly.com/rakalabs12/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-blue-500/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
              >
                Book a free workflow review
              </a>
            </motion.div>
          </motion.div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative"
          >
            <div
              className="absolute -inset-px rounded-3xl bg-linear-to-br from-blue-500/60 via-blue-500/10 to-cyan-400/40"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-gray-950 shadow-[0_30px_80px_-20px_rgba(59,130,246,0.5)]">
              <Image
                src="/pictures/HomePage/Home12.png"
                alt="RAKA VOLT building beneath a mountain"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 92vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/70 to-transparent" aria-hidden="true" />
            </div>
          </motion.div>
        </div>

        {/* Bottom: logo + results */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-gray-950/70 backdrop-blur md:mt-20"
        >
          <div className="grid items-center lg:grid-cols-[1fr_1.4fr]">
            <div className="relative flex items-center justify-center border-b border-white/10 p-8 lg:border-b-0 lg:border-r">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18),transparent_70%)]"
                aria-hidden="true"
              />
              <div className="relative aspect-[1421/1107] w-full max-w-[300px]">
                <Image
                  src="/pictures/HomePage/voltlogo.png"
                  alt="RAKA VOLT"
                  fill
                  sizes="300px"
                  className="object-contain"
                />
              </div>
            </div>
            <dl className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse px-6 py-8 text-center sm:py-10">
                  <dt className="mt-2 text-sm text-gray-400">{s.label}</dt>
                  <dd
                    className={`${headingFont} bg-linear-to-b from-white to-blue-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl`}
                  >
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
