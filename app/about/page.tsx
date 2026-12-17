import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import Mission from "@/components/about/Mission";
import Values from "@/components/about/Values";
import ClosingCTA from "@/components/ui/ClosingCTA";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About RakaVolt | A Solo Automation Studio for Renewable Energy",
  "RakaVolt is a solo automation and AI studio that works only with renewable energy businesses. Solutions built around how you work, not generic developers.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Mission />
      <Values />
      <AboutStory />
      <ClosingCTA />
    </>
  );
}
