// Service pages, set A: AI & data and the core build services.
// Copy follows the approved wireframes; editorial markers removed.
import type { ServicePage } from "./types";

export const servicesA: ServicePage[] = [
  /* ---------------------------------------------------------------- */
  /* Generative & agentic AI                                          */
  /* ---------------------------------------------------------------- */
  {
    slug: "generative-ai",
    kind: "service",
    name: "Generative & agentic AI",
    menuText: "LLM apps, RAG, AI agents",
    group: "ai-data",
    isNew: true,
    title: "Generative AI that works inside your business systems",
    lead: "We build LLM applications, retrieval over your own documents (RAG) and AI agents that act through tools you approve. Designed for GDPR and the EU AI Act from day one.",
    heroImage: "ai-letters",
    secondaryCta: { label: "See AI case studies", href: "/casestudy/?service=generative-ai" },
    expertLabel: "Talk to an AI engineer",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "What we build",
        intro: "From a first proof of concept to a system your teams rely on every day.",
        items: [
          {
            title: "LLM apps and assistants",
            text: "Assistants for staff and customers, grounded in your content. Replaces our old chatbot service.",
            link: { label: "See examples", href: "/casestudy/?service=generative-ai" },
          },
          {
            title: "Retrieval over your data (RAG)",
            text: "Search and answers over documents, tickets and databases, with sources shown for every answer.",
          },
          {
            title: "AI agents and automation",
            text: "Agents that complete tasks through approved tools and APIs, including Model Context Protocol (MCP).",
          },
          {
            title: "Proof of concept to production",
            text: "A short proof of concept on your data, then a production build with evaluation tests.",
          },
          {
            title: "AI governance and the EU AI Act",
            text: "Risk classification, DPIA support, human oversight and logging, built into the design.",
          },
          {
            title: "Data foundations for AI",
            text: "Data quality, access rules and synthetic data, so models learn from data you can trust.",
          },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Built for EU rules",
        title: "Your data stays yours",
        text: "We choose the model per use case: commercial APIs, EU-hosted endpoints or self-hosted open models. Your data is not used to train public models.",
        points: [
          "EU data residency where you need it",
          "GDPR and EU AI Act risk assessment",
          "A person approves high-impact actions",
          "Every answer logged with its sources",
          "Cost and quality monitored per use case",
        ],
        link: { label: "Read: privacy-first AI", href: "/blog/privacy-first-ai-regulated-industries/" },
      },
      {
        type: "process",
        eyebrow: "How a project runs",
        title: "From idea to a system you can trust",
        steps: [
          { title: "Use-case workshop", text: "Pick one use case with a clear owner and a measurable result." },
          { title: "Proof of concept", text: "Build on your data. Measure answer quality with a test set." },
          { title: "Production build", text: "Security, access rules, monitoring and an evaluation suite." },
          { title: "Run and improve", text: "Watch quality, cost and drift. Improve with real feedback." },
        ],
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "What we build with today",
        groups: [
          { label: "Models", items: ["Commercial LLM APIs", "EU-hosted endpoints", "Open-weight models", "Self-hosted options"] },
          { label: "Cloud AI", items: ["Azure OpenAI", "Amazon Bedrock", "Google Vertex AI"] },
          { label: "Frameworks", items: ["LangChain", "LlamaIndex", "Model Context Protocol (MCP)", "Python", "FastAPI"] },
          { label: "Data and search", items: ["pgvector", "Azure AI Search", "Elasticsearch", "Power BI"] },
          { label: "Quality", items: ["Evaluation test sets", "Tracing", "Guardrails", "Red-team prompts"] },
        ],
      },
    ],
    caseStudies: ["ai-car-recognition", "ai-driver-scorecards"],
    showSolBi: true,
    faqs: [
      {
        q: "How do you keep our data out of public models?",
        a: "We pick the model setup per use case: commercial APIs on terms that exclude training on your data, EU-hosted endpoints, or open models we host in your own cloud. Access follows your existing permissions, prompts and answers are logged, and nothing you share is used to train public models.",
      },
      {
        q: "Do we need an AI strategy before a proof of concept?",
        a: "No. A wider strategy can come later. We start with a short workshop to choose one use case with a clear owner and a result you can measure. The proof of concept then shows, on your own data, whether it is worth scaling and what a broader roadmap should include.",
      },
      {
        q: "How does the EU AI Act affect our use case?",
        a: "It depends on what the system does. Most internal assistants and search tools carry light transparency duties, while uses in hiring, credit or safety face stricter rules. We classify your use case early, then build in the logging, human oversight and documentation it needs. Your legal team makes the final call.",
      },
      {
        q: "Can you build on Microsoft Copilot and Azure OpenAI?",
        a: "Yes. Azure OpenAI is one of the platforms we build on, and it suits organisations already on Microsoft 365 and Azure. Where Copilot covers the need, we say so and help you extend it. Where it falls short, we build a custom app in the same Azure tenant, under the same access rules.",
      },
      {
        q: "What does a proof of concept cost?",
        a: "It depends on the use case, the state of your data and how many systems are involved. After a short use-case workshop we scope the proof of concept and quote it as a fixed price, so you know the cost, the timeline and the success measures before any build starts.",
      },
    ],
    topic: "generative-ai",
    articles: [
      "domain-specific-llms-for-enterprises",
      "intelligent-agents-enterprise-automation",
      "privacy-first-ai-regulated-industries",
    ],
    formService: "Generative & agentic AI",
    related: ["artificial-intelligence", "big-data-analytics", "microsoft-application-development", "digital-transformation"],
  },

  /* ---------------------------------------------------------------- */
  /* Artificial intelligence                                          */
  /* ---------------------------------------------------------------- */
  {
    slug: "artificial-intelligence",
    kind: "service",
    name: "Artificial intelligence",
    menuText: "ML, NLP, computer vision",
    group: "ai-data",
    title: "AI that solves a business problem you can measure",
    lead: "Machine learning, language and vision models, and generative AI, built into the systems you already run. We start with the problem, not the model.",
    heroImage: "robot",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=artificial-intelligence" },
    expertLabel: "Talk to an AI engineer",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "AI services",
        items: [
          {
            title: "Generative AI and agents",
            text: "LLM apps, RAG and AI agents. See the full Generative & agentic AI page.",
            link: { label: "Generative & agentic AI", href: "/generative-ai/" },
          },
          {
            title: "Machine learning",
            text: "Prediction and classification models trained on your data, with monitoring in production.",
          },
          {
            title: "Language and document AI (NLP)",
            text: "Extract, classify and summarise text from documents, emails and tickets.",
          },
          {
            title: "Computer vision",
            text: "Image and video recognition, such as vehicle recognition and camera-based safety alerts.",
          },
          {
            title: "Decision management",
            text: "Forecasts and recommendations that feed real decisions, with the reasoning shown.",
          },
          {
            title: "MLOps",
            text: "Pipelines, versioning and monitoring so models keep working after launch.",
          },
        ],
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "What we build with today",
        groups: [
          { label: "Languages", items: ["Python", "SQL"] },
          { label: "ML frameworks", items: ["TensorFlow", "PyTorch", "scikit-learn"] },
          { label: "Platforms", items: ["Azure Machine Learning", "Amazon SageMaker", "MLflow"] },
          { label: "Generative AI", items: ["Azure OpenAI", "Amazon Bedrock", "Open-weight models"] },
        ],
      },
    ],
    caseStudies: ["ai-car-recognition", "ai-driver-scorecards", "cnc-iot-ai-platform"],
    faqs: [
      {
        q: "Where do we start if we have never used AI?",
        a: "Start with a business problem, not a model. In a short workshop we find where decisions or manual work cost you most, check what data you already have, and pick one use case with a measurable result. A small proof of concept then shows whether AI really helps before you invest more.",
      },
      {
        q: "How much data do we need?",
        a: "Less than most teams expect, but it has to be the right data. Some problems need thousands of labelled examples; others work with pre-trained models and a few hundred. Generative AI often needs only your documents. We assess quality and volume early, and say plainly if the data is not ready yet.",
      },
      {
        q: "How do you handle GDPR and the EU AI Act?",
        a: "We design for both from the start: a lawful basis for the data, minimisation, access rules and EU hosting where needed, plus a risk classification under the AI Act. We support your DPIA, build in human oversight and logging, and document the model so your compliance team can review it.",
      },
      {
        q: "What is the difference between this page and Generative & agentic AI?",
        a: "This page covers the full range of AI work: prediction models, language and document AI, computer vision, decision support and MLOps. The Generative & agentic AI page goes deeper on LLM applications, retrieval over your documents and AI agents. Many projects combine both, and the same engineers work across them.",
      },
    ],
    topic: "ai-machine-learning",
    articles: [
      "data-quality-foundation-for-ai",
      "synthetic-data-innovation-and-privacy",
      "intelligent-agents-enterprise-automation",
    ],
    formService: "Artificial intelligence",
    related: ["generative-ai", "big-data-analytics", "internet-of-things", "python-development"],
  },

  /* ---------------------------------------------------------------- */
  /* Big data & analytics                                             */
  /* ---------------------------------------------------------------- */
  {
    slug: "big-data-analytics",
    kind: "service",
    name: "Big data & analytics",
    menuText: "Data platforms, Power BI",
    group: "ai-data",
    title: "Data your teams trust, in reports they actually use",
    lead: "We design data platforms, pipelines and Power BI reporting, so decisions rest on one version of the numbers.",
    heroImage: "dashboard-dark",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=big-data-analytics" },
    expertLabel: "Talk to a data engineer",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Data services",
        items: [
          {
            title: "Data consulting and strategy",
            text: "Which data matters, who owns it, and a platform plan that fits your budget.",
          },
          {
            title: "Data integration",
            text: "Pipelines from ERP, CRM, IoT devices and files into one platform.",
          },
          {
            title: "Platform implementation",
            text: "Warehouse or lakehouse on Azure or AWS, with access rules and lineage.",
          },
          {
            title: "Optimisation",
            text: "Faster queries, lower cloud cost, fewer broken reports.",
          },
          {
            title: "BI and dashboards",
            text: "Power BI reports and KPIs, delivered by email or embedded in your apps.",
          },
          {
            title: "Ask your data with SOL BI",
            text: "Our group product answers data questions in plain language.",
            link: { label: "Visit solbi.ai", href: "https://solbi.ai" },
          },
        ],
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "What we build with today",
        groups: [
          { label: "Microsoft", items: ["Azure SQL", "Power BI", "Power Query", "DAX", "Microsoft Fabric"] },
          { label: "Platforms", items: ["Databricks", "Snowflake", "PostgreSQL"] },
          { label: "Pipelines", items: ["dbt", "Apache Spark", "Python", "Azure Data Factory"] },
        ],
      },
    ],
    caseStudies: ["data-visualisation-using-powerbi", "concrete-strength-monitoring", "cnc-iot-ai-platform"],
    faqs: [
      {
        q: "Warehouse or lakehouse: which do we need?",
        a: "If your data is mostly structured, from ERP, CRM and finance systems, and the main use is reporting, a warehouse is usually simpler and cheaper. A lakehouse suits large volumes of mixed data, such as IoT readings, logs or files, especially if machine learning is planned. We recommend after reviewing your sources and use cases.",
      },
      {
        q: "Can you take over our existing Power BI reports?",
        a: "Yes. We start by reviewing your reports, data models and refresh schedules, and list what works, what is slow and what is duplicated. Then we take over support, fix the urgent issues first and consolidate measures over time, so your teams keep the reports they rely on while things improve.",
      },
      {
        q: "How do you keep cloud data costs under control?",
        a: "We size compute to the workload, pause what does not need to run all day, and model data so queries scan less. Budgets and alerts are set per environment, and we review usage with you regularly. On an existing platform, this kind of optimisation is often the fastest win.",
      },
      {
        q: "When does SOL BI fit better than custom BI?",
        a: "SOL BI fits when business users want to ask their data questions in plain language and get answers quickly, without waiting for a new report. Custom BI fits when you need governed, fixed KPIs, complex models or reports embedded in your own apps. Many organisations use both on the same data.",
      },
    ],
    topic: "data-analytics-bi",
    articles: [
      "data-quality-foundation-for-ai",
      "modern-data-platform-guide",
      "synthetic-data-innovation-and-privacy",
    ],
    formService: "Big data analytics",
    related: ["artificial-intelligence", "internet-of-things", "microsoft-application-development", "manufacturing-software-solutions"],
  },

  /* ---------------------------------------------------------------- */
  /* Internet of Things                                               */
  /* ---------------------------------------------------------------- */
  {
    slug: "internet-of-things",
    kind: "service",
    name: "Internet of Things",
    menuText: "Connected devices, edge",
    group: "ai-data",
    title: "Connected devices that turn into business data",
    lead: "We connect machines, sensors and medical devices to the cloud, then use the data for monitoring, analytics and AI.",
    heroImage: "circuit-board",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=internet-of-things" },
    expertLabel: "Talk to an IoT engineer",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "IoT services",
        items: [
          {
            title: "IoT consulting",
            text: "Use cases, device choice, connectivity and security.",
          },
          {
            title: "IoT application development",
            text: "Device integration, cloud back ends, dashboards and mobile apps.",
          },
          {
            title: "Maintenance and support",
            text: "Monitoring, firmware updates and support.",
          },
        ],
      },
      {
        type: "offers",
        eyebrow: "Solutions",
        title: "What our IoT work looks like",
        items: [
          {
            title: "Connected machines",
            text: "CNC machines managed from the cloud, with AI for material use.",
          },
          {
            title: "Sensor monitoring",
            text: "Concrete temperature and strength tracked on site in real time.",
          },
          {
            title: "Remote patient monitoring",
            text: "Readings from home medical devices, with alerts.",
          },
          {
            title: "Device data analytics",
            text: "Power BI reports on equipment data for predictive maintenance.",
          },
          {
            title: "Edge processing",
            text: "Data filtered and processed near the device.",
          },
          {
            title: "IoT security",
            text: "Device identity, encrypted data and update management.",
          },
        ],
      },
    ],
    caseStudies: ["cnc-iot-ai-platform", "concrete-strength-monitoring", "health-telemonitoring-app"],
    faqs: [
      {
        q: "Which cloud IoT platform do you use?",
        a: "We mostly build on Azure and AWS, and choose based on what you already run, your devices and where your data must be stored. For smaller fleets a lightweight custom back end can cost less. We walk you through the trade-offs on cost, lock-in and scale before you commit to anything.",
      },
      {
        q: "How do you secure devices?",
        a: "Each device gets its own identity and credentials, so one compromised unit cannot expose the fleet. Data is encrypted in transit and at rest, firmware updates are signed and rolled out in stages, and the back end only accepts traffic from registered devices. We also plan how devices are revoked and replaced.",
      },
      {
        q: "Can you integrate devices we already own?",
        a: "Usually, yes. Most machines and sensors share data through standard protocols such as MQTT, Modbus, OPC UA or Bluetooth, or through a vendor API. We start by reading the documentation and testing a few units. Where a device has no usable interface, we look at gateways or retrofit sensors before suggesting replacement.",
      },
    ],
    topic: "iot-edge",
    articles: ["predictive-maintenance-guide", "ai-ml-in-the-cloud", "remote-patient-monitoring"],
    formService: "Internet of Things",
    related: ["big-data-analytics", "artificial-intelligence", "manufacturing-software-solutions", "healthcare-solutions"],
  },

  /* ---------------------------------------------------------------- */
  /* Software product engineering                                     */
  /* ---------------------------------------------------------------- */
  {
    slug: "software-product-engineering",
    kind: "service",
    name: "Software product engineering",
    menuText: "Idea to product, and support",
    group: "build",
    title: "From first prototype to a product customers pay for",
    lead: "We design, build and run software products end to end: one team from discovery and MVP through scale, re-engineering and support.",
    heroImage: "team-pairing",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=software-product-engineering" },
    expertLabel: "Talk to a product lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Product lifecycle",
        items: [
          {
            title: "Product design",
            text: "UX research, prototypes and UI design systems.",
          },
          {
            title: "Prototype and MVP",
            text: "Proofs of concept, including AI PoCs, and an MVP you can sell.",
          },
          {
            title: "Product development",
            text: "Web, mobile and cloud development in sprints, with demos.",
          },
          {
            title: "Re-engineering",
            text: "Modernise ageing products before they block growth.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          {
            title: "Maintenance and support",
            text: "Monitoring, fixes and updates under an SLA.",
          },
          {
            title: "Dedicated product teams",
            text: "A long-term team that knows your product.",
            link: { label: "Talent on demand", href: "/talent-on-demand/" },
          },
        ],
      },
      {
        type: "process",
        eyebrow: "How we work",
        title: "One team through the whole lifecycle",
        steps: [
          { title: "Discover", text: "Users, market and riskiest assumptions." },
          { title: "Prototype", text: "Clickable or working prototype in weeks." },
          { title: "Build MVP", text: "The smallest product customers pay for." },
          { title: "Scale", text: "Performance, security and new features." },
          { title: "Run", text: "Support, monitoring and the next roadmap." },
        ],
      },
    ],
    caseStudies: ["ai-driver-scorecards", "ai-car-recognition", "secure-email-service"],
    faqs: [
      {
        q: "Can you work with our in-house product team?",
        a: "Yes, and it is common. We can own a product area, add engineers to your existing team, or cover skills you lack, such as UX, mobile or AI. We agree tools, ceremonies and code standards up front, and work in your repositories so the knowledge stays with you.",
      },
      {
        q: "Who owns the IP?",
        a: "In a standard engagement, you do. The contract assigns the intellectual property in the code and designs we create for you, and we work in repositories you control. Open-source components keep their own licences, which we list for you. If you need specific terms, we agree them with your legal team before work starts.",
      },
      {
        q: "How do you estimate an MVP?",
        a: "We start from the riskiest assumptions and the smallest feature set customers would pay for. After a short discovery we break that scope into features, estimate them as a team and show a range with the main uncertainties named. You get a clear scope for the first release and a list of what waits for later.",
      },
    ],
    topic: "software-architecture",
    articles: [
      "ai-native-development-the-next-evolution-of-software-engineering",
      "ux-research-for-b2b-products",
      "architecture-decisions-guide",
    ],
    formService: "Software product engineering",
    related: ["web-application-development", "mobile-app-development", "legacy-modernisation", "talent-on-demand"],
  },

  /* ---------------------------------------------------------------- */
  /* Web applications                                                 */
  /* ---------------------------------------------------------------- */
  {
    slug: "web-application-development",
    kind: "service",
    name: "Web applications",
    menuText: "Full-cycle web development",
    group: "build",
    title: "Web applications that are fast, secure and easy to change",
    lead: "Customer portals, SaaS products and internal tools, built on current frameworks and designed to keep evolving after launch.",
    heroImage: "code-screen",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=web-application-development" },
    expertLabel: "Talk to a web lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Web services",
        items: [
          {
            title: "Web consulting",
            text: "Architecture, stack choice and a delivery plan.",
          },
          {
            title: "Custom web applications",
            text: "Business apps and SaaS products, front end to back end.",
          },
          {
            title: "Portals",
            text: "Customer, partner and employee portals with single sign-on.",
          },
          {
            title: "Re-engineering",
            text: "Old web apps moved to current frameworks.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          {
            title: "AI features",
            text: "Search, assistants and document processing inside your app.",
            link: { label: "Generative AI", href: "/generative-ai/" },
          },
          {
            title: "Testing and maintenance",
            text: "Automated tests, monitoring and SLA support.",
          },
        ],
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "What we build with today",
        groups: [
          { label: "Front end", items: ["React", "Next.js", "Angular", "TypeScript"] },
          { label: "Back end", items: ["Node.js", ".NET", "Python", "Laravel", "Java"] },
          { label: "Data", items: ["PostgreSQL", "SQL Server", "MongoDB", "Redis"] },
          { label: "Delivery", items: ["Docker", "GitHub Actions", "Azure DevOps", "Playwright"] },
        ],
      },
    ],
    caseStudies: ["secure-email-service", "car-insurance-platform", "staffing-saas-migration"],
    faqs: [
      {
        q: "Which framework should we use?",
        a: "It depends on your product, your team and how long the app must live. For most new builds we suggest React or Next.js on the front end, with .NET, Node.js or Python behind it. If your team already knows Angular or Laravel, staying with it is often the better call. We document the reasoning.",
      },
      {
        q: "Can you work with our designers?",
        a: "Yes. We work from Figma or your existing design system, join design reviews early to flag what is costly to build, and turn components into reusable code. If your designers are part-time, our UX people can fill gaps in research, prototyping or interaction detail without taking over the visual direction.",
      },
      {
        q: "How do you handle accessibility (WCAG 2.2)?",
        a: "We build to WCAG 2.2 AA unless you set another target: semantic markup, keyboard navigation, colour contrast and screen-reader labels. Automated checks run in the build pipeline, and we test key journeys by hand with assistive technology. For an existing app, we can audit it first and plan the fixes in order of impact.",
      },
      {
        q: "What does maintenance cost?",
        a: "It depends on how often the app changes, the support hours it needs and the response times you want. We size it after a short review of the code, hosting and release history, then agree a monthly plan or hourly support. We review the plan with you as real usage becomes clear.",
      },
    ],
    topic: "web-development",
    articles: ["web-performance-and-conversion", "front-end-frameworks-guide", "ux-research-for-b2b-products"],
    formService: "Web application development",
    related: ["software-product-engineering", "mobile-app-development", "cloud-computing", "quality-assurance"],
  },

  /* ---------------------------------------------------------------- */
  /* Mobile apps                                                      */
  /* ---------------------------------------------------------------- */
  {
    slug: "mobile-app-development",
    kind: "service",
    name: "Mobile apps",
    menuText: "iOS, Android, cross-platform",
    group: "build",
    title: "Mobile apps people keep using",
    lead: "iOS, Android and cross-platform apps for customers and staff, connected to your systems and devices, and supported after launch.",
    heroImage: "phone-apps",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=mobile-app-development" },
    expertLabel: "Talk to a mobile lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Mobile services",
        items: [
          {
            title: "Mobile strategy",
            text: "Native or cross-platform, MVP scope and a launch plan.",
          },
          {
            title: "UX and UI design",
            text: "Prototypes tested with real users before build.",
          },
          {
            title: "Native iOS and Android",
            text: "Swift and Kotlin apps for demanding performance and device access.",
          },
          {
            title: "Cross-platform",
            text: "Flutter or React Native: one codebase, two stores.",
          },
          {
            title: "Enterprise apps",
            text: "Secure, offline-capable apps for field and frontline staff.",
          },
          {
            title: "Testing and support",
            text: "Device testing, store releases, monitoring and updates.",
          },
        ],
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "What we build with today",
        groups: [
          { label: "Native", items: ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose"] },
          { label: "Cross-platform", items: ["Flutter", "React Native", ".NET MAUI"] },
          { label: "Back end", items: ["Firebase", "Node.js", ".NET", "Azure", "AWS"] },
          { label: "Devices", items: ["Bluetooth medical devices", "Vehicle telematics", "Cameras"] },
        ],
      },
    ],
    caseStudies: ["health-telemonitoring-app", "ai-driver-scorecards", "car-insurance-platform"],
    faqs: [
      {
        q: "Native or cross-platform: which is right for us?",
        a: "Cross-platform with Flutter or React Native suits most business apps: one codebase, two stores and lower maintenance cost. Native Swift and Kotlin make sense when you need heavy device access, demanding graphics or new platform features on day one. We look at your features and roadmap before recommending either.",
      },
      {
        q: "Who publishes the app to the stores?",
        a: "We can handle submission, review responses and release management end to end. The apps should sit under your own Apple and Google developer accounts, so you keep ownership of the listings, ratings and user data. We set up the accounts with you and hand over access and signing keys properly.",
      },
      {
        q: "Can the app work offline?",
        a: "Yes, if it is designed for it from the start. We keep the data people need on the device, queue their changes and sync when the connection returns, with clear rules for conflicts. This matters most for field and frontline staff, so we test it under weak and missing connections.",
      },
      {
        q: "What does support after launch include?",
        a: "Crash and performance monitoring, bug fixes, and updates for new iOS and Android versions so the app keeps passing store reviews. We also handle security patches, dependency updates and small improvements. Response times and the monthly scope are agreed with you, based on how critical the app is to your business.",
      },
    ],
    topic: "mobile-app-development",
    articles: ["cross-platform-mobile-apps", "remote-patient-monitoring", "ux-research-for-b2b-products"],
    formService: "Mobile app development",
    related: ["web-application-development", "internet-of-things", "healthcare-solutions", "quality-assurance"],
  },

  /* ---------------------------------------------------------------- */
  /* E-commerce platforms                                             */
  /* ---------------------------------------------------------------- */
  {
    slug: "ecommerce-platform",
    kind: "service",
    name: "E-commerce platforms",
    menuText: "B2B and B2C commerce",
    group: "build",
    title: "Commerce platforms that load fast and sell more",
    lead: "We build, migrate and run B2C and B2B stores on Adobe Commerce, Shopify, Salesforce Commerce Cloud and WooCommerce, integrated with your ERP and PIM.",
    heroImage: "checkout",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=ecommerce-platform" },
    expertLabel: "Talk to a commerce lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "E-commerce services",
        items: [
          {
            title: "Platform selection",
            text: "An honest comparison for your catalogue, markets and budget.",
          },
          {
            title: "Store build",
            text: "Storefronts, checkout, payments and multi-language, built for speed.",
          },
          {
            title: "Re-platforming",
            text: "From Magento 1, osCommerce or Zen Cart to a supported platform.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          {
            title: "Integrations",
            text: "ERP, PIM, CRM, marketing and shipping, connected and monitored.",
          },
          {
            title: "B2B commerce",
            text: "Price lists, quotes and account hierarchies, including OroCommerce.",
          },
          {
            title: "Performance and support",
            text: "Core Web Vitals, conversion fixes and ongoing support.",
          },
        ],
      },
      {
        type: "tech",
        eyebrow: "Platforms",
        title: "Platforms we work on",
        groups: [
          { label: "Core platforms", items: ["Adobe Commerce (Magento 2)", "Shopify", "Salesforce Commerce Cloud", "WooCommerce"] },
          { label: "Also supported", items: ["BigCommerce", "OroCommerce B2B", "PrestaShop", "OpenCart"] },
        ],
      },
    ],
    caseStudies: ["drinkware-3d-customiser", "webshop-optimisation", "artisan-marketplace"],
    faqs: [
      {
        q: "Which platform suits a B2B catalogue?",
        a: "It depends on how complex your pricing and accounts are. Adobe Commerce and OroCommerce handle customer-specific price lists, quotes and account hierarchies well. Shopify and BigCommerce can cover simpler B2B needs. We compare the options against your catalogue, ERP and markets, and tell you honestly which ones fit.",
      },
      {
        q: "How long does a re-platforming take?",
        a: "It depends on catalogue size, the number of integrations and how much custom functionality has to move. A straightforward store moves much faster than a B2B setup with ERP pricing and several markets. After a short audit of your current store we give you a phased plan and an estimate, riskiest parts first.",
      },
      {
        q: "Can you keep our SEO rankings during migration?",
        a: "That is part of the plan, not an afterthought. We map every old URL to its new one with redirects, carry over titles, descriptions and structured data, and check page speed before launch. After go-live we watch crawl errors and rankings closely and fix issues fast. Some short-term movement is normal.",
      },
      {
        q: "Do you offer support after launch?",
        a: "Yes. We monitor the store, apply platform and security updates, fix issues and keep integrations running. Many clients also use us for ongoing improvement, such as Core Web Vitals and conversion work. Support hours and response times are agreed per store, based on your trading hours and peak seasons.",
      },
    ],
    topic: "ecommerce-development",
    articles: ["choosing-an-ecommerce-platform", "web-performance-and-conversion", "genai-in-retail"],
    formService: "E-commerce platform",
    related: ["retail-and-ecommerce-solutions", "web-application-development", "legacy-modernisation", "quality-assurance"],
  },

  /* ---------------------------------------------------------------- */
  /* Enterprise solutions                                             */
  /* ---------------------------------------------------------------- */
  {
    slug: "enterprise-solutions",
    kind: "service",
    name: "Enterprise solutions",
    menuText: "Enterprise apps and integration",
    group: "build",
    title: "Enterprise software that connects your people, systems and data",
    lead: "Custom business applications, integration between the systems you already own, and secure mobile access for staff in the field.",
    heroImage: "glass-towers",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=enterprise-solutions" },
    expertLabel: "Talk to a solution architect",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Enterprise services",
        items: [
          {
            title: "Enterprise application development",
            text: "Line-of-business apps for operations, finance and service teams.",
          },
          {
            title: "System integration and APIs",
            text: "ERP, CRM, legacy and SaaS systems connected through managed APIs.",
          },
          {
            title: "Enterprise mobility",
            text: "Secure apps for field and frontline staff, with offline support.",
          },
          {
            title: "Process automation",
            text: "Workflows and approvals automated, with AI where it removes manual work.",
          },
          {
            title: "Security and compliance",
            text: "Role-based access, audit trails and GDPR-ready data handling.",
          },
          {
            title: "Support and evolution",
            text: "SLA-based support and a roadmap for each system.",
          },
        ],
      },
      {
        type: "process",
        eyebrow: "How we work",
        title: "From process map to running system",
        steps: [
          { title: "Map", text: "Processes, systems and data owners." },
          { title: "Design", text: "Architecture and integration plan." },
          { title: "Build", text: "Sprints with demos to the business." },
          { title: "Run", text: "Support, monitoring and improvements." },
        ],
      },
    ],
    caseStudies: ["car-insurance-platform", "secure-email-service", "gdpr-compliance-platform"],
    faqs: [
      {
        q: "Build custom or buy off the shelf?",
        a: "Buy when a standard product covers most of the process and the rest is not what sets you apart. Build when the process is your advantage, or when a packaged tool would need heavy customisation. Often the answer is both: a standard platform, integrated and extended with custom parts. We map your processes first.",
      },
      {
        q: "Can you integrate with SAP, Dynamics or Salesforce?",
        a: "In most cases, yes. These platforms expose standard APIs and connectors, and we link them to your other systems through managed APIs with monitoring. In discovery we check your versions, modules and licences, then tell you plainly what we have done before and where a platform specialist should join.",
      },
      {
        q: "How do you secure access for mobile staff?",
        a: "Staff sign in with your company identity through single sign-on and multi-factor authentication. Access is role-based, so people only see the data their job needs. Data on the device is encrypted and can be wiped remotely, and actions are logged for audit. We work with your device management tool where you have one.",
      },
    ],
    topic: "software-architecture",
    articles: [
      "api-design-guide",
      "intelligent-agents-enterprise-automation",
      "privacy-first-ai-regulated-industries",
    ],
    formService: "Enterprise solutions",
    related: ["microsoft-application-development", "legacy-modernisation", "digital-transformation", "mobile-app-development"],
  },
];
