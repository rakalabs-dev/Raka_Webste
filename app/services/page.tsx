import type { ReactNode } from "react";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesCTA from "@/components/services/ServicesCTA";
import ServicesProcess from "@/components/services/ServicesProcess";
import ServiceBlock, { type Capability } from "@/components/services/ServiceBlock";
import {
  AutomationFlow,
  PipelineBoard,
  CodeWindow,
  ChatDemo,
} from "@/components/services/ServiceVisuals";

type Service = {
  title: string;
  summary: string;
  capabilities: Capability[];
  stack: string[];
  visual: ReactNode;
};

// Anchor IDs are generated from titles and are linked from the home page and footer
// (e.g. /services#business-automation), so keep titles in sync with those links.
const generateId = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const services: Service[] = [
  {
    title: "Business Automation",
    summary:
      "Quotes, invoices and job admin that run themselves. We connect your forms, CRM, quoting and accounting so work moves from enquiry to invoice without anyone copying data between tools.",
    capabilities: [
      { title: "Automated quoting", text: "Quotes built from your pricing rules and sent as branded PDFs." },
      { title: "Invoicing and payments", text: "Invoices raised and synced to your accounts when a quote is accepted." },
      { title: "Lead routing", text: "Each enquiry goes to the right person or team straight away." },
      { title: "Job handover", text: "Won deals create jobs in your field software, ready to schedule." },
    ],
    stack: ["Zapier", "n8n", "Webhooks", "Python", "Xero"],
    visual: <AutomationFlow />,
  },
  {
    title: "CRM Optimization",
    summary:
      "A CRM your team actually trusts. We restructure your pipeline, clean up your data and automate follow-ups, so you can see where every lead stands and nothing slips through.",
    capabilities: [
      { title: "Pipeline design", text: "Stages that match how you really sell installs and projects." },
      { title: "Data cleanup", text: "Duplicates merged, fields standardised, old records sorted." },
      { title: "Automated follow-ups", text: "Reminders and emails when a quote or lead goes quiet." },
      { title: "Clear reporting", text: "Dashboards showing what's in the pipeline and what's stuck." },
    ],
    stack: ["HubSpot", "Zapier", "Google Sheets", "Webhooks"],
    visual: <PipelineBoard />,
  },
  {
    title: "Full Stack Web Solutions",
    summary:
      "Custom websites, portals and internal tools built with modern, typed code. Fast for visitors, connected to your systems behind the scenes, and built to grow with you.",
    capabilities: [
      { title: "Business websites", text: "Fast, search-friendly sites that turn visitors into enquiries." },
      { title: "Customer and quote portals", text: "Let clients request, view and accept quotes online." },
      { title: "Internal tools", text: "Dashboards and admin apps shaped around your workflow." },
      { title: "APIs and integrations", text: "Your site talks directly to your CRM and other tools." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Python", "Webhooks"],
    visual: <CodeWindow />,
  },
  {
    title: "AI Chatbots for Business",
    summary:
      "AI assistants trained on your services, pricing and FAQs. They answer customers instantly, ask the right qualifying questions and pass warm leads to your team with the details already in the CRM.",
    capabilities: [
      { title: "Lead qualification", text: "Asks the questions your sales team would, then scores the lead." },
      { title: "Customer support", text: "Answers common questions accurately, any time of day." },
      { title: "CRM handoff", text: "Creates the contact and deal and notifies the right person." },
      { title: "Human escalation", text: "Hands tricky conversations to your team with full context." },
    ],
    stack: ["OpenAI", "HubSpot", "Webhooks", "Next.js"],
    visual: <ChatDemo />,
  },
];

export default function ServicesPage() {
  return (
    <div className="relative bg-black text-gray-300 [font-family:var(--font-body,ui-sans-serif,system-ui,sans-serif)]">
      <ServicesHero />

      <div className="relative">
        {services.map((service, index) => (
          <div key={service.title} className={index > 0 ? "border-t border-white/5" : ""}>
            <ServiceBlock
              id={generateId(service.title)}
              index={index}
              total={services.length}
              title={service.title}
              summary={service.summary}
              capabilities={service.capabilities}
              stack={service.stack}
              visual={service.visual}
              reverse={index % 2 !== 0}
            />
          </div>
        ))}
      </div>

      <ServicesProcess />
      <ServicesCTA />
    </div>
  );
}
