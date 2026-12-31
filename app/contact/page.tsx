import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactNextSteps from "@/components/contact/ContactNextSteps";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact RakaVolt | Book a Free Workflow Review",
  "Run an EV charging, solar or battery storage business? Tell us which tasks take up your day, or book a free workflow review to see what is worth automating.",
  "/contact",
);

export default function ContactPage() {
  return (
    <div className="relative bg-black text-gray-300 [font-family:var(--font-body,ui-sans-serif,system-ui,sans-serif)]">
      <ContactHero />

      <section aria-label="Contact form and details" className="section-divider relative py-8 max-md:pt-12 md:py-12">
        <div className="mx-auto grid max-w-7xl items-start gap-5 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-6 lg:px-8 2xl:max-w-[1440px]">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>

      <ContactNextSteps />
    </div>
  );
}
