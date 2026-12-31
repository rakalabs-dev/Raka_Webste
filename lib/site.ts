/* Single source of truth for brand details and feature flags. */

export const site = {
  name: "RakaVolt",
  url: "https://www.rakavolt.com",
  email: "info@rakavolt.com",
  /** International format, digits only. */
  whatsappNumber: "923104737764",
  /** Every "Book a free workflow review" button links here. */
  calendlyUrl: "https://calendly.com/rakalabs12/30min",
  bookingLabel: "Book a free workflow review",
};

export const flags = {
  /** Website development service: home cards, Services page, footer and contact dropdown. */
  showWebServices: false,
  /** Case Studies and Portfolio: nav, home, footer, sitemap and the pages themselves. */
  showProof: true,
  /** Testimonials section on the home page. */
  showTestimonials: false,
};

/** Only links with a real URL are rendered. Paste the profile or page URL to bring one back. */
export const socialLinks = [
  { label: "LinkedIn", href: "" },
  { label: "Instagram", href: "" },
  { label: "Facebook", href: "" },
].filter((link) => link.href);

export const legalLinks = [
  { label: "Privacy", href: "" },
  { label: "Terms", href: "" },
].filter((link) => link.href);

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  ...(flags.showProof ? [{ href: "/portfolio", label: "Portfolio" }] : []),
  { href: "/contact", label: "Contact" },
];
