'use client';

import { FaWhatsapp, FaLinkedin, FaInstagram } from "react-icons/fa";

const links = [
  { label: "WhatsApp", href: "https://wa.me/923104737764", Icon: FaWhatsapp },
  { label: "LinkedIn", href: "https://linkedin.com/in/example-profile", Icon: FaLinkedin },
  { label: "Instagram", href: "https://instagram.com/example", Icon: FaInstagram },
];

const ContactDetail = () => {
  return (
    <div className="mt-8 border-t border-white/10 pt-6">
      <p className="mb-4 text-sm font-semibold text-white">Contact Us On</p>
      <ul className="flex flex-wrap gap-3">
        {links.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-gray-200 transition hover:border-blue-500/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <Icon className="h-4 w-4 text-blue-400" aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactDetail;
