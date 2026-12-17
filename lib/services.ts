import { flags } from "./site";

type ServiceId = "business-automation" | "crm-optimization" | "ai-solutions" | "web-solutions";

export type Service = {
  /** Also the anchor on the Services page, e.g. /services#crm-optimization */
  id: ServiceId;
  title: string;
  /** Home page card */
  short: string;
  tags: string[];
  /** Services page */
  summary: string;
  capabilities: { title: string; text: string }[];
  stack: string[];
};

const allServices: Service[] = [
  {
    id: "business-automation",
    title: "Business Automation",
    short:
      "We turn daily repetitive tasks, like quoting, invoicing and job admin, into automation that runs from start to finish.",
    tags: ["Quotes", "Invoicing", "Job handover"],
    summary:
      "The tasks your business repeats every day should run themselves. We connect your forms, CRM, quoting and accounts into one end-to-end workflow, so work moves from enquiry to invoice without anyone copying data between tools.",
    capabilities: [
      { title: "Automated quoting", text: "Quotes built from your own pricing rules and sent as branded PDFs." },
      { title: "Invoicing and payments", text: "Invoices raised and synced to your accounts when a quote is accepted." },
      { title: "Lead routing", text: "Each enquiry goes straight to the right person." },
      { title: "Job handover", text: "Won deals become jobs in your field software, ready to schedule." },
    ],
    stack: ["Zapier", "n8n", "Make", "Xero"],
  },
  {
    id: "crm-optimization",
    title: "CRM Optimization",
    short:
      "We rebuild your CRM around how you actually sell, so every lead has a next step and follow-ups happen on time.",
    tags: ["HubSpot", "Pipeline", "Follow-ups"],
    summary:
      "A CRM only helps if you can trust what's in it. We shape your pipeline around how EV charging, solar and battery jobs are really sold, clean up the data and automate the follow-ups, so you always know where each lead stands.",
    capabilities: [
      { title: "Pipeline design", text: "Stages that match how you sell installs and projects." },
      { title: "Data cleanup", text: "Duplicates merged, fields standardised, old records sorted." },
      { title: "Automated follow-ups", text: "Reminders and emails when a quote or lead goes quiet." },
      { title: "Clear reporting", text: "Dashboards showing what's in the pipeline and what's stuck." },
    ],
    stack: ["HubSpot", "Zapier", "Make", "Python"],
  },
  {
    id: "ai-solutions",
    title: "AI Solutions",
    short:
      "We put AI to work on the jobs that eat your day: reading enquiries, qualifying leads and answering common questions.",
    tags: ["Enquiry handling", "Lead qualification", "Assistants"],
    summary:
      "AI can transform your business when it has a clear job to do. We add it where it earns its place: reading enquiries, qualifying leads, pulling details out of documents and answering customers, with a person in control of the decisions that matter.",
    capabilities: [
      { title: "Enquiry handling", text: "Reads incoming messages and pulls out job type, location and urgency." },
      { title: "Customer assistants", text: "Chat assistants trained on your services, pricing and FAQs." },
      { title: "Document processing", text: "Takes the details from surveys, bills and forms into your systems." },
      { title: "Human handoff", text: "Passes anything unusual to a person, with the full context." },
    ],
    stack: ["OpenAI", "Python", "n8n", "HubSpot"],
  },
  // Hidden while flags.showWebServices is false.
  {
    id: "web-solutions",
    title: "Full Stack Web Solutions",
    short:
      "Fast, reliable websites and web apps that connect to the tools you already use and turn visitors into enquiries.",
    tags: ["Websites", "Web apps", "Integrations"],
    summary:
      "Custom websites, portals and internal tools built with modern, typed code. Fast for visitors, connected to your systems behind the scenes, and built to grow with you.",
    capabilities: [
      { title: "Business websites", text: "Fast, search-friendly sites that turn visitors into enquiries." },
      { title: "Customer and quote portals", text: "Let clients request, view and accept quotes online." },
      { title: "Internal tools", text: "Dashboards and admin apps shaped around your workflow." },
      { title: "APIs and integrations", text: "Your site talks directly to your CRM and other tools." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Python"],
  },
];

export const services = allServices.filter(
  (service) => service.id !== "web-solutions" || flags.showWebServices,
);
