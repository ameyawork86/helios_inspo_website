// Single source of truth for slugs, names and menu structure. Data files reference these
// slugs; scripts/check-content.mjs style checks live in src/lib/content.ts (validate()).
import type { IndustryKey, ServiceGroup, AuthorKey } from "./types";

export type NavService = { slug: string; name: string; menuText: string; group: ServiceGroup; isNew?: boolean };

export const serviceNav: NavService[] = [
  { slug: "generative-ai", name: "Generative & agentic AI", menuText: "LLM apps, RAG, AI agents", group: "ai-data", isNew: true },
  { slug: "ai-consulting", name: "AI consulting & integration", menuText: "AI audits, integration, custom AI", group: "ai-data", isNew: true },
  { slug: "artificial-intelligence", name: "Artificial intelligence", menuText: "ML, NLP, computer vision", group: "ai-data" },
  { slug: "big-data-analytics", name: "Big data & analytics", menuText: "Data platforms, Power BI", group: "ai-data" },
  { slug: "internet-of-things", name: "Internet of Things", menuText: "Connected devices, edge", group: "ai-data" },
  { slug: "software-product-engineering", name: "Software product engineering", menuText: "Idea to product, and support", group: "build" },
  { slug: "web-application-development", name: "Web applications", menuText: "Full-cycle web development", group: "build" },
  { slug: "mobile-app-development", name: "Mobile apps", menuText: "iOS, Android, cross-platform", group: "build" },
  { slug: "ecommerce-platform", name: "E-commerce platforms", menuText: "B2B and B2C commerce", group: "build" },
  { slug: "enterprise-solutions", name: "Enterprise solutions", menuText: "Enterprise apps and integration", group: "build" },
  { slug: "legacy-modernisation", name: "Legacy modernisation & cloud migration", menuText: "Off end-of-life stacks", group: "build", isNew: true },
  { slug: "cloud-computing", name: "Cloud computing", menuText: "AWS, Azure, Kubernetes, FinOps", group: "build" },
  { slug: "quality-assurance", name: "Quality assurance", menuText: "Test automation, API, mobile", group: "build" },
  { slug: "it-strategy", name: "IT strategy", menuText: "Roadmaps, audits, cost", group: "consulting" },
  { slug: "digital-transformation", name: "Digital transformation", menuText: "Process, data and AI change", group: "consulting" },
  { slug: "talent-on-demand", name: "Talent on demand", menuText: "Dedicated engineers", group: "consulting" },
  { slug: "microsoft-application-development", name: "Microsoft", menuText: "Azure, .NET, Dynamics, Power Platform", group: "technology" },
  { slug: "python-development", name: "Python", menuText: "Django, FastAPI, data and ML", group: "technology" },
];

export const serviceGroups: { key: ServiceGroup; label: string }[] = [
  { key: "ai-data", label: "AI & data" },
  { key: "build", label: "Build & modernise" },
  { key: "consulting", label: "Consulting & teams" },
  { key: "technology", label: "Technologies" },
];

export const industryNav = [
  { slug: "healthcare-solutions", name: "Healthcare", menuText: "Telemonitoring, patient data, FHIR/HL7", key: "healthcare" as IndustryKey },
  { slug: "manufacturing-software-solutions", name: "Manufacturing", menuText: "Connected machines, Power BI, IoT", key: "manufacturing" as IndustryKey },
  { slug: "retail-and-ecommerce-solutions", name: "Retail & e-commerce", menuText: "Commerce platforms, omnichannel", key: "retail" as IndustryKey },
];

export const moreIndustries = ["Transport & logistics", "FinTech", "Automotive", "Education & e-learning", "Engineering & construction"];

export const industryLabels: Record<IndustryKey, string> = {
  healthcare: "Healthcare",
  manufacturing: "Manufacturing",
  retail: "Retail & e-commerce",
  "transport-logistics": "Transport & logistics",
  fintech: "FinTech",
  automotive: "Automotive",
  education: "Education",
  "engineering-construction": "Engineering & construction",
  insurance: "Insurance",
  "hr-staffing": "HR & staffing",
  "internet-services": "Internet services",
  "professional-services": "Professional services",
};

/** Topic hubs: slug, full name, short chip label. Intros live in topics.ts. */
export const topicList: { slug: string; name: string; short: string }[] = [
  { slug: "generative-ai", name: "Generative AI & LLMs", short: "Generative AI" },
  { slug: "agentic-ai", name: "Agentic AI & AI Agents", short: "Agentic AI" },
  { slug: "ai-machine-learning", name: "AI & Machine Learning", short: "AI & ML" },
  { slug: "ai-governance", name: "AI Governance, Privacy & Security", short: "AI governance" },
  { slug: "chatbots", name: "Chatbots & Conversational AI", short: "Chatbots" },
  { slug: "data-analytics-bi", name: "Data, Analytics & BI", short: "Data & BI" },
  { slug: "cloud-computing", name: "Cloud Computing", short: "Cloud" },
  { slug: "devops-mlops", name: "DevOps & MLOps", short: "DevOps" },
  { slug: "microsoft-dotnet", name: "Microsoft & .NET", short: "Microsoft & .NET" },
  { slug: "software-architecture", name: "Software Architecture", short: "Architecture" },
  { slug: "web-development", name: "Web Development", short: "Web" },
  { slug: "mobile-app-development", name: "Mobile App Development", short: "Mobile" },
  { slug: "ecommerce-development", name: "E-commerce Development", short: "E-commerce" },
  { slug: "cms-drupal-wordpress", name: "CMS, Drupal & WordPress", short: "CMS" },
  { slug: "ux-ui-design", name: "UX/UI Design", short: "UX/UI" },
  { slug: "iot-edge", name: "IoT & Edge", short: "IoT" },
  { slug: "healthcare-mhealth", name: "Healthcare & mHealth Apps", short: "Healthcare" },
  { slug: "outsourcing-dedicated-teams", name: "Outsourcing & Dedicated Teams", short: "Dedicated teams" },
  { slug: "digital-transformation", name: "Digital Transformation & IT Consulting", short: "Transformation" },
  { slug: "green-software", name: "Green & Sustainable Software", short: "Green software" },
  { slug: "ar-vr-emerging-tech", name: "AR/VR & Emerging Tech", short: "Emerging tech" },
];

/** Canonical case-study slugs (the S6 shared library). */
export const caseStudySlugs = [
  "cnc-iot-ai-platform",
  "data-visualisation-using-powerbi",
  "ai-driver-scorecards",
  "secure-email-service",
  "ai-car-recognition",
  "staffing-saas-migration",
  "vending-inventory-cloud",
  "concrete-strength-monitoring",
  "childcare-cloud-erp",
  "gdpr-compliance-platform",
  "drinkware-3d-customiser",
  "webshop-optimisation",
  "artisan-marketplace",
  "car-insurance-platform",
  "health-telemonitoring-app",
  "patient-health-data-vault",
  "doctor-search-platform",
] as const;

/** Canonical article slugs with topic, so services can reference them before bodies exist. */
export const articleIndex: { slug: string; title: string; topic: string }[] = [
  { slug: "ai-reshaping-storytelling-enterprise-it", title: "How AI is reshaping storytelling for enterprise IT", topic: "generative-ai" },
  { slug: "domain-specific-llms-for-enterprises", title: "From generic to precision AI: domain-specific LLMs for enterprises", topic: "generative-ai" },
  { slug: "privacy-first-ai-regulated-industries", title: "Privacy-first AI: the competitive edge for regulated industries", topic: "ai-governance" },
  { slug: "ai-native-development-the-next-evolution-of-software-engineering", title: "AI-native development: the next evolution of software engineering", topic: "generative-ai" },
  { slug: "intelligent-agents-enterprise-automation", title: "How intelligent agents are rewriting the future of enterprise automation", topic: "agentic-ai" },
  { slug: "rag-rat-rar-retrieval-augmentation", title: "RAG, RAT and RAR: a deep dive into retrieval augmentation techniques", topic: "generative-ai" },
  { slug: "data-quality-foundation-for-ai", title: "The data foundation: why data quality is crucial for AI/ML success", topic: "ai-machine-learning" },
  { slug: "synthetic-data-innovation-and-privacy", title: "Synthetic data: the smart way to balance innovation and privacy", topic: "ai-governance" },
  { slug: "modern-data-platform-guide", title: "Choosing a modern data platform: a guide for business leaders", topic: "data-analytics-bi" },
  { slug: "power-bi-reporting-that-teams-use", title: "Power BI reporting that teams actually use", topic: "data-analytics-bi" },
  { slug: "cloud-computing-trends", title: "Cloud computing trends that matter for European businesses", topic: "cloud-computing" },
  { slug: "ai-ml-in-the-cloud", title: "How your business can use AI and ML in the cloud", topic: "cloud-computing" },
  { slug: "kubernetes-security-explained", title: "Kubernetes security: defined, explained and explored", topic: "devops-mlops" },
  { slug: "green-coding-greener-cloud", title: "Green coding: paving the way toward a greener cloud", topic: "green-software" },
  { slug: "modernising-legacy-applications", title: "Modernising legacy applications without a big-bang rewrite", topic: "software-architecture" },
  { slug: "architecture-decisions-guide", title: "Architecture decisions that age well", topic: "software-architecture" },
  { slug: "api-design-guide", title: "API design for systems that need to last", topic: "software-architecture" },
  { slug: "modern-delivery-and-devops", title: "Modern delivery and DevOps: a practical guide", topic: "devops-mlops" },
  { slug: "qa-in-ci-cd", title: "Quality assurance inside the CI/CD pipeline", topic: "devops-mlops" },
  { slug: "choosing-an-outsourcing-partner", title: "How to choose a software outsourcing partner", topic: "outsourcing-dedicated-teams" },
  { slug: "running-a-remote-team", title: "Running a remote engineering team across time zones", topic: "outsourcing-dedicated-teams" },
  { slug: "it-strategy-roadmap", title: "Building an IT strategy roadmap that survives contact with reality", topic: "digital-transformation" },
  { slug: "planning-digital-transformation", title: "Planning a digital transformation in measurable steps", topic: "digital-transformation" },
  { slug: "choosing-an-ecommerce-platform", title: "Choosing an e-commerce platform for B2B and B2C", topic: "ecommerce-development" },
  { slug: "web-performance-and-conversion", title: "Web performance and conversion: what to fix first", topic: "web-development" },
  { slug: "front-end-frameworks-guide", title: "Front-end frameworks in 2026: picking for the long run", topic: "web-development" },
  { slug: "cross-platform-mobile-apps", title: "Native or cross-platform? Choosing a mobile app approach", topic: "mobile-app-development" },
  { slug: "ux-research-for-b2b-products", title: "UX research for B2B products on a small budget", topic: "ux-ui-design" },
  { slug: "remote-patient-monitoring", title: "Remote patient monitoring: building apps care teams trust", topic: "healthcare-mhealth" },
  { slug: "predictive-maintenance-guide", title: "Predictive maintenance with IoT data: where to start", topic: "iot-edge" },
  { slug: "power-platform-governance", title: "Power Platform governance for growing organisations", topic: "microsoft-dotnet" },
  { slug: "genai-in-retail", title: "Generative AI in retail: use cases that pay back", topic: "generative-ai" },
];

export const authors: Record<AuthorKey, { name: string; role: string; bio: string }> = {
  "ai-practice": { name: "Helios Solutions AI practice", role: "Generative AI and ML engineers", bio: "Senior engineers who build LLM applications, RAG and AI agents for European clients, with governance built in." },
  "data-practice": { name: "Helios Solutions data practice", role: "Data engineers and BI specialists", bio: "The team behind our data platforms, Power BI reporting and IoT analytics work." },
  engineering: { name: "Helios Solutions engineering", role: "Software architects and leads", bio: "Architects and tech leads who design, build and run products across web, mobile and cloud." },
  "cloud-practice": { name: "Helios Solutions cloud practice", role: "Cloud and DevOps engineers", bio: "Engineers who migrate, secure and run workloads on AWS and Azure, with EU data residency where needed." },
  delivery: { name: "Helios Solutions delivery team", role: "Delivery managers and team leads", bio: "The people who set up and run dedicated teams for clients across Europe and North America." },
  editorial: { name: "Helios Solutions editorial team", role: "Reviewed by a named engineer", bio: "Our editors work with engineers on every article. Each piece is reviewed by a subject expert before it is published." },
};

export const brands = [
  { key: "marici", name: "Marici", role: "Endorsed sister brand", url: "https://marici.io", domain: "marici.io", text: "Remote-first software development and product studio, based in Seattle. For US and global buyers.", accent: "#FF5433", contactNote: "US and global" },
  { key: "nordic", name: "Nordic Helios", role: "Regional brand", url: "https://nordichelios.com", domain: "nordichelios.com", text: "Dedicated remote teams, AI and tech consulting for companies in Finland, Sweden, Norway and Denmark, from Tampere, Finland.", accent: "#0E6E8C", contactNote: "Nordic team" },
  { key: "benelux", name: "Helios Benelux", role: "Regional brand", url: "https://heliosbenelux.nl", domain: "heliosbenelux.nl", text: "Hybrid IT teams for the Dutch market: a local lead and a dedicated team in India. Dutch and English.", accent: "#F5A623", contactNote: "Dutch team" },
  { key: "swisshelios", name: "SwissHelios", role: "Regional brand", url: "https://swisshelios.com", domain: "swisshelios.com", text: "Swiss-led websites, online booking, CRM and AI integration for SMEs in Vaud and across Switzerland. English and French.", accent: "#E02018", contactNote: "Swiss SMEs" },
  { key: "solbi", name: "SOL BI", role: "Group product", url: "https://solbi.ai", domain: "solbi.ai", text: "Generative-AI business intelligence: ask your business data questions in plain language.", accent: "#1B8BA5", contactNote: "BI product demo" },
  { key: "solwise", name: "SolWise", role: "Group product", url: "https://solwise.ai", domain: "solwise.ai", text: "AI operations playbooks: every repetitive task in an industry mapped to an AI agent, starting with property management.", accent: "#B01838", contactNote: "AI operations playbooks" },
] as const;
