"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import BookButton from "@/components/ui/BookButton";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden max-md:text-center py-16 md:py-24">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl 2xl:max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-8">
        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
            About RakaVolt
          </p>
          <h1
            className={`${headingFont} mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl 2xl:text-[4.25rem]`}
          >
            We give you <span className="text-blue-500">solutions</span>, not generic developers
          </h1>
          <p className="mb-8 max-w-xl max-md:mx-auto text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
            RakaVolt is a solo automation and AI studio for renewable energy businesses. We look at how
            your business runs and what it could become, then build the workflows that get it there.
          </p>
          <BookButton />
        </motion.div>

        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gray-950/80 p-8 shadow-[0_30px_80px_-20px_rgba(59,130,246,0.4)] sm:p-10">
            {/* contour lines behind the logo, echoing the mountain */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full text-blue-500/10"
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path d="M0 260 L120 150 L170 190 L240 90 L310 170 L400 120" strokeWidth="1.5" />
              <path d="M0 280 L110 185 L165 220 L240 125 L320 200 L400 160" strokeWidth="1" />
              <path d="M0 300 L100 220 L160 250 L240 160 L330 230 L400 200" strokeWidth="0.75" />
            </svg>
            <div className="relative mx-auto aspect-[1421/1107] w-full max-w-md">
              <Image
                src="/pictures/HomePage/voltlogo.png"
                alt="RakaVolt logo"
                fill
                priority
                sizes="(min-width: 1024px) 440px, 90vw"
                className="object-contain"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
