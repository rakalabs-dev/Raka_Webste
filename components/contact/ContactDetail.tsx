import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { site, socialLinks } from "@/lib/site";

const icons: Record<string, typeof FaWhatsapp> = {
  WhatsApp: FaWhatsapp,
  LinkedIn: FaLinkedin,
  Instagram: FaInstagram,
  Facebook: FaFacebook,
};

const links = [{ label: "WhatsApp", href: site.whatsappUrl }, ...socialLinks].map((link) => ({
  ...link,
  Icon: icons[link.label],
}));

const ContactDetail = () => {
  return (
    <div className="mt-8 border-t border-white/10 pt-6">
      <p className="mb-4 text-sm font-semibold text-white">Or message us</p>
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
