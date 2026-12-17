import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { legalLinks, navLinks, site, socialLinks } from "@/lib/site";
import { services } from "@/lib/services";

const socialIcons: Record<string, string> = {
  LinkedIn: "M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.6v2.2h.05c.5-.95 1.75-2.2 3.6-2.2C19 8 21 10.2 21 14v10h-4v-8.9c0-2.1-.75-3.5-2.6-3.5-1.4 0-2.2.95-2.6 1.85-.15.35-.2.85-.2 1.35V24H8V8z",
  Instagram: "M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm5 5a5 5 0 110 10 5 5 0 010-10zm6.5-.88a1.13 1.13 0 11-2.26 0 1.13 1.13 0 012.26 0zM12 9a3 3 0 100 6 3 3 0 000-6z",
  Facebook: "M22 12a10 10 0 10-11.63 9.88v-6.99H7.9V12h2.47V9.8c0-2.44 1.45-3.8 3.67-3.8 1.06 0 2.17.19 2.17.19v2.39H15c-1.21 0-1.59.75-1.59 1.52V12h2.7l-.43 2.89h-2.27v6.99A10 10 0 0022 12z",
};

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
        {/* Brand */}
        <div className="flex flex-col items-center pt-16 text-center">
          <Link
            href="/"
            aria-label={`${site.name} home`}
            className="mb-5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
          >
            <Image
              src="/pictures/HomePage/voltlogo.png"
              alt={site.name}
              width={180}
              height={140}
              className="h-24 w-auto object-contain"
            />
          </Link>
          <p className="mb-6 max-w-md text-sm leading-relaxed sm:text-base">
            A solo automation and AI studio working only with renewable energy businesses: EV charging, solar
            and battery storage.
          </p>
          {socialLinks.length > 0 && (
            <ul className="flex justify-center gap-3">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-blue-500/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={socialIcons[s.label]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Link columns */}
        <nav
          aria-label="Footer"
          className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-10 border-t border-white/10 pt-12 sm:grid-cols-3"
        >
          <Column title="Services">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/services#${service.id}`} className={linkStyle}>
                  {service.title}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Company">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkStyle}>
                  {l.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Contact">
            <li>
              <a href={`mailto:${site.email}`} className={`${linkStyle} inline-flex items-center gap-2 break-all`}>
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.whatsappUrl}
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
                href={site.calendlyUrl}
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
          {legalLinks.length > 0 && (
            <div className="flex gap-6">
              {legalLinks.map((l) => (
                <Link key={l.label} href={l.href} className={linkStyle}>
                  {l.label}
                </Link>
              ))}
            </div>
          )}
          <p>
            © {new Date().getFullYear()} <span className="font-semibold text-white">{site.name}</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
