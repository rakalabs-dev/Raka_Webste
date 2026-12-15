import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import Mission from "@/components/about/Mission";
import Values from "@/components/about/Values";
import ServicesCTA from "@/components/services/ServicesCTA";
// import Founders from "@/components/about/Founders";

export default function AboutPage() {
  return (
    <div className="relative bg-black text-gray-300 [font-family:var(--font-body,ui-sans-serif,system-ui,sans-serif)]">
      <AboutHero />
      <AboutStory />
      <Mission />
      {/* <Founders /> */}
      <Values />
      <ServicesCTA />
    </div>
  );
}
