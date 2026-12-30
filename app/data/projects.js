export const projects = [
  {
    slug: "autovolt-ev-survey-quoting",
    // Featured project: the card opens the full case study instead of /portfolio/[slug].
    href: "/case-studies/autovolt",
    title: "AutoVolt – EV Survey Quoting",
    shortDescription:
      "One guided journey from a short home survey to an installed EV charger: a three-option quote, payment, delivery and installation, automated end to end with Zapier, HubSpot and Xero.",

    image: "/Projects/AutoVolt/thumbnail.png",

    content: {
      problem:
        "Most customers buying an EV charger online don't know which one suits their home. Retailers answer the same questions repeatedly, build quotes by hand and pass installers incomplete job details.",

      solution:
        "A guided home survey feeds a designed quote with one recommended charger and two alternatives. Payment, invoicing, delivery handoff, installer briefing and job closing then run as one connected, automated flow with email and SMS updates at every step.",

      features: [
        "Guided home survey (phase supply, solar, location, cable length)",
        "Three-option quote: one recommendation plus two alternatives",
        "Automatic Xero invoicing and paid-invoice emails",
        "Automated delivery partner handoff",
        "Installer job quote with home details and materials",
        "Automatic job closing 5 days after installation",
      ],

      techStack: ["Zapier", "HubSpot", "Xero", "Google Sheets", "Outlook", "SMS"],

      impact: [
        "Less manual quoting (design goal)",
        "Fewer customer questions (design goal)",
        "Better installer briefs (design goal)",
        "Customers kept informed at every step (design goal)",
      ],
    },
  },
  {
    slug: "bidivolt-bidirectional-charger-ordering",
    // Featured project: the card opens the full case study instead of /portfolio/[slug].
    href: "/case-studies/bidivolt",
    title: "BidiVolt – Bidirectional Charger Ordering",
    shortDescription:
      "Bidirectional EV charger orders automated from survey to install, with a home check and DNSP network approval after payment so no hardware ships to a home that cannot be connected.",

    image: "/Projects/BIDIvolt/thumbnail.png",

    content: {
      problem:
        "Bidirectional charging needs network (DNSP) approval before installation, and most customers can't tell whether their home will qualify. Selling and shipping first risks hardware going to homes that cannot be connected.",

      solution:
        "A guided survey feeds a three-option quote. After payment, the order stops at a manual home check and DNSP approval gate, and only then do delivery and installation run as one automated flow with email and SMS updates.",

      features: [
        "Guided home survey and three-option quote",
        "Automatic Xero invoicing and paid-invoice emails",
        "Home check from switchboard and residence photos",
        "DNSP approval gate before delivery",
        "Automated delivery partner handoff and installer job quote",
        "Automatic job closing 5 days after installation",
      ],

      techStack: ["Zapier", "HubSpot", "Xero", "Google Sheets", "Outlook", "SMS"],

      impact: [
        "Fewer wasted shipments (design goal)",
        "Less manual quoting (design goal)",
        "Better installer briefs (design goal)",
        "Customers kept informed at every step (design goal)",
      ],
    },
  },
  {
    slug: "partnervolt-partner-led-charger-sales",
    // Featured project: the card opens the full case study instead of /portfolio/[slug].
    href: "/case-studies/partnervolt",
    title: "PartnerVolt – Partner-Led Charger Sales",
    shortDescription:
      "EV chargers sold through partner businesses: the customer fills in a survey at the partner, the retailer automates quote to install, and zero-dollar record invoices make weekly partner billing clear.",

    image: "/Projects/PartnerVolt/thumbnail.png",

    content: {
      problem:
        "Partner businesses have customers who need home chargers but don't want to run the sale, and the retailer needs every order traced back to the partner who brought it in.",

      solution:
        "An on-site survey at the partner feeds a three-option quote. Payment, invoicing, delivery and installation run automatically, and a zero-dollar Xero invoice records each sale against its partner for weekly billing.",

      features: [
        "Survey hosted at partner businesses, tagged to each partner",
        "Three-option quote: one recommendation plus two alternatives",
        "Customer paid invoice plus zero-dollar partner record invoice",
        "Automated delivery partner handoff and installer job quote",
        "Weekly partner billing from the week's records",
        "Automatic job closing 5 days after installation",
      ],

      techStack: ["Zapier", "HubSpot", "Xero", "Google Sheets", "Outlook", "SMS"],

      impact: [
        "A new sales channel through partners (design goal)",
        "Clear partner billing (design goal)",
        "Less manual quoting (design goal)",
        "Customers kept informed at every step (design goal)",
      ],
    },
  },
    {
      slug: "revtalk-ai-support-1",
      title: "RevTalk – AI-Powered EV Charger Support Chatbot",
      shortDescription:
        "AI-powered EV charger support assistant built using RAG architecture and LLM integration.",
      image: "/pictures/projects/RevTalk ss.png",
      content: {
        problem:
          "RevCharge required an automated support system to handle customer inquiries related to EV charger compatibility, pricing, and installation. Manual support limited response time and scalability.",
  
        solution:
          "I built a Retrieval-Augmented Generation (RAG) based AI chatbot that intelligently retrieves product and business information and generates accurate responses in real-time.",
  
        features: [
          "Instant customer support",
          "Context-aware responses",
          "Escalation to human representatives",
          "Seamless website integration",
        ],
  
        techStack: [
          "Python",
          "RAG Architecture",
          "LLM API (Gemini/OpenAI)",
          "Vector Database",
          "Next.js",
          "Tailwind CSS",
        ],
  
        impact: [
          "Reduced manual support workload",
          "Enabled automated assistance outside working hours",
          "Improved customer engagement experience",
        ],
      },
    },
];
