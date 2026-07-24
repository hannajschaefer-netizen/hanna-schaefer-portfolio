export type Capability = {
  number: string;
  title: string;
  description: string;
};

export type Project = {
  number: string;
  category: string;
  title: string;
  summary: string;
  role: string;
  systems: string[];
  href: string;
  featured?: boolean;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const capabilities: Capability[] = [
  {
    number: "01",
    title: "Systems thinking",
    description:
      "I look beyond the individual request to understand the platforms, data flows, dependencies, business rules, and user behaviors surrounding it. That perspective helps me identify root problems before the team invests in the wrong solution.",
  },
  {
    number: "02",
    title: "Cross-functional leadership",
    description:
      "I create a shared language between stakeholders, developers, marketers, operations teams, vendors, and end users. Each group gets the context it needs without allowing competing priorities to blur the goal.",
  },
  {
    number: "03",
    title: "Ownership through ambiguity",
    description:
      "I organize incomplete information, surface the decisions that matter, define a workable path forward, and keep the team moving as new information emerges.",
  },
];

export const projects: Project[] = [
  {
    number: "01",
    category: "B2B E-commerce",
    title: "Rebuilding a digital commerce experience around complex customer logic",
    summary:
      "I led the ongoing strategy and delivery of a B2B commerce ecosystem where pricing, product visibility, customer access, procurement rules, and content were distributed across multiple platforms. The work required understanding how Sana Commerce, Business Central, master data, punchout systems, and internal workflows affected one another—and creating a usable experience despite that complexity.",
    role: "Product strategy · Technical delivery · UX · Team leadership",
    systems: [
      "Sana Commerce",
      "Business Central",
      "HubSpot",
      "Cloudflare",
      "Ariba",
      "Coupa",
    ],
    href: "/work/b2b-commerce",
    featured: true,
  },
  {
    number: "02",
    category: "Platform migration",
    title: "Managing a high-risk website transition without losing the business underneath it",
    summary:
      "A domain and platform transition created risks across redirects, indexing, analytics, customer access, product visibility, and revenue-generating workflows. I coordinated the technical investigation, prioritized critical failures, aligned internal teams and vendors, and separated immediate recovery from the larger platform strategy.",
    role: "Migration planning · Risk management · Technical troubleshooting",
    systems: [
      "Sana Commerce",
      "Cloudflare",
      "Google Search Console",
      "HubSpot",
      "ERP integrations",
    ],
    href: "/work/platform-migration",
  },
  {
    number: "03",
    category: "Interactive product",
    title: "Turning a static marketing idea into an interactive assessment product",
    summary:
      "I designed and developed an interactive readiness assessment with conditional questions, automated scoring, personalized results, lead capture, downloadable recommendations, and a structured path into a consultation.",
    role: "Product definition · UX strategy · Front-end development",
    systems: ["HTML", "CSS", "JavaScript", "HubSpot", "PDF generation"],
    href: "/work/interactive-assessment",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Understand the system",
    description:
      "Map the people, platforms, dependencies, business rules, risks, and constraints surrounding the problem. This prevents the team from treating a symptom as the project.",
  },
  {
    number: "02",
    title: "Define the real decision",
    description:
      "Turn broad requests and competing opinions into a clear problem statement, desired outcome, scope, and set of priorities.",
  },
  {
    number: "03",
    title: "Create alignment",
    description:
      "Give stakeholders visibility into the work while protecting the delivery team from unnecessary churn. The goal is enough shared understanding to move forward responsibly.",
  },
  {
    number: "04",
    title: "Deliver, validate, and adapt",
    description:
      "Break the work into executable phases, resolve blockers, test assumptions, and adjust as the system reveals new information.",
  },
];

export const skillGroups = [
  {
    title: "Product & delivery",
    items: [
      "Roadmaps",
      "Requirements and scope",
      "Prioritization",
      "Stakeholder management",
      "Cross-functional planning",
      "Quality assurance",
      "Vendor coordination",
      "Team leadership",
    ],
  },
  {
    title: "Platforms & integrations",
    items: [
      "Sana Commerce",
      "Microsoft Dynamics 365 Business Central",
      "HubSpot",
      "Cloudflare",
      "Ariba",
      "Coupa",
      "GHX",
      "Punchout systems",
      "REST APIs",
    ],
  },
  {
    title: "Web & experience",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive design",
      "Information architecture",
      "Accessibility",
      "SEO",
      "Analytics",
      "Conversion strategy",
    ],
  },
  {
    title: "Systems & operations",
    items: [
      "Data mapping",
      "Master-data governance",
      "Integration troubleshooting",
      "Platform evaluation",
      "Migration planning",
      "Dependency mapping",
      "Workflow design",
    ],
  },
];
