// Topic hubs for /blog/topic/[slug]/. Slugs, names and chip labels mirror topicList in
// registry.ts (same order); intros are 80-120 words.
import type { Topic } from "./types";

export const topics: Topic[] = [
  {
    slug: "generative-ai",
    name: "Generative AI & LLMs",
    short: "Generative AI",
    intro:
      "Large language models can draft, summarise, search and reason over text, but turning a demo into a dependable business system is a different job. This hub covers that job: choosing between general and domain-specific models, retrieval-augmented generation, evaluation, cost control and the guardrails that keep output accurate and lawful. It is written for product owners, CTOs and operations leaders who need to decide what to build, what to buy and what to leave alone. Helios Solutions engineers build LLM applications and RAG systems for European businesses, with data protection and the EU AI Act in mind from the first design session, and we share what we learn here.",
    seo: {
      title: "Generative AI and LLM articles",
      description:
        "Articles on generative AI and LLMs: RAG, domain-specific models, evaluation, cost and guardrails, from Helios Solutions engineers who build LLM applications.",
    },
    service: "generative-ai",
    related: ["agentic-ai", "ai-governance", "chatbots"],
  },
  {
    slug: "agentic-ai",
    name: "Agentic AI & AI Agents",
    short: "Agentic AI",
    intro:
      "AI agents go a step beyond chat: they plan a task, call tools and APIs, check their own results and hand over to a person when they should. This hub explains where agents genuinely help, such as triage, back-office workflows and data gathering, and where a simple script or rule is still the better choice. It is for operations, IT and product leaders weighing automation that has to be safe, auditable and affordable. Helios Solutions builds agents with narrow permissions, clear escalation paths and logging that shows what the agent did and why, so the people accountable for a process stay in control of it.",
    seo: {
      title: "Agentic AI and AI agents articles",
      description:
        "Articles on AI agents and agentic AI: where agents help, where rules still win, and how Helios Solutions builds agents with narrow permissions and full logging.",
    },
    service: "generative-ai",
    related: ["generative-ai", "ai-governance", "devops-mlops"],
  },
  {
    slug: "ai-machine-learning",
    name: "AI & Machine Learning",
    short: "AI & ML",
    intro:
      "Not every AI problem needs a large language model. Forecasting, classification, anomaly detection, computer vision and recommendation are still solved best with well-understood machine learning, trained on your own data. This hub covers the practical side: framing a problem so it can be measured, preparing data, choosing models, and running them reliably once they are live. It is for business and technical leaders who want results they can explain to a board or a regulator. Helios Solutions data scientists and engineers deliver ML projects end to end, from a short feasibility study through to production models that are monitored, retrained and owned by your team.",
    seo: {
      title: "AI and machine learning articles",
      description:
        "Articles on applied machine learning: forecasting, classification, computer vision, data preparation and running models in production, from Helios Solutions.",
    },
    service: "artificial-intelligence",
    related: ["data-analytics-bi", "generative-ai", "devops-mlops"],
  },
  {
    slug: "ai-governance",
    name: "AI Governance, Privacy & Security",
    short: "AI governance",
    intro:
      "Using AI responsibly is now a legal and commercial requirement, not a nice extra. This hub covers the EU AI Act, GDPR as it applies to models and training data, privacy-preserving techniques such as synthetic data, and the security risks specific to LLM applications, from prompt injection to data leakage. It is written for CIOs, data protection officers, risk teams and the engineers who support them. Helios Solutions builds governance into delivery: documented data flows, EU data residency where needed, human review for consequential decisions and testing against known attack patterns, so clients can show how their AI systems behave rather than simply assert it.",
    seo: {
      title: "AI governance and privacy articles",
      description:
        "Articles on AI governance, privacy and security: the EU AI Act, GDPR, synthetic data and LLM security risks, with practical guidance from Helios Solutions.",
    },
    service: "generative-ai",
    related: ["generative-ai", "ai-machine-learning", "healthcare-mhealth"],
  },
  {
    slug: "chatbots",
    name: "Chatbots & Conversational AI",
    short: "Chatbots",
    intro:
      "Conversational interfaces have improved sharply with LLMs, yet a chatbot that answers confidently and wrongly is worse than none. This hub covers how to design assistants for customer service, internal help desks and self-service portals that stay grounded in approved content, know when to hand over to a person and measure whether they actually resolve queries. It is for customer experience, support and digital teams planning a first assistant or replacing a rule-based one. Helios Solutions builds conversational AI on retrieval over your own knowledge base, with multilingual support for European markets and analytics that show where answers fall short.",
    seo: {
      title: "Chatbot and conversational AI articles",
      description:
        "Articles on chatbots and conversational AI: grounded answers, human handover, multilingual support and measuring resolution, from the Helios Solutions team.",
    },
    service: "generative-ai",
    related: ["generative-ai", "agentic-ai", "ux-ui-design"],
  },
  {
    slug: "data-analytics-bi",
    name: "Data, Analytics & BI",
    short: "Data & BI",
    intro:
      "Most organisations do not lack data; they lack data they trust and reports people use. This hub covers modern data platforms, data modelling, pipelines, data quality and business intelligence with tools such as Power BI. It explains the trade-offs between warehouses, lakes and lakehouses, and how to scope a reporting project so it delivers early value instead of a long build. It is for finance, operations and IT leaders who want one version of the truth. Helios Solutions data engineers design platforms, migrate legacy reporting and build dashboards with clear definitions, so the numbers in the board pack match the numbers in the system.",
    seo: {
      title: "Data, analytics and BI articles",
      description:
        "Articles on data platforms, data quality and Power BI reporting: warehouses, lakehouses and dashboards people trust, written by Helios Solutions data engineers.",
    },
    service: "big-data-analytics",
    related: ["ai-machine-learning", "cloud-computing", "iot-edge"],
  },
  {
    slug: "cloud-computing",
    name: "Cloud Computing",
    short: "Cloud",
    intro:
      "Cloud is now the default platform for new software, but the bills, the security model and the regulatory questions still catch teams out. This hub covers migration strategies, architecture on AWS and Azure, containers, cost management (FinOps), resilience and EU data residency. It is for CTOs, IT managers and finance teams who want the flexibility of the cloud without losing control of cost or compliance. Helios Solutions cloud engineers plan and run migrations, modernise applications for managed services and set up the monitoring and guardrails that keep environments secure and affordable once the project team has moved on.",
    seo: {
      title: "Cloud computing articles",
      description:
        "Articles on cloud computing: migration, AWS and Azure architecture, FinOps, resilience and EU data residency, from the Helios Solutions cloud engineering team.",
    },
    service: "cloud-computing",
    related: ["devops-mlops", "software-architecture", "green-software"],
  },
  {
    slug: "devops-mlops",
    name: "DevOps & MLOps",
    short: "DevOps",
    intro:
      "Shipping small changes often, safely and with little drama is what separates teams that move quickly from teams that are merely busy. This hub covers continuous integration and delivery, infrastructure as code, test automation, observability, Kubernetes and the extra disciplines that machine learning models need in production. It is for engineering leaders and platform teams who want shorter lead times and fewer failed releases. Helios Solutions engineers set up pipelines, environments and release practices for client products and for our own dedicated teams, measuring delivery with widely used indicators such as deployment frequency and change failure rate.",
    seo: {
      title: "DevOps and MLOps articles",
      description:
        "Articles on DevOps and MLOps: CI/CD, infrastructure as code, test automation, Kubernetes and DORA delivery metrics, written by Helios Solutions engineers.",
    },
    service: "cloud-computing",
    related: ["cloud-computing", "software-architecture", "ai-machine-learning"],
  },
  {
    slug: "microsoft-dotnet",
    name: "Microsoft & .NET",
    short: "Microsoft & .NET",
    intro:
      "Many European businesses run on Microsoft: .NET applications, Azure, Microsoft 365, Dynamics and a growing estate of Power Platform apps. This hub covers modernising older .NET Framework systems, building on Azure, integrating Dynamics and governing low-code development so it helps rather than creates risk. It is for IT managers and architects responsible for a Microsoft-centred estate. Helios Solutions engineers upgrade, extend and support .NET and Azure solutions for clients across Europe, connecting them to Power BI and AI services where that adds real value.",
    seo: {
      title: "Microsoft and .NET articles",
      description:
        "Articles on Microsoft and .NET: modernising .NET Framework apps, Azure, Dynamics and Power Platform governance, from Helios Solutions' Microsoft engineers.",
    },
    service: "microsoft-application-development",
    related: ["cloud-computing", "data-analytics-bi", "software-architecture"],
  },
  {
    slug: "software-architecture",
    name: "Software Architecture",
    short: "Architecture",
    intro:
      "Architecture decisions are the ones that are expensive to change later: how a system is split, how its parts talk to each other and where its data lives. This hub covers those choices plainly, from modular monoliths and microservices to API design, integration patterns and the gradual modernisation of legacy systems. It is for CTOs, tech leads and product owners who need systems that keep working as the business changes. Helios Solutions architects design new products and untangle old ones, recording decisions so the reasoning survives team changes and the next person can build on it with confidence.",
    seo: {
      title: "Software architecture articles",
      description:
        "Articles on software architecture: modular monoliths, microservices, API design, decision records and legacy modernisation, from Helios Solutions architects.",
    },
    service: "software-product-engineering",
    related: ["cloud-computing", "devops-mlops", "web-development"],
  },
  {
    slug: "web-development",
    name: "Web Development",
    short: "Web",
    intro:
      "Web applications carry most B2B products, portals and internal tools, and users judge them on speed, clarity and reliability. This hub covers front-end frameworks, back-end choices, performance, accessibility, security and the practical decisions that keep a web product maintainable for years. It is for product owners, marketing leaders and engineering teams planning a new build or a rebuild. Helios Solutions teams build web applications across modern JavaScript frameworks and established back ends, with accessibility and Core Web Vitals treated as requirements rather than polish at the end.",
    seo: {
      title: "Web development articles",
      description:
        "Articles on web development: front-end frameworks, performance, Core Web Vitals, accessibility and security for long-lived web products, from Helios Solutions.",
    },
    service: "web-application-development",
    related: ["software-architecture", "ux-ui-design", "ecommerce-development"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    short: "Mobile",
    intro:
      "A mobile app lives on someone's personal device, so expectations for speed, battery use and polish are high. This hub covers native and cross-platform development, offline support, app store releases, device integration and the long-term cost of keeping apps current as operating systems change. It is for product and digital leaders deciding whether an app is needed and how to build it. Helios Solutions builds iOS, Android and cross-platform apps for consumer and field use, including healthcare apps that connect to medical devices, and supports them through each new OS release.",
    seo: {
      title: "Mobile app development articles",
      description:
        "Articles on mobile app development: native vs cross-platform, offline support, device integration and app store releases, from the Helios Solutions mobile team.",
    },
    service: "mobile-app-development",
    related: ["ux-ui-design", "healthcare-mhealth", "web-development"],
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    short: "E-commerce",
    intro:
      "Online selling now spans marketplaces, B2B portals with customer-specific pricing and headless storefronts fed by several back-office systems. This hub covers platform selection, integration with ERP and product information systems, checkout performance, payments and the accessibility rules coming into force across the EU. It is for e-commerce managers, retail leaders and B2B sales teams moving more revenue online. Helios Solutions builds and maintains e-commerce platforms for European retailers and manufacturers, and we write here about what keeps a shop fast, accurate and easy to change.",
    seo: {
      title: "E-commerce development articles",
      description:
        "Articles on e-commerce development: platform selection, ERP integration, B2B pricing, checkout performance and EU accessibility rules, from Helios Solutions.",
    },
    service: "ecommerce-platform",
    related: ["web-development", "cms-drupal-wordpress", "ux-ui-design"],
  },
  {
    slug: "cms-drupal-wordpress",
    name: "CMS, Drupal & WordPress",
    short: "CMS",
    intro:
      "A content management system decides how easily your team can publish, translate and reuse content, and how much effort it takes to keep the site secure. This hub covers Drupal, WordPress and headless CMS options, multilingual sites, migrations between platforms and the maintenance that keeps plug-ins and core versions current. It is for marketing, communications and digital teams who run content-heavy sites. Helios Solutions engineers help clients choose a platform that suits their editors, then build, migrate and support it over the long term.",
    seo: {
      title: "CMS, Drupal and WordPress articles",
      description:
        "Articles on Drupal, WordPress and headless CMS: platform choice, multilingual sites, migrations and long-term maintenance, from Helios Solutions engineers.",
    },
    service: "web-application-development",
    related: ["web-development", "ecommerce-development", "ux-ui-design"],
  },
  {
    slug: "ux-ui-design",
    name: "UX/UI Design",
    short: "UX/UI",
    intro:
      "Good design is how a product earns adoption: users find what they need, make fewer mistakes and need less training. This hub covers user research, information architecture, interface design, design systems and accessibility, with a focus on B2B tools where workflows are complex and users are busy. It is for product owners and founders who want evidence, not opinion, behind design choices. Helios Solutions designers work alongside our engineers, testing ideas early with real users and handing over designs that can actually be built, so what ships matches what was agreed.",
    seo: {
      title: "UX and UI design articles",
      description:
        "Articles on UX and UI design for B2B products: user research, information architecture, design systems and accessibility, from Helios Solutions designers.",
    },
    service: "software-product-engineering",
    related: ["web-development", "mobile-app-development", "chatbots"],
  },
  {
    slug: "iot-edge",
    name: "IoT & Edge",
    short: "IoT",
    intro:
      "Connected machines, sensors and devices produce data that can cut downtime, improve quality and open up new service models, but only if it is collected reliably and put to work. This hub covers device connectivity, edge processing, industrial protocols, IoT platforms and analytics such as predictive maintenance. It is for manufacturers, equipment makers and operations leaders building connected products or smarter plants. Helios Solutions engineers have built IoT software for machine builders and construction monitoring, from firmware integration and data pipelines to the dashboards and AI models that turn readings into decisions.",
    seo: {
      title: "IoT and edge computing articles",
      description:
        "Articles on IoT and edge computing: device connectivity, industrial protocols, edge processing and predictive maintenance, from Helios Solutions IoT engineers.",
    },
    service: "internet-of-things",
    related: ["data-analytics-bi", "ai-machine-learning", "cloud-computing"],
  },
  {
    slug: "healthcare-mhealth",
    name: "Healthcare & mHealth Apps",
    short: "Healthcare",
    intro:
      "Healthcare software must be usable by patients and clinicians, secure with sensitive data and interoperable with the systems care teams already use. This hub covers remote patient monitoring, telehealth, patient data platforms, interoperability standards such as HL7 FHIR, and the regulatory questions that arise when software supports clinical decisions. It is for digital health founders, care providers and medical device companies. Helios Solutions has built telemonitoring apps, patient data vaults and provider search platforms for European healthcare clients, and we share practical lessons on building products that care teams trust.",
    seo: {
      title: "Healthcare and mHealth app articles",
      description:
        "Articles on healthcare and mHealth apps: remote patient monitoring, telehealth, HL7 FHIR and EU medical device rules, from Helios Solutions healthcare teams.",
    },
    service: "mobile-app-development",
    related: ["mobile-app-development", "ai-governance", "iot-edge"],
  },
  {
    slug: "outsourcing-dedicated-teams",
    name: "Outsourcing & Dedicated Teams",
    short: "Dedicated teams",
    intro:
      "Working with an external engineering team can add capacity and skills quickly, or it can add cost and confusion. The difference is usually in how the partner is chosen and how the work is run. This hub covers engagement models, partner selection, contracts and data protection, onboarding, communication across time zones and keeping knowledge in your organisation. It is for CTOs, founders and IT managers considering offshore or nearshore support. Helios Solutions runs dedicated teams for European clients, and we write candidly about what makes these relationships work over years rather than months.",
    seo: {
      title: "Outsourcing and dedicated team articles",
      description:
        "Articles on software outsourcing and dedicated teams: engagement models, partner selection, GDPR terms and remote collaboration, from Helios Solutions.",
    },
    service: "talent-on-demand",
    related: ["digital-transformation", "devops-mlops", "software-architecture"],
  },
  {
    slug: "digital-transformation",
    name: "Digital Transformation & IT Consulting",
    short: "Transformation",
    intro:
      "Digital transformation is a vague phrase for a concrete need: changing how work gets done so the business is faster, cheaper to run or better for customers. This hub covers IT strategy, roadmaps, process redesign, technology audits and the change management that decides whether new systems are actually adopted. It is for leadership teams and IT heads who want measurable outcomes rather than slideware. Helios Solutions consultants and engineers help clients assess where they are, prioritise a small number of changes that pay back, and deliver them in steps that can be measured and adjusted.",
    seo: {
      title: "Digital transformation articles",
      description:
        "Articles on digital transformation and IT consulting: IT strategy roadmaps, process redesign, technology audits and change management, from Helios Solutions.",
    },
    service: "digital-transformation",
    related: ["outsourcing-dedicated-teams", "data-analytics-bi", "cloud-computing"],
  },
  {
    slug: "green-software",
    name: "Green & Sustainable Software",
    short: "Green software",
    intro:
      "Software has a carbon footprint through the energy its servers, networks and devices consume, and the choices engineers make affect it more than most people realise. This hub covers measuring software emissions, efficient code and architecture, carbon-aware scheduling and right-sizing cloud resources, often with lower costs as a side effect. It is for engineering leaders and sustainability teams who need to report on and reduce the impact of their digital estate. Helios Solutions engineers apply these practices in cloud and application work, treating efficiency as a design goal alongside performance and reliability.",
    seo: {
      title: "Green and sustainable software articles",
      description:
        "Articles on green and sustainable software: measuring software emissions, efficient code, carbon-aware scheduling and cloud right-sizing, from Helios Solutions.",
    },
    service: "cloud-computing",
    related: ["cloud-computing", "software-architecture", "devops-mlops"],
  },
  {
    slug: "ar-vr-emerging-tech",
    name: "AR/VR & Emerging Tech",
    short: "Emerging tech",
    intro:
      "Augmented and virtual reality, 3D product configurators, spatial computing and other emerging technologies can be genuinely useful or expensive distractions, depending on the problem. This hub looks at them with a practical eye: training and maintenance guidance, product visualisation in e-commerce, remote assistance and the hardware and content costs that decide whether a pilot can scale. It is for innovation, product and marketing leaders exploring what is ready for real use. Helios Solutions engineers prototype and build these experiences when they serve a clear business purpose, and we write honestly about where the technology still falls short.",
    seo: {
      title: "AR, VR and emerging tech articles",
      description:
        "Articles on AR, VR and emerging technology: training, product visualisation, remote assistance and the costs that decide if a pilot scales, by Helios Solutions.",
    },
    related: ["ecommerce-development", "mobile-app-development", "ux-ui-design"],
  },
];
