import { SiHubspot, SiMake, SiN8N, SiOpenai, SiPython, SiXero, SiZapier } from "react-icons/si";

const tools = [
  { name: "Zapier", Icon: SiZapier },
  { name: "n8n", Icon: SiN8N },
  { name: "Make", Icon: SiMake },
  { name: "HubSpot", Icon: SiHubspot },
  { name: "Xero", Icon: SiXero },
  { name: "Python", Icon: SiPython },
  { name: "OpenAI", Icon: SiOpenai },
];

const Technologies = () => (
  <section aria-labelledby="technologies-title" className="section-divider relative py-12 md:py-16">
    <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8 2xl:max-w-[1440px]">
      <h2 id="technologies-title" className="mb-8 text-xl font-semibold text-white sm:text-2xl">
        The tools we build with
      </h2>
      <ul className="flex flex-wrap justify-center gap-3 md:gap-4">
        {tools.map(({ name, Icon }) => (
          <li
            key={name}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-gray-950/80 px-4 py-3 text-sm font-medium text-gray-200 md:px-5 md:text-base"
          >
            <Icon className="h-5 w-5 text-blue-400 md:h-6 md:w-6" aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Technologies;
