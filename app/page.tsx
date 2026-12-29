import Hero from "@/components/home/Hero";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhyRenewable from "@/components/home/WhyRenewable";
import Technologies from "@/components/home/Technologies";
import CaseStudyPreview from "@/components/home/CaseStudyPreview";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import TrustSection from "@/components/home/TrustSection";
import HowItWorks from "@/components/ui/HowItWorks";
import ClosingCTA from "@/components/ui/ClosingCTA";
import { flags } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "RakaVolt | Automation and AI for EV Charging and Solar Businesses",
  "We analyze your EV charging, solar or battery storage business first, then build end-to-end automated workflows that significantly reduce manual workload.",
  "/",
);

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <HowItWorks />
      <WhyRenewable />
      <Technologies />
      {flags.showProof && (
        <>
          <CaseStudyPreview />
          <PortfolioPreview />
        </>
      )}
      {flags.showTestimonials && <TrustSection />}
      <ClosingCTA />
    </>
  );
}
