import Image from "next/image";
import BookButton from "@/components/ui/BookButton";
import { Eyebrow } from "@/components/ui/SectionHeading";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-20">
      {/* background: glow + faint grid */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-8 2xl:max-w-[1440px]">
        <div className="max-md:text-center">
          <Eyebrow>Renewable energy only</Eyebrow>
          <h1
            id="hero-title"
            className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl"
          >
            Take the{" "}
            <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              manual work
            </span>{" "}
            out of your EV or solar business
          </h1>
          <p className="mb-8 max-w-xl max-md:mx-auto text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
            We analyze your business potential first, then build end-to-end automated workflows that
            significantly reduce manual workload. You get a solution that fits your business, not a
            generic developer.
          </p>
          <BookButton />
        </div>

        <div className="relative">
          <div
            className="absolute -inset-px rounded-3xl bg-linear-to-br from-blue-500/60 via-blue-500/10 to-cyan-400/40"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-gray-950 shadow-[0_30px_80px_-20px_rgba(59,130,246,0.5)]">
            <Image
              src="/pictures/HomePage/Home12.png"
              alt="The RakaVolt logo on a building beneath a snow-capped mountain"
              fill
              priority
              sizes="(min-width: 1024px) 600px, 92vw"
              className="object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
