import { Eyebrow } from "@/components/ui/SectionHeading";

const sectors = [
  {
    title: "EV charging",
    text: "Site details, charger options, installer scheduling and the paperwork around every install.",
  },
  {
    title: "Solar",
    text: "Enquiries that need qualifying, surveys, proposals and long gaps where follow-ups get forgotten.",
  },
  {
    title: "Battery storage",
    text: "Retrofits and add-ons for past customers, if your CRM can tell you who they are.",
  },
];

const WhyRenewable = () => (
  <section aria-labelledby="why-renewable-title" className="section-divider relative py-16 max-md:text-center md:py-24">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 2xl:max-w-[1440px]">
      <div>
        <Eyebrow>Why renewable energy only</Eyebrow>
        <h2
          id="why-renewable-title"
          className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl"
        >
          One industry, so we <span className="text-blue-500">know our clients exactly</span>
        </h2>
        <p className="max-w-xl max-md:mx-auto text-base leading-relaxed text-gray-400 sm:text-lg">
          RakaVolt is a solo studio, and we chose to work with renewable energy businesses and nobody
          else. You don&apos;t have to explain what a site survey is or why a quote takes so long. We
          already know the work, so we can go straight to improving it.
        </p>
      </div>

      <dl className="divide-y divide-white/10 border-y border-white/10">
        {sectors.map((sector) => (
          <div key={sector.title} className="grid gap-1 py-6 sm:grid-cols-[150px_1fr] sm:gap-6">
            <dt className="text-lg font-semibold text-white">{sector.title}</dt>
            <dd className="text-base leading-relaxed text-gray-400">{sector.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default WhyRenewable;
