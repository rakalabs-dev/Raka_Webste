import type { CaseStudy } from "@/components/case-study/ProjectCaseStudy";

const surveyRules: [string, string][] = [
  ["Phase supply (single or three)", "Which chargers suit the home"],
  ["Solar-capable charger needed?", "Whether a solar-capable model is recommended"],
  ["Location (for example, attached garage)", "Installation approach and job notes for the installer"],
  ["Cable length needed", "Cable and accessories in the job materials"],
  ["Other house details", "Scope of the installer's job quote"],
];

const priceNote =
  "Every quote shows one recommended charger and two alternatives, each priced as charger plus installation. The installation price is the same whichever charger is chosen, so comparing options stays simple.";

const tools = (logs: string): [string, string][] => [
  ["Website survey form", "Collects the customer's answers and starts the flow"],
  ["Zapier", "Connects every tool and runs the automations from two triggers"],
  ["HubSpot", "CRM for contacts, deals and follow-up"],
  ["Google Sheets", logs],
  ["Outlook", "Sends quotes and customer emails"],
  ["SMS messaging", "Sends text updates at each step"],
  ["Xero", "Creates invoices and sends the paid invoice"],
  ["Delivery partner", "Ships the charger and accessories to the customer"],
  ["Job status tracker", "Shows the current stage of each job"],
];

const pipelineFooter =
  "Email (Outlook) and SMS updates go out at each step, every job is logged in Google Sheets, and a job status tracker shows where each order stands.";

const salesSteps: CaseStudy["pipeline"]["steps"] = [
  {
    step: "Survey submitted",
    by: "Customer",
    byLabel: "Customer",
    trigger: "Trigger 1",
    notes: "Creates the contact and deal in HubSpot and logs the answers in Sheets",
  },
  { step: "Quote generated and emailed", by: "Automatic", byLabel: "Automatic", notes: "Three options, installation included" },
  { step: "Invoice generated", by: "Automatic", byLabel: "Automatic", notes: "Created in Xero" },
  { step: "Payment made", by: "Customer", byLabel: "Customer", notes: "Online payment" },
  { step: "Payment verified", by: "Automatic", byLabel: "Automatic", trigger: "Trigger 2", notes: "Paid invoice sent from Xero" },
];

const fulfilmentSteps: CaseStudy["pipeline"]["steps"] = [
  { step: "Order sent to delivery partner", by: "Automatic", byLabel: "Automatic", notes: "Customer told to expect a 3 to 5 day window" },
  { step: "Charger and accessories checked, then shipped", by: "Partner", byLabel: "Team + delivery partner", notes: "Quality check before dispatch" },
  { step: "Installer selected", by: "Team", byLabel: "Team (manual)", notes: "A person decides where judgement is needed" },
  { step: "Installer job quote accepted, job assigned", by: "Team", byLabel: "Installer + team", notes: "Job details, materials and cost" },
  { step: "Job closed", by: "Automatic", byLabel: "Automatic", notes: "Zapier timer, 5 days after installation if there are no queries" },
];

const journeyStart = [
  { title: "Survey", text: "The customer answers a few plain-language questions about their home on the website." },
  {
    title: "Quote",
    text: "A designed quote shows one recommended charger and two alternatives, each priced as charger plus installation, so the full cost is clear.",
  },
  { title: "Pay", text: "The customer picks a charger and pays online. A paid invoice is sent automatically." },
];

const journeyEnd = [
  {
    title: "Deliver",
    text: "The charger and accessories are checked and shipped by a delivery partner, with a 3 to 5 day delivery window.",
  },
  {
    title: "Install",
    text: "The team selects an installer, who receives a job quote covering the work, materials and cost. The job closes automatically 5 days after installation if there are no queries.",
  },
];

const commonGoals = [
  { title: "Less manual quoting", text: "Survey answers feed the quote directly." },
  { title: "Fewer customer questions", text: "One recommendation and two alternatives replace an open-ended choice." },
  { title: "Better installer briefs", text: "Home details, cable length and materials arrive in one job quote." },
  { title: "Customers stay informed", text: "Email and SMS updates go out at every step." },
  { title: "Less admin after the sale", text: "Invoicing, payment checks, delivery handoff and job closing run automatically." },
];

export const autovolt: CaseStudy = {
  name: "AutoVolt",
  subtitle: "EV Survey Quoting",
  intro:
    "One guided journey from a short home survey to an installed charger: a clear three-option quote, online payment, delivery and installation, with customer updates at every step.",
  video: {
    src: "/Projects/AutoVolt/autovolt-promo.mp4",
    poster: "/Projects/AutoVolt/thumbnail.png",
    caption: "30-second walkthrough of the AutoVolt demo. Sample data and a fictional brand throughout.",
  },
  overview: [
    { label: "Client type", value: "Online EV charger retailer with installation, Australia" },
    { label: "Journey", value: "Survey → Quote → Pay → Deliver → Install" },
    { label: "Tools", value: "Zapier, HubSpot, Xero, Google Sheets, Outlook, SMS" },
    { label: "Our role", value: "End-to-end process design and the full automation layer" },
  ],
  problem: {
    title: "Buying an EV charger online is harder than it should be",
    intro:
      "Most customers don't know which charger suits their home. Without guidance, the retailer fills the gap by hand, and the installer pays the price for incomplete information.",
    items: [
      {
        who: "the customer",
        text: "Faces a confusing choice among many chargers, without knowing their phase supply, the best spot in the garage, or whether they need solar compatibility.",
      },
      {
        who: "the retailer",
        text: "Answers the same questions again and again, builds every quote by hand and loses time to avoidable back-and-forth.",
      },
      { who: "the installer", text: "Arrives with missing details about the home, the cable run and the materials the job needs." },
    ],
  },
  journey: {
    intro:
      "A guided survey replaces guesswork. From there the whole order runs as one connected flow that keeps the customer informed by email and SMS at every step.",
    steps: [...journeyStart, ...journeyEnd],
  },
  survey: {
    rules: surveyRules,
    priceNote,
    scenario:
      "A single-phase home with an attached garage that wants to use solar. The demo recommends the Zappi (tethered), with the Tesla Wall Connector Gen 3 and the my energy glo as alternatives.",
  },
  pipeline: {
    title: "Two triggers, one automated pipeline",
    intro:
      "Zapier starts everything from two events: a survey submission and a confirmed payment. People stay in the loop only where judgement is needed, such as choosing an installer.",
    steps: [...salesSteps, ...fulfilmentSteps],
    footer: pipelineFooter,
  },
  exceptions: [
    { title: "Failed payment or automation error", text: "Automation logs are checked daily and any step is rerun when needed." },
    { title: "Installer declines", text: "The team reassigns the job manually." },
    { title: "Delivery delay", text: "The customer is given a delivery window rather than a fixed date." },
  ],
  tools: tools("Logs quotes, payments and deliveries"),
  goals: commonGoals,
  setup: [
    ["Charger catalogue", "Models, prices and the rules for which home suits which charger (phase supply, solar compatibility)."],
    ["Installation pricing", "How the installation price is set and what it includes."],
    ["Survey questions", "Agreed wording that matches the catalogue rules."],
    ["Accounts and access", "CRM, accounting, email, spreadsheet and automation tools, plus the online payment method."],
    ["Delivery and installer process", "The delivery partner, the installer list and how jobs are offered."],
    ["Message templates", "Email and SMS wording for each step."],
    ["An owner for exceptions", "Someone who checks the logs and handles declined installers and failed runs."],
  ],
  limits:
    "In the original design, installer selection and exception handling are manual, and failed runs are found by checking the logs daily. A new build could add automatic alerts when a run fails and clear rules for offering jobs to installers.",
  role: "RakaVolt designed the end-to-end process and built the automation layer: the Zapier flows, Xero invoicing, the delivery handoff and every customer message. For this demo we also built the survey front end and the installer job quote from scratch.",
};

export const bidivolt: CaseStudy = {
  name: "BidiVolt",
  subtitle: "Bidirectional Charger Ordering",
  intro:
    "A bidirectional EV charger order taken from first enquiry to installed charger, with a home check and network approval after payment, so no hardware ships to a home that cannot be connected.",
  video: {
    src: "/Projects/BIDIvolt/bidivolt-promo.mp4",
    poster: "/Projects/BIDIvolt/thumbnail.png",
    caption: "45-second walkthrough of the BidiVolt demo. Sample data and a fictional brand throughout.",
  },
  overview: [
    { label: "Client type", value: "Online bidirectional EV charger retailer with installation, Australia" },
    { label: "Journey", value: "Survey → Quote → Pay → Approval → Deliver → Install" },
    { label: "Example charger", value: "StarCharge Halo bidirectional wallbox, for illustration only" },
    { label: "Tools", value: "Zapier, HubSpot, Xero, Google Sheets, Outlook, SMS" },
  ],
  problem: {
    title: "A bidirectional charger is a different kind of sale",
    intro:
      "A bidirectional charger lets an electric car power the home and, where the network allows it, send energy back. Energex states that all bidirectional charging needs a connection application and approval from the local network operator (the DNSP) before installation. Most customers can't tell whether their home, switchboard or area will be approved, and selling and shipping first creates problems for everyone.",
    items: [
      {
        who: "the customer",
        text: "Faces a confusing choice, and the risk of paying for equipment that cannot be connected.",
      },
      {
        who: "the retailer",
        text: "Quotes by hand, answers the same questions repeatedly and risks sending hardware to homes that are not ready.",
      },
      { who: "the installer", text: "Receives incomplete details about the home, the cable run and the materials needed." },
    ],
  },
  journey: {
    intro:
      "A guided survey replaces guesswork. After payment, a home check and network approval gate the order, and only then do delivery and installation start. The customer is kept informed by email and SMS at every step.",
    steps: [
      ...journeyStart,
      {
        title: "Approval",
        text: "The customer sends photos of the switchboard and residence area. The operations team reviews them and verifies the DNSP approval before anything ships.",
        highlight: true,
      },
      ...journeyEnd,
    ],
  },
  survey: {
    rules: surveyRules,
    priceNote,
    scenario:
      "A single-phase home. The demo recommends the StarCharge Halo, a bidirectional DC wallbox whose single-phase 7.4 kW model is the one currently sold in Australia, with two alternatives from the demo catalogue.",
    scenarioNote:
      "The survey is only the first filter. The home check after payment confirms whether the chosen charger can actually be installed at that address.",
  },
  gate: {
    eyebrow: "Home check and DNSP approval",
    title: "Nothing ships until the home is approved",
    intro:
      "After payment, the order stops at a manual approval gate. An operations team member confirms that the home suits a bidirectional charger and that the DNSP (the company that runs the local electricity network) has approved the connection.",
    steps: [
      { title: "Photos requested", text: "The customer is asked for pictures of their switchboard and the residence area." },
      { title: "Suitability review", text: "The operations team checks that a bidirectional charger suits that home and area." },
      { title: "DNSP approval verified", text: "The same team member verifies the DNSP inspection approval." },
      { title: "Manual release", text: "Once approved, the order is released and delivery and installation follow." },
    ],
    prevents:
      "Hardware being shipped to a home that cannot be connected, and customers waiting on an installation that cannot go ahead.",
  },
  pipeline: {
    title: "Two triggers, one approval gate",
    intro:
      "Zapier starts everything from two events: a survey submission and a confirmed payment. People stay in the loop where judgement is needed: the DNSP approval and installer selection.",
    steps: [
      ...salesSteps,
      {
        step: "Photos of switchboard and residence reviewed",
        by: "Team",
        byLabel: "Operations (manual)",
        notes: "Checks the charger suits the area and home",
      },
      {
        step: "DNSP approval verified, order released",
        by: "Team",
        byLabel: "Operations (manual)",
        notes: "Delivery starts only after this approval",
      },
      ...fulfilmentSteps,
    ],
    footer: pipelineFooter,
  },
  exceptions: [
    { title: "Failed payment or automation error", text: "Automation logs are checked daily and any step is rerun when needed." },
    { title: "Approval not given", text: "Delivery does not start, and the team handles the case manually." },
    { title: "Installer declines", text: "The team reassigns the job manually." },
    { title: "Delivery delay", text: "The customer is given a delivery window rather than a fixed date." },
  ],
  tools: tools("Logs quotes, payments, approvals and deliveries"),
  goals: [
    { title: "Fewer wasted shipments", text: "Hardware only ships once the home check and DNSP approval are done." },
    ...commonGoals,
  ],
  setup: [
    ["Charger catalogue", "The bidirectional models sold, their prices and the rules for which home suits which charger."],
    ["Installation pricing", "How the installation price is set and what it includes."],
    ["Survey questions", "Agreed wording that matches the catalogue rules."],
    ["Home check guidelines", "Which photos the customer must send (switchboard, residence area) and what the team looks for."],
    ["DNSP approval process", "Who handles the approval for each network area and how the team confirms it."],
    ["Accounts and access", "CRM, accounting, email, spreadsheet and automation tools, plus the online payment method."],
    ["Delivery and installer process", "The delivery partner, the installer list and how jobs are offered."],
    ["Message templates", "Email and SMS wording for each step, including the approval stage."],
    ["An owner for exceptions", "Someone who checks the logs and handles declined approvals, declined installers and failed runs."],
  ],
  limits:
    "In the original design, the home check, DNSP approval, installer selection and exception handling are manual, and failed runs are found by checking the logs daily. A new build could add a reminder when the customer's photos haven't arrived and automatic alerts when a run fails.",
  role: "RakaVolt designed the end-to-end process, including the home check and DNSP approval step, and built the automation layer: the Zapier flows, Xero invoicing, the delivery handoff and every customer message. For this demo we also built the survey front end and the installer job quote from scratch.",
};

export const partnervolt: CaseStudy = {
  name: "PartnerVolt",
  subtitle: "Partner-Led Charger Sales",
  intro:
    "An EV charger retailer sells to the customers of other businesses. The customer fills in a survey at the partner's premises, the retailer handles everything after that, and a zero-dollar record invoice makes weekly partner billing clear.",
  video: {
    src: "/Projects/PartnerVolt/partnervolt-promo.mp4",
    poster: "/Projects/PartnerVolt/thumbnail.png",
    caption: "45-second walkthrough of the PartnerVolt demo. Sample data and a fictional brand throughout.",
  },
  overview: [
    { label: "Business model", value: "B2B2C: the retailer sells to the customers of partner businesses" },
    { label: "Client type", value: "Online EV charger retailer with installation, Australia, selling through partners" },
    { label: "Journey", value: "Survey at partner → Quote → Pay → Deliver → Install → Partner billing" },
    { label: "Tools", value: "Zapier, HubSpot, Xero, Google Sheets, Outlook, SMS" },
  ],
  problem: {
    title: "Partners have the customers, but not the time to sell chargers",
    intro:
      "A partner business already has customers in front of it, and many of them need a home charger. But the partner doesn't want to run quoting, payment, delivery and installation, and the retailer needs every sale traced back to the partner who brought it in, or partner billing becomes guesswork.",
    items: [
      { who: "the customer", text: "Faces a confusing choice, made on the spot while buying something else." },
      {
        who: "the partner",
        text: "Wants no extra work or stock, and a clear record of the sales they brought in.",
      },
      {
        who: "the retailer",
        text: "Quotes by hand and has no clean way to bill each partner for the orders they generated.",
      },
    ],
  },
  journey: {
    intro:
      "The customer fills in a short survey at the partner's business and goes on their way. Everything after that happens in the retailer's back office, with email and SMS updates at every step.",
    steps: [
      {
        title: "Survey at partner",
        text: "The customer answers a few questions about their home at the partner's business. The retailer receives every detail in the background.",
      },
      journeyStart[1],
      {
        title: "Pay",
        text: "The customer picks a charger and pays. A paid invoice goes to the customer, and a matching zero-dollar invoice is recorded for the partner.",
      },
      ...journeyEnd,
      {
        title: "Partner billing",
        text: "Each partner's zero-dollar invoices show how many orders they brought in that week, so weekly billing is clear for both sides.",
        highlight: true,
      },
    ],
  },
  survey: { rules: surveyRules, priceNote },
  parties: {
    eyebrow: "How the partner model works",
    title: "Three parties, one traceable order",
    intro:
      "Each party sees something different. Every survey is linked to the partner it came from, so each order is counted against the right partner.",
    rows: [
      {
        who: "Customer",
        experience: "A normal ordering journey: quote, payment, delivery and installation, with email and SMS updates.",
        does: "Fills in the survey at the partner, then chooses a charger and pays.",
      },
      {
        who: "Partner",
        experience: "A simple introduction for their customers, plus a weekly record of what was sold through them.",
        does: "Hosts the survey at their business.",
      },
      {
        who: "Retailer",
        experience: "Every order arrives with the customer's details and the partner it came from.",
        does: "Runs the quote, payment, delivery and installation, and bills partners weekly.",
      },
    ],
    note: {
      title: "The zero-dollar partner invoice",
      text: "When the customer's paid invoice is created in Xero, a second invoice is created for the partner with the price set to $0. No money is due on it: it records that the order was sold through that partner, and the week's records become the basis for weekly billing.",
    },
    footnote: "The customer never sees the partner billing, because it all happens in the back office.",
  },
  pipeline: {
    title: "Two triggers, every sale traced to its partner",
    intro:
      "Zapier starts everything from two events: a survey submission at the partner's location and a confirmed payment. People stay in the loop for installer selection and partner billing.",
    steps: [
      {
        step: "Survey submitted at the partner",
        by: "Customer",
        byLabel: "Customer",
        trigger: "Trigger 1",
        notes: "Creates the contact and deal in HubSpot, linked to the partner, and logs the answers in Sheets",
      },
      ...salesSteps.slice(1, 2),
      { step: "Customer invoice generated", by: "Automatic", byLabel: "Automatic", notes: "Created in Xero" },
      ...salesSteps.slice(3),
      {
        step: "Partner record invoice created",
        by: "Automatic",
        byLabel: "Automatic",
        notes: "Xero, price set to $0, created alongside the customer's paid invoice",
      },
      ...fulfilmentSteps,
      { step: "Weekly partner billing", by: "Team", byLabel: "Team", notes: "Based on the week's zero-dollar partner invoices" },
    ],
    footer: pipelineFooter,
  },
  exceptions: [
    { title: "Failed payment or automation error", text: "Automation logs are checked daily and any step is rerun when needed." },
    { title: "Installer declines", text: "The team reassigns the job manually." },
    { title: "Delivery delay", text: "The customer is given a delivery window rather than a fixed date." },
  ],
  tools: [
    ["Website survey form", "Collects the customer's answers at the partner and starts the flow"],
    ["Zapier", "Connects every tool and runs the automations from two triggers"],
    ["HubSpot", "CRM for contacts and deals, each linked to the partner it came from"],
    ["Google Sheets", "Logs quotes, payments, deliveries and partner orders"],
    ["Outlook", "Sends quotes and customer emails"],
    ["SMS messaging", "Sends text updates at each step"],
    ["Xero", "Creates the customer's paid invoice and the zero-dollar partner record invoice"],
    ["Delivery partner", "Ships the charger and accessories to the customer"],
    ["Job status tracker", "Shows the current stage of each job"],
  ],
  goals: [
    { title: "A new sales channel", text: "Every partner's customers become potential orders, without the partner running the sale." },
    { title: "Clear partner billing", text: "Each order is recorded against its partner, so the weekly bill can be checked against the records." },
    ...commonGoals.slice(0, 4),
  ],
  setup: [
    ["Charger catalogue", "Models, prices and the rules for which home suits which charger."],
    ["Installation pricing", "How the installation price is set and what it includes."],
    ["Partner list and survey access", "The partners taking part and how each offers the survey (link, QR code or tablet), tagged so every survey traces to its partner."],
    ["Survey questions", "Agreed wording that matches the catalogue rules."],
    ["Partner billing terms", "What the weekly bill is based on and when it is issued."],
    ["Accounts and access", "CRM, accounting, email, spreadsheet and automation tools, plus the online payment method."],
    ["Delivery and installer process", "The delivery partner, the installer list and how jobs are offered."],
    ["Message templates", "Email and SMS wording for each step."],
    ["An owner for exceptions", "Someone who checks the logs and handles declined installers and failed runs."],
  ],
  considerations: {
    intro:
      "These should be checked with the partner, an accountant and a lawyer, as the right answers depend on the business and its location.",
    items: [
      { title: "Seller clarity", text: "Customers should be clear about who they are buying from and what the partner's role is." },
      {
        title: "Privacy and consent",
        text: "The survey collects personal and home details, so customers need a clear privacy notice and consent, including any sharing between partner and retailer.",
      },
      { title: "Zero-dollar invoices", text: "Confirm with an accountant how record-only invoices are treated in the books and for tax." },
    ],
  },
  limits:
    "In the original design, installer selection and exception handling are manual, and failed runs are found by checking the logs daily. A new build could generate the weekly partner statement automatically from the records and send alerts when a run fails.",
  role: "RakaVolt designed the end-to-end process, including the partner survey and the zero-dollar partner invoice, and built the automation layer: the Zapier flows, Xero invoicing, the delivery handoff and every customer message. For this demo we also built the survey front end and the installer job quote from scratch.",
};
