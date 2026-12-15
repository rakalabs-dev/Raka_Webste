"use client";

import Image from "next/image";

// Row 1 technologies
const row1Technologies = [
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Zapier", logo: "https://cdn.simpleicons.org/zapier" },
  { name: "n8n", logo: "https://cdn.simpleicons.org/n8n" },
  { name: "HubSpot", logo: "https://cdn.simpleicons.org/hubspot" },
  { name: "Salesforce", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg" },
  { name: "Make", logo: "https://cdn.simpleicons.org/make/ffffff" },
  { name: "OpenAI", logo: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/openai.svg" },

  // ✅ NEW
  { name: "Stripe", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/stripe.svg" },
  { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { 
    name: "AWS", 
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" 
  },
  { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
];

// Row 2 technologies
const row2Technologies = [
  { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
  { name: "HuggingFace", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/huggingface.svg" },
  { name: "LangChain", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/langchain.svg" },

  // ✅ NEW
  { name: "Flutter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
  { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
  { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
];

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

// Logos that are black by default and need inverting to show on a dark background
const invertOnDark = new Set(["Next.js", "Stripe", "HuggingFace", "LangChain", "OpenAI"]);

const TechRow = ({ technologies, reverse = false }: { technologies: typeof row1Technologies; reverse?: boolean }) => {
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`flex w-max gap-3 md:gap-4 ${reverse ? "animate-scroll-reverse" : "animate-scroll"} group-hover:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]`}
      >
        {[...technologies, ...technologies].map((tech, index) => (
          <div
            key={index}
            aria-hidden={index >= technologies.length}
            className="flex min-w-[130px] items-center gap-3 rounded-xl border border-white/10 bg-gray-950/80 px-4 py-3 transition duration-300 hover:border-blue-500/60 hover:shadow-[0_0_30px_-8px_rgba(59,130,246,0.6)] md:min-w-[170px] md:px-5"
          >
            <Image
              src={tech.logo}
              alt=""
              width={28}
              height={28}
              className={`h-6 w-6 object-contain md:h-7 md:w-7 ${invertOnDark.has(tech.name) ? "invert" : ""}`}
              unoptimized
            />
            <p className="whitespace-nowrap text-sm font-medium text-gray-200 md:text-base">{tech.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Technologies = () => {
  return (
    <section aria-labelledby="technologies-title" className="relative py-16 md:py-24">
      <div className="mx-auto mb-12 max-w-2xl px-4 text-center sm:px-6">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
          Our stack
        </p>
        <h2
          id="technologies-title"
          className={`${headingFont} mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl`}
        >
          Cutting-Edge <span className="text-blue-500">Technologies</span>
        </h2>
        <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
          We leverage modern automation, AI, and cloud platforms to deliver scalable, reliable, and
          intelligent business systems.
        </p>
      </div>

      <ul className="sr-only">
        {[...row1Technologies, ...row2Technologies].map((t) => (
          <li key={t.name}>{t.name}</li>
        ))}
      </ul>

      <div className="space-y-4 md:space-y-6" aria-hidden="true">
        <TechRow technologies={row1Technologies} />
        <TechRow technologies={row2Technologies} reverse />
      </div>

      <p className="mx-auto mt-12 max-w-3xl px-4 text-center text-base leading-relaxed text-gray-400 sm:px-6 sm:text-lg">
        Harness the power of the latest programming languages,{" "}
        <span className="font-semibold text-white">AI frameworks</span>,{" "}
        <span className="font-semibold text-white">automation platforms</span>, and{" "}
        <span className="font-semibold text-white">cloud infrastructure</span> to build{" "}
        <span className="font-semibold text-blue-400">intelligent, scalable systems</span> that
        accelerate business growth.
      </p>
    </section>
  );
};

export default Technologies;
