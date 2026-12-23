// Service pages, set A: AI & data and the core build services.
// Copy follows the approved wireframes and the SEO/AEO/GEO audit; editorial markers removed.
import type { ServicePage } from "./types";

export const servicesA: ServicePage[] = [
  /* ---------------------------------------------------------------- */
  /* Generative & agentic AI                                          */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] Number of AI and chatbot projects delivered, and one measured chatbot result (e.g. tickets deflected), to add to the answer and FAQs.
  {
    slug: "generative-ai",
    kind: "service",
    name: "Generative & agentic AI",
    menuText: "LLM apps, RAG, AI agents",
    group: "ai-data",
    isNew: true,
    seo: {
      title: "Generative AI development services",
      description:
        "Helios Solutions builds generative AI for firms in Europe and North America: LLM assistants, chatbots, RAG over your documents and AI agents, built for GDPR.",
    },
    answer: {
      q: "What generative AI services does Helios Solutions offer?",
      a: "Helios Solutions builds generative AI applications for companies in Europe and North America: LLM assistants and chatbots grounded in your content, retrieval over your documents (RAG) and AI agents that act through approved tools and MCP. Projects run on Azure OpenAI, Amazon Bedrock, Google Vertex AI or self-hosted open models, designed for GDPR and the EU AI Act.",
    },
    title: "Generative AI development that works inside your business systems",
    lead: "Helios Solutions builds LLM applications, retrieval over your own documents (RAG) and AI agents that act through tools you approve. Designed for GDPR and the EU AI Act from day one.",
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
            title: "AI chatbots and assistants",
            text: "Chatbots and assistants for staff and customers on your website, Slack, Telegram or Messenger, grounded in your own content.",
            link: { label: "See AI case studies", href: "/casestudy/?service=generative-ai" },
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
            link: { label: "Big data and analytics", href: "/big-data-analytics/" },
          },
        ],
      },
      {
        type: "models",
        eyebrow: "Choosing an approach",
        title: "Rule-based chatbot, AI assistant or AI agent?",
        intro: "Three ways to automate conversations and tasks, from the most predictable to the most capable.",
        items: [
          {
            title: "Rule-based chatbot",
            text: "Scripted decision trees and fixed replies. Every answer is predictable, but each new question needs a new flow built by hand.",
            bestFor: "A small set of repeat questions, such as order status or opening hours",
          },
          {
            title: "AI assistant with RAG",
            text: "An LLM answers in natural language from your own documents and shows its sources. New content is added to the index, not scripted.",
            bestFor: "Open questions across policies, manuals, tickets and product data",
          },
          {
            title: "AI agent",
            text: "An assistant that also acts: it creates tickets, updates records or books appointments through tools and APIs you approve.",
            bestFor: "Multi-step tasks where a person approves high-impact actions",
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
        title: "How does Helios Solutions build a generative AI solution?",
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
        q: "How does Helios Solutions keep our data out of public models?",
        a: "Helios Solutions picks the model setup per use case: commercial APIs on terms that exclude training on your data, EU-hosted endpoints, or open models hosted in your own cloud. Access follows your existing permissions, prompts and answers are logged, and nothing you share is used to train public models.",
      },
      {
        q: "How long does it take to build a generative AI solution?",
        a: "A generative AI project at Helios Solutions runs in four phases: a use-case workshop, a proof of concept on your own data, a production build with security and evaluation tests, then monitored running. The length depends on data readiness and the number of systems involved, and you do not need a full AI strategy first.",
      },
      {
        q: "How does the EU AI Act affect a generative AI use case?",
        a: "The EU AI Act sets duties by what a system does. Most internal assistants and search tools carry light transparency duties, while uses in hiring, credit or safety face stricter rules. We classify your use case early, then build in the logging, human oversight and documentation it needs. Your legal team makes the final call.",
      },
      {
        q: "Can Helios Solutions build on Microsoft Copilot and Azure OpenAI?",
        a: "Yes. Azure OpenAI is one of the platforms Helios Solutions builds on, and it suits organisations already on Microsoft 365 and Azure. Where Copilot covers the need, we say so and help you extend it. Where it falls short, we build a custom app in the same Azure tenant, under the same access rules.",
      },
      {
        q: "How much does an AI chatbot or proof of concept cost?",
        a: "The cost of an AI chatbot or proof of concept depends on the use case, the state of your data and how many systems are involved. After a short use-case workshop we scope the proof of concept and quote it as a fixed price, so you know the cost, timeline and success measures before any build starts.",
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
  /* AI consulting, integration and audits                            */
  /* ---------------------------------------------------------------- */
  {
    slug: "ai-consulting",
    kind: "service",
    name: "AI consulting & integration",
    menuText: "AI audits, integration, custom AI",
    group: "ai-data",
    isNew: true,
    seo: {
      title: "AI consulting, AI integration and AI audits",
      description:
        "Helios Solutions AI consultants audit your AI readiness, integrate AI with your systems, add AI to existing software and build custom AI solutions and agents.",
    },
    answer: {
      q: "What AI consulting services does Helios Solutions offer?",
      a: "Helios Solutions, a software company founded in 2006 in Vadodara, India, offers AI audits and readiness assessments, AI strategy, AI integration with existing systems, AI features for software you already run, and custom AI solutions such as assistants and AI agents. A local lead in Europe or North America runs each project, and teams start in as little as 3 weeks.",
    },
    title: "AI consulting and integration that starts with your business, not the model",
    lead: "Our AI consultants find where AI pays off, connect it to the systems you already run and build custom AI where ready-made tools fall short. Designed for GDPR and the EU AI Act from day one.",
    heroImage: "ai-cubes",
    secondaryCta: { label: "See AI case studies", href: "/casestudy/?service=artificial-intelligence" },
    expertLabel: "Talk to an AI consultant",
    sections: [
      {
        type: "offers",
        eyebrow: "AI services",
        title: "Six ways we help you put AI to work",
        intro: "Pick one, or start with an audit and let it show you where to begin.",
        items: [
          {
            title: "AI audit and readiness assessment",
            text: "A review of your processes, data quality, security, current AI tools and costs. You get a ranked list of use cases, the risks for each and a costed plan.",
          },
          {
            title: "AI strategy and roadmap",
            text: "Which use cases to fund first, build or buy for each, the data and skills you need, and how to measure the result.",
            link: { label: "IT strategy", href: "/it-strategy/" },
          },
          {
            title: "AI integration",
            text: "Connect large language models and AI services to your CRM, ERP, help desk, document stores and internal tools through secure APIs and your existing access rules.",
          },
          {
            title: "AI in your existing software",
            text: "Add AI features to the web, mobile or enterprise application you already run: smart search, summaries, data extraction from documents and an in-app assistant. No rebuild needed.",
          },
          {
            title: "Custom AI solutions",
            text: "Assistants that answer from your own documents (RAG), machine learning models, computer vision and document AI, built for one business problem.",
            link: { label: "Artificial intelligence", href: "/artificial-intelligence/" },
          },
          {
            title: "AI agents and automation",
            text: "Agents that complete multi-step tasks through tools you approve, including Model Context Protocol (MCP), with a person approving high-impact actions.",
            link: { label: "Generative & agentic AI", href: "/generative-ai/" },
          },
        ],
      },
      {
        type: "checklist",
        eyebrow: "What an AI audit covers",
        title: "Know where AI pays off before you spend on it",
        text: "An AI audit from Helios Solutions looks at your business and your systems together. It ends with a written report and a plan you can act on, with or without us.",
        points: [
          "Processes and tasks where AI saves time or cost",
          "Data quality, ownership and access rules",
          "Security, GDPR and EU AI Act risk per use case",
          "AI tools already in use, and what they cost",
          "A ranked list of use cases with effort and expected value",
        ],
        link: { label: "Read: data quality, the foundation for AI", href: "/blog/data-quality-foundation-for-ai/" },
      },
      {
        type: "process",
        eyebrow: "How a project runs",
        title: "How does Helios Solutions run an AI consulting project?",
        steps: [
          { title: "AI audit", text: "Map processes, data and tools. Rank the use cases." },
          { title: "One use case", text: "Pick one with a clear owner and a result you can measure." },
          { title: "Proof of concept", text: "Build on your own data. Measure quality with a test set." },
          { title: "Integration and launch", text: "Connect to your systems with security, logging and access rules." },
          { title: "Run and improve", text: "Watch quality, cost and drift. Add the next use case." },
        ],
      },
      {
        type: "models",
        eyebrow: "Choosing an approach",
        title: "Buy, integrate or build custom AI?",
        intro: "Most companies need a mix. We tell you which fits each use case, including when a ready-made tool is enough.",
        items: [
          {
            title: "Use a ready-made AI tool",
            text: "Tools such as Microsoft Copilot cover common office tasks. We help you set them up, govern them and measure use.",
            bestFor: "Writing, meeting notes and search across Microsoft 365",
          },
          {
            title: "Integrate AI into your systems",
            text: "AI services connected to the software you already run, so answers and actions use your own data and permissions.",
            bestFor: "Customer service, document handling and internal search",
          },
          {
            title: "Build a custom AI solution",
            text: "A model or agent designed for one business problem, trained or grounded on your data and owned by you.",
            bestFor: "Core processes where a generic tool gives generic results",
          },
        ],
      },
    ],
    caseStudies: ["ai-car-recognition", "ai-driver-scorecards", "cnc-iot-ai-platform"],
    showSolBi: true,
    faqs: [
      {
        q: "What does an AI consultant from Helios Solutions do?",
        a: "An AI consultant from Helios Solutions finds the tasks where AI saves time or money, checks whether your data and systems are ready, and plans the work with cost and risk for each use case. The same team can then integrate AI with your systems or build a custom solution, so the advice does not stop at a slide deck.",
      },
      {
        q: "What is an AI audit and what do we get from it?",
        a: "An AI audit reviews your processes, data quality, security, current AI tools and costs. Helios Solutions delivers a written report with a ranked list of use cases, the risks for each under GDPR and the EU AI Act, and a costed plan. You can act on it with us or with your own team.",
      },
      {
        q: "Can Helios Solutions add AI to software we already have?",
        a: "Yes. Helios Solutions adds AI features to existing web, mobile and enterprise applications through APIs, without a rebuild. Typical features are smart search, document summaries, data extraction from forms and an assistant that answers from your own content, with sources shown and your existing access rules applied.",
      },
      {
        q: "How do you integrate AI with our CRM, ERP or help desk?",
        a: "Helios Solutions connects AI services to your systems through their APIs or through Model Context Protocol (MCP). The AI reads and writes only what each user is allowed to see, every action is logged, and a person approves high-impact actions such as refunds or record changes.",
      },
      {
        q: "Do we need a custom AI solution or is a ready-made tool enough?",
        a: "It depends on the task. Ready-made tools such as Microsoft Copilot cover general office work well. Integrated or custom AI makes sense when the task depends on your own data, systems or rules. Helios Solutions tells you which fits each use case during the AI audit, including when buying is the better choice.",
      },
    ],
    topic: "generative-ai",
    articles: ["data-quality-foundation-for-ai", "intelligent-agents-enterprise-automation", "privacy-first-ai-regulated-industries"],
    formService: "AI consulting & integration",
    related: ["generative-ai", "artificial-intelligence", "big-data-analytics", "it-strategy", "digital-transformation"],
  },

  /* ---------------------------------------------------------------- */
  /* Artificial intelligence                                          */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] Number of AI projects delivered, and measured results for the car-recognition and driver-scorecard projects (e.g. recognition accuracy).
  {
    slug: "artificial-intelligence",
    kind: "service",
    name: "Artificial intelligence",
    menuText: "ML, NLP, computer vision",
    group: "ai-data",
    seo: {
      title: "AI development services for businesses",
      description:
        "Helios Solutions builds machine learning, NLP, computer vision and generative AI for firms in Europe and North America, from car recognition to driver scoring.",
    },
    answer: {
      q: "What AI development services does Helios Solutions offer?",
      a: "Helios Solutions builds AI software for companies in Europe and North America: machine learning models, language and document AI (NLP), computer vision, decision support, generative AI and MLOps, mainly in Python with TensorFlow, PyTorch and scikit-learn. Examples include TensorFlow car recognition for a European used-car leader and AI driver scorecards from camera footage for a global telematics client.",
    },
    title: "AI development services that solve a problem you can measure",
    lead: "Helios Solutions builds machine learning, language and vision models, and generative AI, into the systems you already run. We start with the problem, not the model.",
    heroImage: "robot",
    secondaryCta: { label: "See AI case studies", href: "/casestudy/?service=artificial-intelligence" },
    expertLabel: "Talk to an AI engineer",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "AI services",
        intro: "Each service starts from a business decision or a manual task, then picks the model type that fits.",
        items: [
          {
            title: "Generative AI and chatbots",
            text: "LLM apps, AI chatbots, retrieval over your documents (RAG) and AI agents.",
            link: { label: "Generative AI development", href: "/generative-ai/" },
          },
          {
            title: "Machine learning",
            text: "Machine learning lets software learn patterns from data. We build prediction and classification models, such as material optimisation for a CNC machine maker.",
            link: { label: "Read the CNC case study", href: "/casestudy/cnc-iot-ai-platform/" },
          },
          {
            title: "Language and document AI (NLP)",
            text: "Natural language processing reads text. We use it to extract, classify and summarise documents, emails and tickets.",
          },
          {
            title: "Computer vision",
            text: "Software that recognises what is in images and video. We built TensorFlow make-and-model recognition for a European used-car leader.",
            link: { label: "Read the car recognition case study", href: "/casestudy/ai-car-recognition/" },
          },
          {
            title: "Decision management",
            text: "Scores, forecasts and recommendations that feed real decisions, such as driver safety scorecards built from in-cab camera footage.",
            link: { label: "Read the driver scorecard case study", href: "/casestudy/ai-driver-scorecards/" },
          },
          {
            title: "MLOps",
            text: "Pipelines, versioning and monitoring with MLflow, Azure Machine Learning or SageMaker, so models keep working after launch.",
          },
        ],
      },
      {
        type: "process",
        eyebrow: "How a project runs",
        title: "How long does it take to build an AI solution?",
        intro: "Every AI project at Helios Solutions moves through the same phases. Each one ends with a decision to continue, change course or stop.",
        steps: [
          { title: "Workshop", text: "Find the costly decision or manual task, check the data and pick one use case." },
          { title: "Proof of concept", text: "Train or adapt a model on your data and measure it against a test set." },
          { title: "Pilot", text: "Run the model with real users in one team or site, with monitoring." },
          { title: "Rollout", text: "Integrate with your systems, add MLOps and extend to more users." },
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
        a: "Start with a business problem, not a model. In a short workshop, Helios Solutions finds where decisions or manual work cost you most, checks what data you already have, and picks one use case with a measurable result. A small proof of concept then shows whether AI really helps before you invest more.",
      },
      {
        q: "How long does it take to build an AI solution?",
        a: "An AI solution from Helios Solutions moves through four phases: a workshop to choose the use case, a proof of concept on your data, a pilot with real users, and a rollout integrated with your systems. How long each phase takes depends on data quality, integrations and approvals, and is agreed before each phase starts.",
      },
      {
        q: "How much data do we need for an AI project?",
        a: "Less than most teams expect, but it has to be the right data. Some problems need thousands of labelled examples; others work with pre-trained models and a few hundred. Generative AI often needs only your documents. We assess data quality and volume early, and say plainly if the data is not ready yet.",
      },
      {
        q: "How do you handle GDPR and the EU AI Act in AI projects?",
        a: "We design for both from the start: a lawful basis for the data, minimisation, access rules and EU hosting where needed, plus a risk classification under the AI Act. We support your DPIA, build in human oversight and logging, and document the model so your compliance team can review it.",
      },
      {
        q: "What is the difference between AI development and generative AI development?",
        a: "AI development covers the full range: prediction models, language and document AI, computer vision, decision support and MLOps. Generative AI development goes deeper on LLM applications, chatbots, retrieval over your documents and AI agents. Many projects combine both, and at Helios Solutions the same engineers work across them.",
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
  // [CONFIRM] Number of data projects delivered, whether Hadoop and Storm work is still offered, and a measured result for the Power BI elevator case.
  {
    slug: "big-data-analytics",
    kind: "service",
    name: "Big data & analytics",
    menuText: "Data platforms, Power BI",
    group: "ai-data",
    seo: {
      title: "Big data analytics and Power BI services",
      description:
        "Helios Solutions offers big data consulting, integration and Power BI analytics on Azure, Databricks and Snowflake, for firms in Europe and North America.",
    },
    answer: {
      q: "What big data analytics services does Helios Solutions offer?",
      a: "Helios Solutions designs data platforms, pipelines and Power BI reporting for companies in Europe and North America. Services cover data strategy, integration from ERP, CRM and IoT devices, warehouse or lakehouse builds on Azure or AWS, cost optimisation and dashboards. For an elevator IoT company, it built Power BI KPI reports on Azure SQL with daily automated PDF reports.",
    },
    title: "Big data analytics your teams trust, in reports they actually use",
    lead: "Helios Solutions designs data platforms, pipelines and Power BI reporting, so decisions rest on one version of the numbers.",
    heroImage: "dashboard-dark",
    secondaryCta: { label: "See data case studies", href: "/casestudy/?service=big-data-analytics" },
    expertLabel: "Talk to a data engineer",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Big data services",
        items: [
          {
            title: "Data consulting and strategy",
            text: "A data audit and roadmap: which sources matter, who owns them, and a platform plan that fits your budget.",
          },
          {
            title: "Data integration",
            text: "Pipelines from ERP, CRM, IoT sensors and files into one platform, built with Azure Data Factory, dbt or Spark.",
          },
          {
            title: "Platform implementation",
            text: "A warehouse or lakehouse on Azure, AWS, Databricks or Snowflake, with access rules and lineage.",
          },
          {
            title: "Optimisation",
            text: "Faster queries, lower cloud cost and fewer broken reports on the platform you already run.",
          },
          {
            title: "BI and dashboards",
            text: "Power BI reports and KPIs, delivered by email or embedded in your apps, as for an elevator IoT company.",
            link: { label: "Read the Power BI case study", href: "/casestudy/data-visualisation-using-powerbi/" },
          },
          {
            title: "Ask your data with SOL BI",
            text: "SOL BI, our group's generative-AI BI product, answers data questions in plain language.",
            link: { label: "Visit solbi.ai", href: "https://solbi.ai" },
          },
        ],
      },
      {
        type: "process",
        eyebrow: "How an engagement runs",
        title: "What does a big data consulting engagement include?",
        steps: [
          { title: "Assess", text: "Review sources, data quality, owners and the decisions the data must support." },
          { title: "Design", text: "Choose warehouse or lakehouse, the cloud and the data model, with a cost estimate." },
          { title: "Build", text: "Pipelines, models and access rules, tested against agreed numbers." },
          { title: "Visualise", text: "Power BI reports and KPIs for each team, or plain-language questions with SOL BI." },
          { title: "Run", text: "Monitoring, cost reviews and new sources as the business changes." },
        ],
      },
      {
        type: "models",
        eyebrow: "Choosing a processing engine",
        title: "Hadoop or Spark: which should you use?",
        intro: "Both are open-source frameworks for large data sets. The choice depends on the workload and what you already run.",
        items: [
          {
            title: "Apache Hadoop",
            text: "Apache Hadoop stores data across many servers (HDFS) and processes it in disk-based batches (MapReduce). It is reliable and low cost, but slow for repeated queries.",
            bestFor: "Existing on-premise clusters and large archives processed in nightly batches",
          },
          {
            title: "Apache Spark",
            text: "Apache Spark processes data in memory, in batches or as streams, and runs machine learning on the same engine. It is the engine behind Databricks.",
            bestFor: "New pipelines, streaming IoT data and machine learning in a lakehouse",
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
        q: "Data warehouse or lakehouse: which do we need?",
        a: "A data warehouse suits mostly structured data from ERP, CRM and finance systems, used mainly for reporting; it is usually simpler and cheaper. A lakehouse suits large volumes of mixed data, such as IoT readings, logs or files, especially if machine learning is planned. Helios Solutions recommends one after reviewing your sources and use cases.",
      },
      {
        q: "Can Helios Solutions take over our existing Power BI reports?",
        a: "Yes. Helios Solutions starts by reviewing your Power BI reports, data models and refresh schedules, and lists what works, what is slow and what is duplicated. Then we take over support, fix urgent issues first and consolidate measures over time, so your teams keep the reports they rely on while things improve.",
      },
      {
        q: "How do you keep cloud data costs under control?",
        a: "We size compute to the workload, pause what does not need to run all day, and model data so queries scan less. Budgets and alerts are set per environment, and we review usage with you regularly. On an existing data platform, this kind of optimisation is often the fastest win.",
      },
      {
        q: "When does SOL BI fit better than custom BI?",
        a: "SOL BI, the Helios Group's generative-AI BI product, fits when business users want to ask data questions in plain language and get answers quickly, without waiting for a new report. Custom BI fits when you need governed, fixed KPIs, complex models or reports embedded in your own apps. Many organisations use both.",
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
  // [CONFIRM] Which cloud (AWS IoT or Azure IoT) each IoT case study was built on, and a measured outcome for the CNC, concrete and telemonitoring projects.
  {
    slug: "internet-of-things",
    kind: "service",
    name: "Internet of Things",
    menuText: "Connected devices, edge",
    group: "ai-data",
    seo: {
      title: "IoT application development services",
      description:
        "Helios Solutions builds IoT applications on Azure and AWS: connected CNC machines, concrete sensors and home patient monitoring, from consulting to support.",
    },
    answer: {
      q: "What IoT development services does Helios Solutions offer?",
      a: "Helios Solutions builds IoT applications that connect machines, sensors and medical devices to Azure or AWS, then use the data for monitoring, analytics and AI. Work covers consulting, device integration, cloud back ends, dashboards, mobile apps and support. Examples include one cloud platform for 40+ CNC machine types and concrete monitoring that reads 20–30 sensors per site every 5 seconds.",
    },
    title: "IoT application development that turns devices into business data",
    lead: "Helios Solutions connects machines, sensors and medical devices to the cloud, then uses the data for monitoring, analytics and AI.",
    heroImage: "circuit-board",
    secondaryCta: { label: "See IoT case studies", href: "/casestudy/?service=internet-of-things" },
    expertLabel: "Talk to an IoT engineer",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "IoT development services",
        intro: "Three services that take a connected product from business case to a fleet you can support.",
        items: [
          {
            title: "IoT consulting",
            text: "Roadmap, business case, use cases, KPIs and expected return, plus device, connectivity and security choices.",
          },
          {
            title: "IoT application development",
            text: "Device integration, cloud back ends on Azure IoT Hub or AWS IoT Core, dashboards and mobile apps.",
          },
          {
            title: "Maintenance and support",
            text: "Monitoring, corrective and adaptive maintenance, staged firmware updates and new features.",
          },
        ],
      },
      {
        type: "process",
        eyebrow: "IoT consulting",
        title: "How does IoT consulting work?",
        steps: [
          { title: "Roadmap", text: "Where connected devices fit your products or operations, and in what order." },
          { title: "Business case", text: "Costs, savings and new revenue, such as selling software alongside machines." },
          { title: "Use cases", text: "The first use cases, the devices and data each one needs." },
          { title: "KPIs", text: "Measures for uptime, data quality and the business result." },
          { title: "Return on investment", text: "A pilot measured against the KPIs before you scale the fleet." },
        ],
      },
      {
        type: "offers",
        eyebrow: "Solutions",
        title: "What our IoT work looks like",
        intro: "Six solution areas, each tied to a project or a capability we run today.",
        items: [
          {
            title: "Connected machines",
            text: "40+ CNC machine types run from one cloud platform, with AI-driven material optimisation.",
            link: { label: "Read the CNC case study", href: "/casestudy/cnc-iot-ai-platform/" },
          },
          {
            title: "Sensor monitoring",
            text: "Concrete temperature and strength tracked on site, with 20–30 sensors read every 5 seconds.",
            link: { label: "Read the concrete monitoring case study", href: "/casestudy/concrete-strength-monitoring/" },
          },
          {
            title: "Remote patient monitoring",
            text: "Glucometer, blood-pressure and scale readings from patients' homes, with SOS alerts when vital signs change.",
            link: { label: "Read the telemonitoring case study", href: "/casestudy/health-telemonitoring-app/" },
          },
          {
            title: "Device data analytics",
            text: "Power BI reports on elevator IoT data, from the whole fleet down to a single elevator.",
            link: { label: "Read the Power BI case study", href: "/casestudy/data-visualisation-using-powerbi/" },
          },
          {
            title: "Edge processing",
            text: "Data filtered and processed near the device, so only useful readings reach the cloud.",
          },
          {
            title: "IoT security",
            text: "A unique identity per device, encrypted data and signed, staged firmware updates.",
          },
        ],
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "IoT platforms and protocols we work with",
        groups: [
          { label: "Azure IoT", items: ["Azure IoT Hub", "Azure Stream Analytics", "Azure Data Lake", "Power BI"] },
          { label: "AWS IoT", items: ["AWS IoT Core", "AWS IoT Device Management", "AWS IoT Greengrass"] },
          { label: "Protocols", items: ["MQTT", "Modbus", "OPC UA", "Bluetooth"] },
          { label: "Applications", items: [".NET", "Machine learning", "2D/3D visualisation", "iOS and Android"] },
        ],
      },
    ],
    caseStudies: ["cnc-iot-ai-platform", "concrete-strength-monitoring", "health-telemonitoring-app"],
    faqs: [
      {
        q: "What is the Internet of Things (IoT)?",
        a: "The Internet of Things is the network of machines, sensors and devices that send data over the internet to software that monitors, analyses or controls them. Helios Solutions builds IoT applications on Azure and AWS, such as a cloud platform that runs more than 40 types of CNC machine.",
      },
      {
        q: "AWS IoT or Azure IoT: which platform should we choose?",
        a: "Helios Solutions builds on both AWS IoT Core and Azure IoT Hub, and chooses based on the cloud you already run, your devices and where your data must be stored. Azure suits Microsoft and Power BI users; AWS suits teams already on AWS. For small fleets, a lightweight custom back end can cost less.",
      },
      {
        q: "Can you integrate IoT devices we already own?",
        a: "Usually, yes. Most machines and sensors share data through standard protocols such as MQTT, Modbus, OPC UA or Bluetooth, or through a vendor API. We start by reading the documentation and testing a few units. Where a device has no usable interface, we look at gateways or retrofit sensors before suggesting replacement.",
      },
      {
        q: "How is IoT used in healthcare, and is the data secure?",
        a: "In healthcare, IoT connects home medical devices, wearables and hospital equipment to care teams. Helios Solutions built a telemonitoring app that collects glucometer, blood-pressure and scale readings and raises SOS alerts. Each device has its own identity, data is encrypted in transit and at rest, and access follows GDPR-ready role rules.",
      },
      {
        q: "How much does an IoT project cost?",
        a: "The cost of an IoT project depends on the number and type of devices, connectivity, the cloud platform, data volumes and how many dashboards or apps sit on top. Helios Solutions scopes it in phases: consulting and business case, a pilot on a few devices, then rollout, with an estimate before each phase.",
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
  // [CONFIRM] Standard IP and NDA terms in client contracts, and one ISV case study with a measured outcome.
  {
    slug: "software-product-engineering",
    kind: "service",
    name: "Software product engineering",
    menuText: "Idea to product, and support",
    group: "build",
    seo: {
      title: "Software product engineering services",
      description:
        "Software product engineering for ISVs and growing firms: UX design, prototypes, MVPs, development, re-engineering and support from one Helios Solutions team.",
    },
    answer: {
      q: "What does Helios Solutions do as a software product engineering partner?",
      a: "Helios Solutions designs, builds and runs software products for software companies and growing firms in Europe and North America. One team covers UX design, prototypes and MVPs, web, mobile and cloud development, re-engineering and SLA-based support. Work includes an 11-year partnership on a secure web email service used by more than 6 million people.",
    },
    title: "Software product engineering from first prototype to paying customers",
    lead: "Helios Solutions designs, builds and runs software products end to end: one team from discovery and MVP through scale, re-engineering and support.",
    heroImage: "team-pairing",
    secondaryCta: { label: "See product case studies", href: "/casestudy/?service=software-product-engineering" },
    expertLabel: "Talk to a product lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Product lifecycle services",
        items: [
          {
            title: "Product design",
            text: "UX research, wireframes, clickable prototypes, usability tests and UI design systems.",
          },
          {
            title: "Prototype and MVP",
            text: "Specs, proofs of concept, including AI PoCs, and a minimum viable product you can sell.",
          },
          {
            title: "Product development",
            text: "Web, mobile and cloud development in sprints, with a demo and release notes for each one.",
          },
          {
            title: "Re-engineering",
            text: "Reverse-engineer and modernise ageing products, migrate their data and move them to current platforms.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          {
            title: "Maintenance and support",
            text: "Corrective, adaptive, perfective and preventive maintenance under an SLA.",
          },
          {
            title: "Dedicated product teams",
            text: "A long-term team that knows your product, like the one behind a 6M-user email service.",
            link: { label: "Talent on demand", href: "/talent-on-demand/" },
          },
        ],
      },
      {
        type: "process",
        eyebrow: "How we work",
        title: "What does a software product engineering partner do?",
        steps: [
          { title: "Discover", text: "Users, market and riskiest assumptions." },
          { title: "Prototype", text: "Clickable or working prototype in weeks." },
          { title: "Build MVP", text: "The smallest product customers pay for." },
          { title: "Scale", text: "Performance, security and new features." },
          { title: "Run", text: "Support, monitoring and the next roadmap." },
        ],
      },
      {
        type: "models",
        eyebrow: "Working together",
        title: "How does Helios Solutions work with software companies?",
        intro: "Engineering runs from the Vadodara delivery centre in India, with client-facing teams in Switzerland, Sweden and the Netherlands, and Marici for US buyers.",
        items: [
          {
            title: "Own a product area",
            text: "We take a module, app or product line end to end, from backlog to release, and report against agreed goals.",
            bestFor: "Companies that want a second product stream without hiring",
          },
          {
            title: "Extend your team",
            text: "Engineers join your squads, in your repositories and ceremonies, to add capacity or skills such as UX, mobile or AI.",
            bestFor: "In-house teams with a clear roadmap and a skills gap",
          },
          {
            title: "Dedicated product team",
            text: "A stable, long-term team that learns your product and runs it, as on a secure email service we have run with the client for 11 years.",
            bestFor: "Products that need continuity over many releases",
          },
        ],
      },
    ],
    caseStudies: ["ai-driver-scorecards", "ai-car-recognition", "secure-email-service"],
    faqs: [
      {
        q: "Can Helios Solutions work with our in-house product team?",
        a: "Yes, and it is common. Helios Solutions can own a product area, add engineers to your existing team, or cover skills you lack, such as UX, mobile or AI. We agree tools, ceremonies and code standards up front, and work in your repositories so the knowledge stays with you.",
      },
      {
        q: "Who owns the IP in a software product we build together?",
        a: "In a standard engagement with Helios Solutions, you own the IP. The contract assigns the intellectual property in the code and designs created for you, and the work happens in repositories you control. Open-source components keep their own licences, which we list. Specific terms are agreed with your legal team before work starts.",
      },
      {
        q: "How long does it take to build a software product or MVP?",
        a: "The time to build an MVP depends on the riskiest assumptions and the smallest feature set customers would pay for. After a short discovery we break that scope into features, estimate them as a team and show a range with the main uncertainties named, so you see the first release date and what waits for later.",
      },
      {
        q: "What is the difference between a proof of concept, a prototype and an MVP?",
        a: "A proof of concept tests whether an idea works technically, often on real data. A prototype tests whether users understand the product, with clickable or working screens. An MVP is the smallest version customers will pay for, released to real users. Product teams often build all three in that order, each answering one question.",
      },
      {
        q: "Can you take over a software product another vendor built?",
        a: "Yes. A product takeover starts with a code and architecture review, access to repositories, environments and documentation, and a period of shadowing the outgoing team where possible. We then fix urgent risks first, add tests around fragile areas and agree an SLA, so releases continue while the product moves to the new team.",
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
  // [CONFIRM] Number of web applications delivered and size of the web/front-end team, to add to the answer and the why-choose band.
  {
    slug: "web-application-development",
    kind: "service",
    name: "Web applications",
    menuText: "Full-cycle web development",
    group: "build",
    seo: {
      title: "Custom web application development",
      description:
        "Helios Solutions builds custom web applications, portals and SaaS products in React, Angular, .NET, Node.js and Python, with automated testing and SLA support.",
    },
    answer: {
      q: "What web application development services does Helios Solutions offer?",
      a: "Helios Solutions builds custom web applications, customer and partner portals, SaaS products and internal tools, front end to back end. Teams work in React, Next.js, Angular and TypeScript with .NET, Node.js, Python, Laravel or Java. Projects include a secure web email service for more than 6 million users and a multi-tenant .NET and Angular SaaS for a Dutch staffing consultancy.",
    },
    title: "Custom web application development that stays easy to change",
    lead: "Helios Solutions builds customer portals, SaaS products and internal tools on current frameworks, designed to keep evolving after launch.",
    heroImage: "code-screen",
    secondaryCta: { label: "See web case studies", href: "/casestudy/?service=web-application-development" },
    expertLabel: "Talk to a web lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Web application development services",
        items: [
          {
            title: "Web consulting",
            text: "Architecture, stack choice and a phased delivery plan, with the reasoning written down.",
          },
          {
            title: "Custom web applications",
            text: "Single-page apps, business apps and multi-tenant SaaS products, front end to back end.",
          },
          {
            title: "Portals",
            text: "B2B, B2C, partner and employee portals with single sign-on.",
          },
          {
            title: "Re-engineering",
            text: "Old web apps moved to current frameworks, such as AngularJS to Angular, or jQuery front ends to React.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          {
            title: "AI features",
            text: "Search, assistants and document processing inside your app.",
            link: { label: "Generative AI development", href: "/generative-ai/" },
          },
          {
            title: "Testing and maintenance",
            text: "Automated tests with Playwright, WCAG checks, monitoring and SLA support.",
            link: { label: "Quality assurance", href: "/quality-assurance/" },
          },
        ],
      },
      {
        type: "process",
        eyebrow: "How a build runs",
        title: "How long does it take to build a web application?",
        intro: "The time depends on scope and integrations. Every Helios Solutions web project moves through the same five phases.",
        steps: [
          { title: "Discovery", text: "Users, journeys, integrations and a first release scope." },
          { title: "Design", text: "Wireframes, a design system in Figma and the architecture." },
          { title: "Build", text: "Sprints with a working demo at the end of each one." },
          { title: "Test", text: "Automated tests, accessibility checks and a security review." },
          { title: "Launch and run", text: "Release, monitoring and an agreed support plan." },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Why Helios Solutions",
        title: "Why choose Helios Solutions for web application development?",
        text: "Helios Solutions was founded in 2006 in Vadodara, India, and has 200+ people across the group, with client-facing teams in Switzerland, Sweden and the Netherlands.",
        points: [
          "11 years running a secure web email service for 6M+ users",
          "Multi-tenant .NET and Angular SaaS for a Dutch staffing consultancy",
          "Search and booking over 370,000+ institutions for a German directory",
          "Front end, back end and testing in one team",
        ],
        link: { label: "Read the secure email case study", href: "/casestudy/secure-email-service/" },
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "Which technologies we use for web apps",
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
        q: "Which framework should we use for a web application?",
        a: "For most new web applications, Helios Solutions suggests React or Next.js on the front end, with .NET, Node.js or Python behind it. If your team already knows Angular or Laravel, staying with it is often the better call. The choice depends on your product, your team and how long the app must live, and we document it.",
      },
      {
        q: "Can you work with our designers?",
        a: "Yes. We work from Figma or your existing design system, join design reviews early to flag what is costly to build, and turn components into reusable code. If your designers are part-time, our UX people can fill gaps in research, prototyping or interaction detail without taking over the visual direction.",
      },
      {
        q: "How do you handle accessibility (WCAG 2.2)?",
        a: "Helios Solutions builds web applications to WCAG 2.2 AA unless you set another target: semantic markup, keyboard navigation, colour contrast and screen-reader labels. Automated checks run in the build pipeline, and key journeys are tested by hand with assistive technology. For an existing app, we audit first and plan fixes by impact.",
      },
      {
        q: "How much does custom web application development cost?",
        a: "The cost of a custom web application depends on the number of user roles and screens, integrations with other systems, security needs and how often it will change after launch. We estimate after discovery and quote by phase. Maintenance is sized from the code, hosting and release history, as a monthly plan or hourly support.",
      },
      {
        q: "How long does it take to build a web application?",
        a: "A web application moves through five phases: discovery, design, build in sprints, testing, then launch and support. A simple portal reaches its first release sooner than a multi-tenant SaaS product with several integrations. Helios Solutions gives you a release plan and estimate after discovery, with the riskiest features scheduled first.",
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
  // [CONFIRM] Number of mobile apps delivered, mobile team size, and store ratings or downloads for a published app.
  {
    slug: "mobile-app-development",
    kind: "service",
    name: "Mobile apps",
    menuText: "iOS, Android, cross-platform",
    group: "build",
    seo: {
      title: "Mobile app development services",
      description:
        "Mobile app development by Helios Solutions: strategy, UX design, native iOS and Android, Flutter and React Native, with fleet and healthcare case studies.",
    },
    answer: {
      q: "What mobile app development services does Helios Solutions offer?",
      a: "Helios Solutions builds iOS, Android and cross-platform apps for customers and staff, from strategy and UX design to store release and support. Native apps use Swift and Kotlin; cross-platform apps use Flutter, React Native or .NET MAUI. Examples include a telemonitoring app that reads Bluetooth medical devices and an AI driver scorecard app for a global telematics client.",
    },
    title: "Mobile app development for apps people keep using",
    lead: "Helios Solutions builds iOS, Android and cross-platform apps for customers and staff, connected to your systems and devices, and supported after launch.",
    heroImage: "phone-apps",
    secondaryCta: { label: "See mobile case studies", href: "/casestudy/?service=mobile-app-development" },
    expertLabel: "Talk to a mobile lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Mobile app development services",
        items: [
          {
            title: "Mobile app strategy",
            text: "Product definition, feature planning, the native or cross-platform choice, MVP scope and a store launch plan.",
          },
          {
            title: "UX and UI design",
            text: "Wireframes and clickable prototypes tested with real users before build.",
          },
          {
            title: "Native iOS and Android",
            text: "Native apps are built for one platform: Swift and SwiftUI for iOS, Kotlin and Jetpack Compose for Android.",
          },
          {
            title: "Cross-platform",
            text: "Flutter, React Native or .NET MAUI: one codebase, two stores. We also move apps off Xamarin, PhoneGap and Sencha Touch.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          {
            title: "Enterprise apps",
            text: "Offline-capable apps for field and frontline staff, with single sign-on, role-based access and remote wipe.",
            link: { label: "Enterprise solutions", href: "/enterprise-solutions/" },
          },
          {
            title: "Testing and support",
            text: "Testing on real devices and OS versions, store releases, crash monitoring and updates.",
            link: { label: "Quality assurance", href: "/quality-assurance/" },
          },
        ],
      },
      {
        type: "models",
        eyebrow: "Choosing an approach",
        title: "Native or cross-platform: which should you choose?",
        intro: "Both reach iOS and Android. The difference is in code reuse, device access and long-term cost.",
        items: [
          {
            title: "Native (Swift, Kotlin)",
            text: "Two codebases, one per platform, with full access to device features and new OS releases from day one. Higher build and maintenance cost.",
            bestFor: "Heavy device access, demanding graphics or platform features on launch day",
          },
          {
            title: "Cross-platform (Flutter, React Native)",
            text: "One shared codebase for both stores, close to native performance for most business apps, and lower maintenance cost.",
            bestFor: "Most customer and staff apps, MVPs and apps with a tight budget",
          },
        ],
      },
      {
        type: "process",
        eyebrow: "How a build runs",
        title: "How long does mobile app development take?",
        intro: "The time depends on features, devices and integrations. Every Helios Solutions mobile project moves through these phases.",
        steps: [
          { title: "Strategy", text: "Users, features, platforms and the MVP scope." },
          { title: "Design", text: "Wireframes and prototypes tested with real users." },
          { title: "Build", text: "Sprints with a test build on your phone after each one." },
          { title: "Test and release", text: "Device testing, store submission and review responses." },
          { title: "Support", text: "Monitoring, OS updates and new features." },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Why Helios Solutions",
        title: "Why choose Helios Solutions for mobile app development?",
        text: "Helios Solutions has built mobile apps that connect to medical devices, vehicle cameras and enterprise systems for clients in Europe and North America.",
        points: [
          "Telemonitoring app reading glucometers, BP monitors and scales",
          "Driver app combining AI camera footage, blind-spot alerts and ELD/HOS records",
          "Mobile capture apps for TensorFlow car recognition",
          "Mobile app for a car-insurance platform with 150 dealers",
        ],
        link: { label: "Read the telemonitoring case study", href: "/casestudy/health-telemonitoring-app/" },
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
        q: "Native or cross-platform: which is right for our app?",
        a: "Cross-platform with Flutter or React Native suits most business apps: one codebase, two stores and lower maintenance cost. Native Swift and Kotlin make sense when you need heavy device access, demanding graphics or new platform features on day one. Helios Solutions reviews your features and roadmap before recommending either.",
      },
      {
        q: "How much does it cost to build a mobile app?",
        a: "The cost of a mobile app depends on the number of screens and user roles, native or cross-platform build, device features such as Bluetooth or camera, back-end integrations and offline needs. Helios Solutions estimates after a short strategy phase and quotes by phase, so the MVP cost is clear before the build starts.",
      },
      {
        q: "Who publishes the app to the App Store and Google Play?",
        a: "We can handle submission, review responses and release management end to end. The apps should sit under your own Apple and Google developer accounts, so you keep ownership of the listings, ratings and user data. We set up the accounts with you and hand over access and signing keys properly.",
      },
      {
        q: "Can a mobile app work offline?",
        a: "Yes, if it is designed for it from the start. We keep the data people need on the device, queue their changes and sync when the connection returns, with clear rules for conflicts. This matters most for field and frontline staff, so we test offline apps under weak and missing connections.",
      },
      {
        q: "What does mobile app support after launch include?",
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
  // [CONFIRM] Number of online stores built and the markets served; number of Adobe-certified Magento developers (name the certification before claiming it).
  // [CONFIRM] Whether to publish the Netherlands Magento 1 to Magento 2 upgrade case study, with a measured result (page speed or conversion).
  {
    slug: "ecommerce-platform",
    kind: "service",
    name: "E-commerce platforms",
    menuText: "B2B and B2C commerce",
    group: "build",
    seo: {
      title: "E-commerce platform development services",
      description:
        "Helios Solutions builds and migrates B2B and B2C stores on Adobe Commerce, Shopify, Salesforce Commerce Cloud and WooCommerce, integrated with your ERP and PIM.",
    },
    answer: {
      q: "Which e-commerce platforms does Helios Solutions build on?",
      a: "Helios Solutions builds, migrates and supports B2C and B2B online stores on Adobe Commerce (Magento 2), Shopify, Salesforce Commerce Cloud and WooCommerce, plus BigCommerce, OroCommerce, PrestaShop, OpenCart and nopCommerce. Work covers platform selection, storefronts, ERP, PIM and CRM integrations and performance. Projects include an HTML5 3D product customiser for a US drinkware brand and a Swiss artisan marketplace.",
    },
    title: "E-commerce platform development for stores that sell more",
    lead: "Helios Solutions builds, migrates and runs B2C and B2B stores on Adobe Commerce, Shopify, Salesforce Commerce Cloud and WooCommerce, integrated with your ERP and PIM.",
    heroImage: "checkout",
    secondaryCta: { label: "See e-commerce case studies", href: "/casestudy/?service=ecommerce-platform" },
    expertLabel: "Talk to a commerce lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "E-commerce development services",
        items: [
          {
            title: "Platform selection",
            text: "A side-by-side comparison for your catalogue, B2B or B2C model, markets, hosting and licence budget.",
          },
          {
            title: "Store build",
            text: "Storefronts, checkout, payment gateways and multi-language, built to a page-speed target.",
            link: { label: "Read the 3D customiser case study", href: "/casestudy/drinkware-3d-customiser/" },
          },
          {
            title: "Re-platforming",
            text: "From Magento 1, osCommerce, Zen Cart or VirtueMart to a supported platform, with every old URL redirected.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          {
            title: "Integrations",
            text: "ERP, PIM, CRM, marketplaces, payments and shipping, connected through APIs and monitored.",
          },
          {
            title: "B2B commerce",
            text: "Customer price lists, quotes and account hierarchies on Adobe Commerce or OroCommerce.",
          },
          {
            title: "Performance and support",
            text: "Core Web Vitals, conversion fixes and ongoing support, including white-label work for an agency partner.",
            link: { label: "Read the webshop optimisation case study", href: "/casestudy/webshop-optimisation/" },
          },
        ],
      },
      {
        type: "models",
        eyebrow: "Choosing a platform",
        title: "Which e-commerce platform is best for a B2B business?",
        intro: "Three platforms we recommend most for B2B catalogues, and when each one fits.",
        items: [
          {
            title: "OroCommerce",
            text: "Built for B2B from the start: buyer accounts, quotes, customer price lists and approval workflows without heavy customisation.",
            bestFor: "Manufacturers and wholesalers whose sales run on quotes and contract prices",
          },
          {
            title: "Adobe Commerce (Magento 2)",
            text: "B2B features on a platform that also runs large B2C stores, with a wide extension market and full control of the code.",
            bestFor: "Companies selling B2B and B2C from one catalogue",
          },
          {
            title: "Salesforce Commerce Cloud",
            text: "SaaS commerce on the Salesforce platform, sharing customer data with Sales Cloud and Service Cloud.",
            bestFor: "Enterprises already running sales and service on Salesforce",
          },
        ],
      },
      {
        type: "process",
        eyebrow: "Re-platforming",
        title: "What does an e-commerce platform migration involve?",
        steps: [
          { title: "Audit", text: "Catalogue, custom features, integrations, traffic and rankings today." },
          { title: "Map", text: "Every product, customer, order and URL mapped to the new platform." },
          { title: "Build and integrate", text: "Theme, checkout and ERP, PIM and payment links on the new platform." },
          { title: "Test", text: "Data checks, redirects, page speed and a full test order per market." },
          { title: "Go live and monitor", text: "Cut-over, then crawl errors, rankings and conversion watched daily." },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Why Helios Solutions",
        title: "Why choose Helios Solutions for e-commerce development?",
        text: "Helios Solutions builds and runs online stores for clients in the US, Switzerland and across Europe, from its Vadodara delivery centre founded in 2006.",
        points: [
          "HTML5 3D customiser with 360° rotation for a US drinkware brand",
          "Multi-vendor marketplace for Swiss artisans",
          "Long-term white-label webshop optimisation for an agency partner",
          "Core platforms: Adobe Commerce, Shopify, Salesforce Commerce Cloud, WooCommerce",
        ],
        link: { label: "Read the artisan marketplace case study", href: "/casestudy/artisan-marketplace/" },
      },
      {
        type: "tech",
        eyebrow: "Platforms",
        title: "Platforms we work on",
        groups: [
          { label: "Core platforms", items: ["Adobe Commerce (Magento 2)", "Shopify", "Salesforce Commerce Cloud", "WooCommerce"] },
          { label: "Also supported", items: ["BigCommerce", "OroCommerce B2B", "PrestaShop", "OpenCart", "nopCommerce"] },
        ],
      },
    ],
    caseStudies: ["drinkware-3d-customiser", "webshop-optimisation", "artisan-marketplace"],
    faqs: [
      {
        q: "Which e-commerce platform suits a B2B catalogue?",
        a: "The right B2B platform depends on how complex your pricing and accounts are. Adobe Commerce and OroCommerce handle customer price lists, quotes and account hierarchies well; Salesforce Commerce Cloud suits companies on Salesforce. Shopify and BigCommerce cover simpler B2B needs. Helios Solutions compares them against your catalogue, ERP and markets.",
      },
      {
        q: "How long does a Magento 1 to Magento 2 migration take?",
        a: "A Magento 1 to Magento 2 migration takes longer with a larger catalogue, more integrations and more custom features to move. A straightforward store moves much faster than a B2B setup with ERP pricing and several markets. After a short audit, Helios Solutions gives you a phased plan and estimate, riskiest parts first.",
      },
      {
        q: "Can you keep our SEO rankings during an e-commerce migration?",
        a: "That is part of the plan, not an afterthought. We map every old URL to its new one with redirects, carry over titles, descriptions and structured data, and check page speed before launch. After go-live we watch crawl errors and rankings closely and fix issues fast. Some short-term movement is normal.",
      },
      {
        q: "How much does it cost to build an online store?",
        a: "The cost of an online store depends on the platform and its licence, catalogue size, the number of markets and languages, custom features such as product configurators, and integrations with ERP, PIM and payment systems. Helios Solutions estimates after a short platform and scope review, and quotes the build by phase.",
      },
      {
        q: "Do you offer e-commerce support after launch?",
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
  // [CONFIRM] Number of enterprise and integration projects delivered; ERP/CRM products integrated (e.g. SAP, Dynamics, Salesforce); EMM tools used (e.g. Microsoft Intune).
  {
    slug: "enterprise-solutions",
    kind: "service",
    name: "Enterprise solutions",
    menuText: "Enterprise apps and integration",
    group: "build",
    seo: {
      title: "Enterprise IT solutions and integration",
      description:
        "Helios Solutions builds enterprise applications, ERP and CRM integrations and secure mobile apps for field staff, for firms in Europe and the US.",
    },
    answer: {
      q: "What enterprise IT solutions does Helios Solutions build?",
      a: "Helios Solutions builds custom enterprise applications, integrates ERP, CRM, legacy and SaaS systems through managed APIs, and delivers secure mobile apps for field staff. Projects include a car-insurance platform for 150 dealers and 200 call-centre agents with vehicle-registry API integration, and a multi-tenant GDPR compliance platform with breach tracking and a full audit trail.",
    },
    title: "Enterprise IT solutions that connect your people, systems and data",
    lead: "Helios Solutions builds custom business applications, integrates the systems you already own, and gives staff in the field secure mobile access.",
    heroImage: "glass-towers",
    secondaryCta: { label: "See enterprise case studies", href: "/casestudy/?service=enterprise-solutions" },
    expertLabel: "Talk to a solution architect",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Enterprise IT services",
        items: [
          {
            title: "Enterprise application development",
            text: "ERP, CRM, SharePoint and supply-chain apps for operations, finance and service teams.",
          },
          {
            title: "System integration and APIs",
            text: "ERP, CRM, SCM, BI and SaaS systems connected through managed APIs, SOA or middleware, so data moves automatically.",
          },
          {
            title: "Enterprise mobility",
            text: "Secure apps for field and frontline staff, with offline support, single sign-on and remote wipe.",
            link: { label: "Mobile app development", href: "/mobile-app-development/" },
          },
          {
            title: "Process automation",
            text: "Workflows and approvals automated, with AI where it removes manual work.",
          },
          {
            title: "Security and compliance",
            text: "Role-based access, audit trails and GDPR-ready data handling, as in our GDPR compliance platform.",
            link: { label: "Read the GDPR platform case study", href: "/casestudy/gdpr-compliance-platform/" },
          },
          {
            title: "Legacy modernisation",
            text: "Ageing line-of-business systems moved to supported stacks, with SLA-based support afterwards.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
        ],
      },
      {
        type: "process",
        eyebrow: "How we work",
        title: "How does Helios Solutions integrate ERP, CRM and legacy systems?",
        steps: [
          { title: "Map", text: "Processes, systems and data owners." },
          { title: "Choose the pattern", text: "APIs, SOA or middleware, per system and data flow." },
          { title: "Build", text: "Sprints with demos to the business." },
          { title: "Test", text: "Data mapping, end-to-end flows and regression after API changes." },
          { title: "Run", text: "Monitoring, support and improvements." },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Why Helios Solutions",
        title: "Why choose Helios Solutions for enterprise software?",
        text: "Helios Solutions was founded in 2006 in Vadodara, India, and has 200+ people across the group, with client-facing teams in Switzerland, Sweden and the Netherlands.",
        points: [
          "Car-insurance SaaS for 150 dealers and 200 call-centre agents",
          "11 years running a secure email service for 6M+ users",
          "Multi-tenant GDPR platform with breach tracking and an audit trail",
          "Cloud ERP for a US child-care provider",
        ],
        link: { label: "Read the car-insurance case study", href: "/casestudy/car-insurance-platform/" },
      },
    ],
    caseStudies: ["car-insurance-platform", "secure-email-service", "gdpr-compliance-platform"],
    faqs: [
      {
        q: "Should we build custom enterprise software or buy off the shelf?",
        a: "Buy when a standard product covers most of the process and the rest is not what sets you apart. Build when the process is your advantage, or when a packaged tool would need heavy customisation. Often the answer is both. Helios Solutions maps your processes first, then recommends where to buy, build or integrate.",
      },
      {
        q: "Can Helios Solutions integrate with SAP, Dynamics or Salesforce?",
        a: "In most cases, yes. SAP, Microsoft Dynamics and Salesforce expose standard APIs and connectors, and Helios Solutions links them to your other systems through managed APIs with monitoring. In discovery we check your versions, modules and licences, then say plainly what we have done before and where a platform specialist should join.",
      },
      {
        q: "How long does an ERP and CRM integration take?",
        a: "The length of an ERP and CRM integration depends on the number of systems, the data flows between them and the quality of their APIs. Every project runs the same phases: map processes and data owners, choose the integration pattern, build in sprints, test end-to-end flows, then run with monitoring. We estimate after mapping.",
      },
      {
        q: "What is enterprise mobility management (EMM)?",
        a: "Enterprise mobility management is the set of tools and policies that let staff use phones and tablets for work securely: device enrolment, app distribution, encryption, remote wipe and access rules. Helios Solutions builds enterprise apps that work with your EMM or device management tool, so company data stays protected on every device.",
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
