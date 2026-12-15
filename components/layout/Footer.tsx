import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const services = [
  { label: "Business Automation", href: "/services#business-automation" },
  { label: "CRM Optimization", href: "/services#crm-optimization" },
  { label: "Full Stack Web Solutions", href: "/services#full-stack-web-solutions" },
  { label: "AI Chatbots for Business", href: "/services#ai-chatbots-for-business" },
];

const company = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "#",
    path: "M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.6v2.2h.05c.5-.95 1.75-2.2 3.6-2.2C19 8 21 10.2 21 14v10h-4v-8.9c0-2.1-.75-3.5-2.6-3.5-1.4 0-2.2.95-2.6 1.85-.15.35-.2.85-.2 1.35V24H8V8z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm5 5a5 5 0 110 10 5 5 0 010-10zm6.5-.88a1.13 1.13 0 11-2.26 0 1.13 1.13 0 012.26 0zM12 9a3 3 0 100 6 3 3 0 000-6z",
  },
  {
    label: "Facebook",
    href: "#",
    path: "M22 12a10 10 0 10-11.63 9.88v-6.99H7.9V12h2.47V9.8c0-2.44 1.45-3.8 3.67-3.8 1.06 0 2.17.19 2.17.19v2.39H15c-1.21 0-1.59.75-1.59 1.52V12h2.7l-.43 2.89h-2.27v6.99A10 10 0 0022 12z",
  },
];

const linkStyle =
  "rounded text-sm text-gray-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400";

const Column = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="text-center">
    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-white">{title}</p>
    <ul className="space-y-3">{children}</ul>
  </div>
);

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-gray-400 [font-family:var(--font-body,ui-sans-serif,system-ui,sans-serif)]">
      <div
        className="pointer-events-none absolute -bottom-48 left-1/2 h-96 w-[1000px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[1440px]">
        {/* CTA panel */}
        <div className="pt-16 md:pt-20">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gray-950/80 px-6 py-10 text-center sm:px-10 md:py-12">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className={`${headingFont} mb-3 text-2xl font-bold tracking-tight text-white sm:text-3xl`}>
                Ready to automate your <span className="text-blue-500">operations</span>?
              </p>
              <p className="mb-7 text-sm leading-relaxed text-gray-400 sm:text-base">
                Book a free workflow review and see where automation and AI fit in your business.
              </p>
              <a
                href="https://calendly.com/rakalabs12/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:text-base"
              >
                Book a free workflow review <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Brand */}
        <div className="flex flex-col items-center pt-16 text-center">
          <Link
            href="/"
            aria-label="RAKA VOLT home"
            className="mb-5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
          >
            <Image
              src="/pictures/HomePage/voltlogo.png"
              alt="RAKA VOLT"
              width={180}
              height={140}
              className="h-24 w-auto object-contain"
            />
          </Link>
          <p className="mb-6 max-w-md text-sm leading-relaxed sm:text-base">
            Building the digital systems powering the future of EV &amp; renewable energy.
          </p>
          <ul className="flex justify-center gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-blue-500/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Link columns */}
        <nav
          aria-label="Footer"
          className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-10 border-t border-white/10 pt-12 sm:grid-cols-3"
        >
          <Column title="Services">
            {services.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkStyle}>
                  {l.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Company">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkStyle}>
                  {l.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Contact">
            <li>
              <a href="mailto:rakavolts@gmail.com" className={`${linkStyle} inline-flex items-center gap-2 break-all`}>
                rakavolts@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/923104737764"
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkStyle} inline-flex items-center gap-2`}
              >
                <FaWhatsapp className="h-4 w-4 text-blue-400" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <a
                href="https://calendly.com/rakalabs12/30min"
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkStyle} inline-flex items-center gap-2`}
              >
                Book a call
              </a>
            </li>
          </Column>
        </nav>

        {/* Bottom */}
        <div className="mt-14 flex flex-col items-center justify-center gap-3 border-t border-white/10 py-8 text-center text-sm">
          <div className="flex gap-6">
            <a href="#" className={linkStyle}>Privacy</a>
            <a href="#" className={linkStyle}>Terms</a>
          </div>
          <p>
            © {new Date().getFullYear()} <span className="font-semibold text-white">RAKA VOLT</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
