import type { ReactNode } from "react";
import ServicesHero from "@/components/services/ServicesHero";
import ServiceBlock from "@/components/services/ServiceBlock";
import { AutomationFlow, PipelineBoard, CodeWindow, ChatDemo } from "@/components/services/ServiceVisuals";
import HowItWorks from "@/components/ui/HowItWorks";
import ClosingCTA from "@/components/ui/ClosingCTA";
import { services, type Service } from "@/lib/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Business Automation, CRM and AI Services for Renewable Energy | RakaVolt",
  "Business automation, CRM optimization and AI solutions for EV charging, solar and battery storage companies. Turn daily repetitive tasks into meaningful automation.",
  "/services",
);

const visuals: Record<Service["id"], ReactNode> = {
  "business-automation": <AutomationFlow />,
  "crm-optimization": <PipelineBoard />,
  "ai-solutions": <ChatDemo />,
  "web-solutions": <CodeWindow />,
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      {services.map((service, index) => (
        <div key={service.id} className={index > 0 ? "md:border-t md:border-white/5" : ""}>
          <ServiceBlock
            id={service.id}
            title={service.title}
            summary={service.summary}
            capabilities={service.capabilities}
            stack={service.stack}
            visual={visuals[service.id]}
            reverse={index % 2 !== 0}
          />
        </div>
      ))}

      <HowItWorks showPrinciples />
      <ClosingCTA />
    </>
  );
}
