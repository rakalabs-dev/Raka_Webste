import type { ReactNode } from "react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { services, type Service } from "@/lib/services";

const icons: Record<Service["id"], ReactNode> = {
  "business-automation": <path d="M13 3 4 14h7l-1 7 9-11h-7l1-7z" />,
  "crm-optimization": <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  "ai-solutions": (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
      <path d="M19 16v4M17 18h4" />
    </>
  ),
  "web-solutions": <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
};

const ServicesOverview = () => (
  <section aria-labelledby="services-overview-title" className="section-divider relative py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[1440px]">
      <SectionHeading
        id="services-overview-title"
        eyebrow="What we do"
        title={
          <>
            <span className="text-blue-500">Solutions</span>, not generic developers
          </>
        }
      >
        We start with how your business runs, then turn the repetitive parts into meaningful
        automation.
      </SectionHeading>

      <ul className={`grid grid-cols-1 gap-5 lg:gap-6 ${services.length > 3 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {services.map((service) => (
          <li key={service.id}>
            <Link
              href={`/services#${service.id}`}
              className="group flex h-full flex-col max-md:text-center rounded-2xl border border-white/10 bg-gray-950/70 p-6 transition duration-300 ease-out hover:border-blue-500/70 hover:shadow-[0_12px_40px_-8px_rgba(59,130,246,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-safe:hover:-translate-y-1 lg:p-8"
            >
              <span className="mb-5 max-md:mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {icons[service.id]}
                </svg>
              </span>
              <h3 className="mb-2 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mb-5 text-base leading-relaxed text-gray-400">{service.short}</p>
              <ul className="mb-6 flex flex-wrap gap-2 max-md:justify-center" aria-label="Includes">
                {service.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <span className="mt-auto text-sm font-semibold text-blue-400 transition-colors group-hover:text-blue-300">
                See what&apos;s included <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ServicesOverview;
