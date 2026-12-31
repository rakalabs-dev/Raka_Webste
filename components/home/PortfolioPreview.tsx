import Link from "next/link";
import Image from "next/image";
import { projects } from "@/app/data/projects";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

export default function PortfolioPreview() {
  return (
    <section aria-labelledby="portfolio-title" className="section-divider relative py-16 max-md:text-center md:py-24">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Portfolio
            </p>
            <h2
              id="portfolio-title"
              className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl`}
            >
              Featured <span className="text-blue-500">Projects</span>
            </h2>
            <p className="text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">
              Real-world AI automation and intelligent systems built for modern businesses.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-500/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
          >
            View All Projects <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {projects.slice(0, 4).map((project) => (
            <li key={project.slug}>
              <Link
                href={project.href ?? `/portfolio/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-950/70 transition duration-300 ease-out hover:border-blue-500/70 hover:shadow-[0_12px_40px_-8px_rgba(59,130,246,0.45)] focus-visible:border-blue-500/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-safe:hover:-translate-y-1"
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-gray-900">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 92vw"
                    className="object-cover transition duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className={`${headingFont} mb-2 text-lg font-semibold leading-snug text-white`}>
                    {project.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-gray-400">
                    {project.shortDescription.split(/(\d+%)/g).map((part: string, idx: number) =>
                      /\d+%/.test(part) ? (
                        <span key={idx} className="font-semibold text-white">
                          {part}
                        </span>
                      ) : (
                        part
                      ),
                    )}
                  </p>
                  <span className="mt-auto inline-flex items-center max-md:justify-center gap-1 text-sm font-semibold text-blue-400 transition-colors group-hover:text-blue-300">
                    {project.href ? "Read case study" : "View project"}
                    <span aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
