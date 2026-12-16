// Service and industry pages, batch B: build and modernise, consulting and teams,
// technologies, and the three industry pages. Copy follows the approved wireframes and the
// SEO/AEO/GEO audit (heliossolutions-co-SEO-AEO-GEO-content-audit.md, Sections 4, 5 and 6).
import type { ServicePage } from "./types";

export const servicesB: ServicePage[] = [
  /* ---------------------------------------------------------------- */
  /* Legacy modernisation & cloud migration                           */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] One migration case with a downtime or cost result (audit 6.14, 6.122).
  // [CONFIRM] Number of AngularJS and Xamarin apps migrated, and the tools used (audit 6.63, 6.95).
  {
    slug: "legacy-modernisation",
    kind: "service",
    name: "Legacy modernisation & cloud migration",
    menuText: "Off end-of-life stacks",
    group: "build",
    isNew: true,
    seo: {
      title: "Legacy modernisation and cloud migration",
      description:
        "Helios Solutions moves legacy apps off AngularJS, Xamarin, .NET Framework and Magento 1 onto supported stacks on AWS or Azure, in planned waves. See examples.",
    },
    answer: {
      q: "What legacy systems does Helios Solutions modernise?",
      a: "Helios Solutions moves ageing applications off end-of-life stacks such as AngularJS, Silverlight, .NET Framework, Xamarin and Magento 1, onto Angular, React, current .NET, .NET MAUI and supported commerce platforms on AWS or Azure. Migrations run in planned waves with old and new side by side. A Dutch staffing consultancy's on-premise software became a multi-tenant .NET and Angular SaaS.",
    },
    title: "Legacy modernisation and cloud migration in planned waves",
    lead: "Helios Solutions takes ageing applications off end-of-life stacks and onto supported frameworks and cloud platforms. We move them in planned waves, so the business keeps running.",
    heroImage: "code-dark",
    secondaryCta: { label: "Get a modernisation assessment", href: "/connect-with-us/?intent=rfp" },
    expertLabel: "Talk to a modernisation lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "What we modernise",
        items: [
          { title: "Assessment and roadmap", text: "Code, data and risk review, ending in a wave plan with costs and quick wins." },
          { title: "Re-platform and re-architect", text: "Monoliths split where it pays off; APIs in front of the code that stays." },
          { title: "Front-end migration", text: "AngularJS, Silverlight, Flash and Ext JS rebuilt in Angular or React, module by module." },
          {
            title: "Commerce re-platforming",
            text: "Magento 1, osCommerce and Zen Cart stores moved to supported platforms.",
            link: { label: "E-commerce platforms", href: "/ecommerce-platform/" },
          },
          {
            title: "Microsoft stack upgrades",
            text: ".NET Framework and WPF apps moved to current .NET; Xamarin apps to .NET MAUI.",
            link: { label: "Microsoft", href: "/microsoft-application-development/" },
          },
          {
            title: "Cloud migration",
            text: "Workloads moved to AWS or Azure, with EU data residency where needed.",
            link: { label: "Cloud computing", href: "/cloud-computing/" },
          },
        ],
      },
      {
        type: "table",
        eyebrow: "Typical moves",
        title: "Which end-of-life stacks do we move clients off?",
        intro: "Common migration paths, and why each one cannot wait.",
        columns: ["Today", "Moves to", "Why now"],
        rows: [
          ["AngularJS, Knockout, Ext JS / Sencha, jQuery UI", "Angular or React", "AngularJS support ended January 2022; hard to hire for"],
          ["Silverlight, Flash", "Web standards (HTML5, TypeScript)", "No browser support"],
          ["Magento 1, osCommerce, Zen Cart, VirtueMart", "Adobe Commerce, Shopify, WooCommerce", "End of life; PCI risk"],
          [".NET Framework, WPF, Xamarin", "Current .NET, .NET MAUI", "Xamarin support ended May 2024"],
          ["Zend, CakePHP, CodeIgniter", "Laravel or Symfony", "Older versions unsupported"],
          ["On-premise servers", "AWS or Azure", "Cost, resilience, data residency"],
        ],
      },
      {
        type: "process",
        eyebrow: "How a migration runs",
        title: "How does a legacy modernisation project work?",
        intro: "Planned waves, no big-bang cutover.",
        steps: [
          { title: "Assess", text: "Inventory, dependencies, data and risks. Each application gets a route: rehost, re-platform, refactor or replace." },
          { title: "Plan waves", text: "Order by value and risk; quick wins first." },
          { title: "Migrate and test", text: "Old and new run side by side; automated tests compare results." },
          { title: "Cut over", text: "Low-traffic window, rollback rehearsed." },
          { title: "Optimise", text: "Cost, performance and monitoring tuned in the cloud." },
        ],
      },
    ],
    caseStudies: ["staffing-saas-migration", "vending-inventory-cloud", "cnc-iot-ai-platform"],
    faqs: [
      {
        q: "When should you re-engineer rather than rewrite legacy software?",
        a: "Re-engineer when the business logic still works but the platform, framework or architecture blocks you. Stable logic stays, wrapped behind APIs, while the parts causing risk or cost are rebuilt first. A full rewrite only makes sense when the old code cannot be tested or safely changed. The Helios Solutions assessment tells you which case you are in.",
      },
      {
        q: "Are AngularJS and Xamarin still supported?",
        a: "No. Google ended AngularJS support in January 2022 and Microsoft ended Xamarin support in May 2024, so neither gets security fixes. Helios Solutions migrates AngularJS apps to current Angular or React module by module, and moves Xamarin and Xamarin.Forms apps to .NET MAUI, keeping the C# business logic where it still works.",
      },
      // [CONFIRM] Typical migration durations by system size (audit 6.14); answered with phases only.
      {
        q: "How long does a legacy or cloud migration take?",
        a: "Duration depends on the number of applications, their dependencies, data volume and how much code must change. Helios Solutions answers it in the assessment: every application gets a route, an effort estimate and a place in a wave plan. Small, low-risk systems move first as quick wins, so the first wave goes live long before the programme ends.",
      },
      {
        q: "How do you avoid downtime during cutover?",
        a: "We run the old and new systems side by side and compare their results with automated tests before anyone switches. Cutover happens in a low-traffic window you agree, with a rehearsed rollback plan. Large systems move in waves, so each step is small, and users of the parts not yet moved notice nothing.",
      },
      {
        q: "What happens to our data during migration?",
        a: "Your data is profiled and cleaned before it moves, then migrated with scripts that can be rerun and checked. Record counts and key totals are reconciled between old and new, and the source stays untouched until you sign off. Where rules require it, data stays in EU regions on AWS or Azure throughout.",
      },
    ],
    topic: "cloud-computing",
    articles: ["cloud-computing-trends", "modernising-legacy-applications", "green-coding-greener-cloud"],
    formService: "Legacy modernisation & cloud migration",
    related: ["cloud-computing", "microsoft-application-development", "enterprise-solutions", "ecommerce-platform"],
  },

  /* ---------------------------------------------------------------- */
  /* Cloud computing                                                  */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] AWS and Azure partner tier and number of certified engineers (audit 6.10, 6.11).
  // [CONFIRM] Whether Google Cloud is offered (audit 6.10).
  // [CONFIRM] A measured result for the child-care cloud ERP or another cloud project (audit 6.10, 6.12).
  {
    slug: "cloud-computing",
    kind: "service",
    name: "Cloud computing",
    menuText: "AWS, Azure, Kubernetes, FinOps",
    group: "build",
    seo: {
      title: "Cloud computing services on AWS and Azure",
      description:
        "Cloud computing services from Helios Solutions: cloud-native and SaaS development, migration, integration and FinOps on AWS and Azure, with EU data residency.",
    },
    answer: {
      q: "Which cloud services and platforms does Helios Solutions work with?",
      a: "Helios Solutions builds, migrates and runs business applications on AWS and Microsoft Azure: cloud-native and multi-tenant SaaS products, cloud integrations, landing zones and cost reviews, using Docker, Kubernetes, Terraform and Bicep. Data stays in EU regions where required. Examples include a cloud ERP for a US child-care provider and a vending-machine app sold to 100+ customers.",
    },
    title: "Cloud computing services that are secure, affordable and ready for AI",
    lead: "Helios Solutions builds cloud-native applications, migrates workloads and runs them on AWS and Azure, with data kept in EU regions where you need it.",
    heroImage: "server-rack",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=cloud-computing" },
    expertLabel: "Talk to a cloud architect",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Cloud services",
        items: [
          { title: "Cloud-native development", text: "Applications built for containers, serverless functions and managed databases." },
          {
            title: "Cloud migration",
            text: "Workloads assessed, moved in planned waves, then performance-tested. See Legacy modernisation for full re-platforming.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          { title: "Cloud integration and APIs", text: "CRM, ERP, accounting and e-commerce systems connected, cloud-to-cloud or hybrid with on-premise." },
          { title: "AWS and Azure", text: "Landing zones with accounts, networking, identity and logging defined as code." },
          { title: "SaaS development", text: "Multi-tenant SaaS products with tenant isolation, billing and admin built in." },
          { title: "FinOps and security", text: "Cost reviews, tagging and alerts; security baselines and audits." },
        ],
      },
      {
        type: "table",
        eyebrow: "Deployment models",
        title: "Public, private or hybrid cloud: which fits?",
        intro: "Most clients run on public cloud; some keep part of their estate on-premise for a while.",
        columns: ["Model", "What it is", "When it fits"],
        rows: [
          ["Public cloud", "A public cloud is shared infrastructure from AWS or Azure, paid for by use", "Most new applications and variable workloads"],
          ["Private cloud", "A private cloud is infrastructure dedicated to one organisation, on-premise or hosted", "Strict isolation rules or hardware you must keep"],
          ["Hybrid cloud", "A hybrid cloud combines public cloud with private or on-premise systems", "Moving in stages, or data that must stay on-premise"],
        ],
      },
      {
        type: "checklist",
        eyebrow: "Run well",
        title: "Your data in the EU, your bill under control",
        text: "We set up cloud platforms so residency, cost and security are designed in, not fixed after the first audit or the first surprise invoice.",
        points: [
          "Data kept in EU regions where you need it",
          "Landing zones, networking and identity defined in Terraform or Bicep",
          "Cost reviews, tagging and alerts",
          "Security baselines and audits",
          "Repeatable environments from infrastructure as code",
        ],
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "What we build with today",
        groups: [
          { label: "Cloud", items: ["AWS", "Microsoft Azure"] },
          { label: "Containers", items: ["Docker", "Kubernetes", "Amazon ECS"] },
          { label: "Infrastructure as code", items: ["Terraform", "Bicep"] },
          { label: "Operations", items: ["GitHub Actions", "Azure DevOps", "Grafana", "Sentry"] },
        ],
      },
    ],
    caseStudies: ["staffing-saas-migration", "vending-inventory-cloud", "childcare-cloud-erp"],
    faqs: [
      {
        q: "AWS or Azure: how do we choose?",
        a: "Start from what you already run. If your organisation lives in Microsoft 365, Entra ID and .NET, Azure usually fits with less friction. If your team knows AWS or relies on services only it offers, stay there. Helios Solutions compares cost, skills, data residency and the managed services you need, then recommends one in writing.",
      },
      {
        q: "How does a cloud migration project work?",
        a: "A cloud migration with Helios Solutions runs in five steps. Assess applications, dependencies and data. Plan waves by value and risk. Migrate and test, with old and new running side by side. Cut over in a low-traffic window with a rehearsed rollback. Then optimise cost, performance and monitoring once the workload runs in the cloud.",
      },
      {
        q: "Can our data stay in the EU?",
        a: "Yes. Both AWS and Azure offer EU regions, and we design landing zones, backups and logging so data stays in them. We also check the services around the data, such as monitoring, support access and AI models, because these can move data out of the region if nobody configures them deliberately.",
      },
      {
        q: "How do you cut our cloud bill?",
        a: "We start with a cost review: tagging so every euro has an owner, then rightsizing, removing idle resources and matching reserved capacity or savings plans to steady workloads. Alerts catch surprises early. Savings depend on how your estate was built, so we share the findings and estimated impact before changing anything.",
      },
      {
        q: "Do you support our cloud after launch?",
        a: "Yes. Most clients keep Helios Solutions on for monitoring, patching, cost reviews and small changes after launch. Scope, response times and hours of cover are agreed per client, based on how critical the system is, and written into the support agreement. You keep full access to and ownership of your cloud accounts.",
      },
    ],
    topic: "cloud-computing",
    articles: ["ai-ml-in-the-cloud", "cloud-computing-trends", "kubernetes-security-explained"],
    formService: "Cloud computing",
    related: ["legacy-modernisation", "big-data-analytics", "generative-ai", "it-strategy"],
  },

  /* ---------------------------------------------------------------- */
  /* Quality assurance                                                */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] QA team size, ISTQB or other certifications held (audit 6.105).
  // [CONFIRM] One QA result, e.g. defect leakage or regression run time cut (audit 6.105, 6.110, 6.111).
  // [CONFIRM] Device lab size or cloud device farm used for mobile testing (audit 6.107, 6.109).
  {
    slug: "quality-assurance",
    kind: "service",
    name: "Quality assurance",
    menuText: "Test automation, API, mobile",
    group: "build",
    seo: {
      title: "Software testing and QA services",
      description:
        "Software testing and QA services from Helios Solutions: Playwright, Selenium and Appium automation, plus API, performance, mobile and accessibility testing.",
    },
    answer: {
      q: "What software testing services does Helios Solutions offer?",
      a: "Helios Solutions tests web, mobile and API software: automation with Playwright, Selenium and Appium, API tests with Postman and REST Assured, load tests with k6 and JMeter, real-device mobile testing and WCAG 2.2 AA accessibility checks. Suites run in your CI pipeline. For a secure email service used by 6M+ people, every release is tested for security and regressions.",
    },
    title: "Software testing and QA that let you release every sprint",
    lead: "Helios Solutions builds test strategy, automation and performance testing for web, mobile and APIs into your delivery pipeline, so defects surface on the build that caused them.",
    heroImage: "devs-monitors",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=quality-assurance" },
    expertLabel: "Talk to a QA lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Testing services",
        items: [
          { title: "Test automation", text: "Playwright, Selenium WebDriver and Appium suites running in GitHub Actions, Azure DevOps or Jenkins." },
          { title: "Performance testing", text: "Load, stress, volume and soak tests with k6 and JMeter, ending in a bottleneck report." },
          { title: "Functional and regression", text: "Each feature checked against its requirements, and a regression suite re-run after every change." },
          { title: "API testing", text: "Contract, functional and integration tests for REST and SOAP APIs." },
          {
            title: "Mobile app testing",
            text: "Functional, usability and security testing on real iOS and Android devices.",
            link: { label: "Mobile apps", href: "/mobile-app-development/" },
          },
          { title: "Compatibility testing", text: "Chrome, Edge, Firefox and Safari, screen sizes, operating systems and assistive technology." },
          { title: "Accessibility testing", text: "WCAG 2.2 AA checks for the European Accessibility Act." },
          { title: "AI-assisted testing", text: "AI drafts test cases; engineers review and keep them." },
        ],
      },
      {
        type: "table",
        eyebrow: "Manual or automated",
        title: "Manual or automated testing: which do you need?",
        intro: "Most products need both. The split depends on how often a flow changes and how often it runs.",
        columns: ["", "Manual testing", "Automated testing"],
        rows: [
          ["Best for", "New features, exploratory and usability checks", "Stable flows re-run on every build"],
          ["Speed per run", "Slower: a person runs each check", "Minutes, once the scripts exist"],
          ["Upfront effort", "Low", "Higher: scripts must be written and maintained"],
          ["Finds", "Unexpected behaviour and UX problems", "Regressions in known flows"],
        ],
      },
      {
        type: "checklist",
        eyebrow: "In your pipeline",
        title: "Testing that runs with every release",
        text: "Quality is built into your delivery pipeline, so problems show up on the build that caused them, not in production.",
        points: [
          "Automated suites run in your CI pipeline",
          "Contract and integration tests for every service",
          "Load and stress tests before peak traffic",
          "WCAG 2.2 AA checks for the European Accessibility Act",
          "AI-drafted test cases, reviewed by engineers",
        ],
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "Which testing tools does Helios Solutions use?",
        groups: [
          { label: "Automation", items: ["Playwright", "Selenium", "Appium", "Cypress"] },
          { label: "Performance", items: ["k6", "JMeter"] },
          { label: "API", items: ["Postman", "REST Assured"] },
          { label: "Pipeline", items: ["GitHub Actions", "Azure DevOps", "Jenkins"] },
        ],
      },
    ],
    caseStudies: ["secure-email-service", "webshop-optimisation", "staffing-saas-migration"],
    faqs: [
      {
        q: "Can you test software another team built?",
        a: "Yes. Helios Solutions starts by learning the product, its users and its riskiest flows, then reviews any existing tests. Independent testers often find what the building team stopped seeing. Defects are reported in your tracker, in your format, and the key regression checks can be automated so they keep running after handover.",
      },
      {
        q: "How much test automation is enough?",
        a: "Enough to make releases boring. Automate the flows that break revenue or trust, run them on every build, and keep manual testing for exploration and new features. Chasing a coverage percentage leads to slow, brittle suites. We agree the critical paths with you first, then grow automation where defects actually appear.",
      },
      {
        q: "What is the difference between functional and non-functional testing?",
        a: "Functional testing checks that each feature does what its requirements say: inputs go in, the expected outputs come out. Non-functional testing checks how the software behaves: speed under load, compatibility across browsers and devices, security and accessibility. Helios Solutions runs both, with Playwright or Selenium for functional flows and k6 or JMeter for performance.",
      },
      {
        q: "When should regression testing run?",
        a: "Regression testing should run after every bug fix, new feature, dependency upgrade, integration change or infrastructure move, because each can break features that worked before. In practice that means an automated regression suite on every build in the CI pipeline, plus a wider manual pass before major releases. Retesting is narrower: it only confirms that a reported defect is fixed.",
      },
      {
        q: "Do you test accessibility?",
        a: "Yes. We test against WCAG 2.2 AA, which the European Accessibility Act points to for many digital products and services. That means automated scans plus manual checks with keyboards and screen readers, because tools alone miss many issues. You get a prioritised list of fixes and, if you want, retests as they ship.",
      },
    ],
    topic: "devops-mlops",
    articles: ["modern-delivery-and-devops", "qa-in-ci-cd", "web-performance-and-conversion"],
    formService: "Quality assurance",
    related: ["software-product-engineering", "web-application-development", "mobile-app-development", "talent-on-demand"],
  },

  /* ---------------------------------------------------------------- */
  /* IT strategy                                                      */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] One strategy engagement with a measured result, e.g. IT cost reduction (audit 6.79).
  // [CONFIRM] Architecture frameworks and certifications used, e.g. TOGAF, C4 (audit 6.123).
  {
    slug: "it-strategy",
    kind: "service",
    name: "IT strategy",
    menuText: "Roadmaps, audits, cost",
    group: "consulting",
    seo: {
      title: "IT strategy consulting services",
      description:
        "IT strategy consulting from Helios Solutions: current-state reviews, target architecture, cloud and AI roadmaps with owners and costs, and IT cost optimisation.",
    },
    answer: {
      q: "What does IT strategy consulting from Helios Solutions include?",
      a: "Helios Solutions reviews your systems, costs, risks and skills, then writes a target architecture and a roadmap with owners, costs and order of work. Engagements cover infrastructure, cloud, solution architecture, software performance audits, IT cost optimisation and AI use cases under the EU AI Act. The advice comes from senior engineers at a company that has built software since 2006.",
    },
    title: "IT strategy consulting your board and your engineers both believe in",
    lead: "Helios Solutions gives independent advice on architecture, cloud, cost and AI. You get a roadmap with owners, costs and first steps, not a slide deck.",
    heroImage: "meeting-room",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=it-strategy" },
    expertLabel: "Talk to a consultant",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Consulting services",
        items: [
          { title: "Trusted advisory", text: "A senior adviser on call for architecture and vendor decisions." },
          { title: "IT infrastructure", text: "Reviews of networks, hosting, backup and resilience, with a prioritised fix plan." },
          {
            title: "Solution architecture",
            text: "Fit-gap assessment, an architecture blueprint and performance engineering for one system or a whole estate.",
          },
          {
            title: "Cloud consulting",
            text: "Cloud readiness, platform choice, landing zones and migration planning.",
            link: { label: "Cloud computing", href: "/cloud-computing/" },
          },
          {
            title: "AI strategy",
            text: "Use cases ranked by value and risk; governance for the EU AI Act.",
            link: { label: "Generative & agentic AI", href: "/generative-ai/" },
          },
          { title: "Software performance audit", text: "Code, architecture and performance review with a fix list." },
          { title: "IT cost optimisation", text: "Licences, cloud and run costs reviewed and reduced." },
        ],
      },
      {
        type: "results",
        eyebrow: "Results you can expect",
        title: "What does an IT strategy roadmap include?",
        items: [
          { title: "Current-state review", text: "Systems, costs, risks and skills, from interviews and the systems themselves." },
          { title: "Target architecture", text: "Where you need to be, and why." },
          { title: "Roadmap", text: "Initiatives with owners, costs and order." },
          { title: "First wins", text: "One or two changes live within the engagement." },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Independent advice",
        title: "A roadmap, not a slide deck",
        text: "Advice from senior engineers who build and run systems, written so your team can act on it the week it lands.",
        points: [
          "Initiatives with owners, costs and order",
          "AI use cases ranked by value and risk",
          "Governance for the EU AI Act",
          "Licences, cloud and run costs reviewed",
          "Delivery by our teams if you want it",
        ],
        link: { label: "Digital transformation", href: "/digital-transformation/" },
      },
    ],
    caseStudies: ["concrete-strength-monitoring", "secure-email-service", "cnc-iot-ai-platform"],
    faqs: [
      {
        q: "How long does an IT strategy engagement take?",
        a: "Length depends on scope. A focused review of one system or a cloud cost question is short; a full roadmap across architecture, cloud, cost and AI takes longer, because Helios Solutions interviews people and reads the systems themselves. Scope and timeline are agreed in the proposal, and you see findings as the work goes, not only at the end.",
      },
      // [CONFIRM] This answer commits Helios to disclosing commercial ties with vendors (README "Service FAQs"). Confirm or remove.
      {
        q: "Do you recommend vendors you resell?",
        a: "We recommend what fits your requirements, budget and team, and explain why in writing. If any option involves a commercial relationship with us, we say so up front so you can weigh it. You can ask for alternatives compared side by side, and the final choice of vendor is always yours.",
      },
      {
        q: "What does a solution architect do?",
        a: "A solution architect designs how a system meets its business goals: which components it has, how they connect, where data lives, and how it stays secure and fast as use grows. At Helios Solutions that work produces a fit-gap assessment, an architecture blueprint and a roadmap, written for the engineers who will build it.",
      },
      {
        q: "Which software development methodology should we use?",
        a: "Agile suits products whose requirements change, because work is delivered in short sprints and re-planned after each review. DevOps practices suit teams that release often, through automated builds, tests and deployments. Waterfall suits small, fixed-scope projects with well-known requirements. Many teams combine agile planning with DevOps delivery; the choice follows how often your requirements and releases change.",
      },
      {
        q: "Can you also deliver the roadmap?",
        a: "Yes, if you want us to. Helios Solutions consultants work alongside the engineers who build cloud platforms, data systems and AI for clients, so the roadmap is written by people who know what delivery takes. You can also take it to your own team or another supplier; it is written to stand on its own.",
      },
    ],
    topic: "digital-transformation",
    articles: ["it-strategy-roadmap", "privacy-first-ai-regulated-industries", "green-coding-greener-cloud"],
    formService: "IT strategy",
    related: ["digital-transformation", "cloud-computing", "generative-ai", "legacy-modernisation"],
  },

  /* ---------------------------------------------------------------- */
  /* Digital transformation                                           */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] Number of transformation engagements, and a measured outcome per result (audit 6.38).
  {
    slug: "digital-transformation",
    kind: "service",
    name: "Digital transformation",
    menuText: "Process, data and AI change",
    group: "consulting",
    seo: {
      title: "Digital transformation consulting",
      description:
        "Digital transformation consulting from Helios Solutions: digital strategy, business model innovation, legacy modernisation and governance, piloted then scaled.",
    },
    answer: {
      q: "What is digital transformation consulting at Helios Solutions?",
      a: "Helios Solutions helps companies change how they run with software, data and AI. Consultants assess processes, systems and data, rank initiatives by value, effort and risk, pilot one measurable change and scale what works. Founded in 2006 in Vadodara, India, with 200+ people, Helios Solutions turned a US machine maker's CNC software into a cloud platform sold as a service.",
    },
    title: "Digital transformation consulting, one measurable step at a time",
    lead: "Helios Solutions combines strategy, new digital products and modernised systems in one plan, measured by outcomes your board can track. AI is used where it pays off.",
    heroImage: "workshop",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=digital-transformation" },
    expertLabel: "Talk to a consultant",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Digital transformation consulting services",
        items: [
          { title: "Digital business strategy", text: "Where digital creates value, in what order and at what cost, written as a roadmap." },
          {
            title: "Business model innovation",
            text: "New digital products tested before you scale them, such as machine software sold as a cloud service.",
            link: { label: "CNC platform case study", href: "/casestudy/cnc-iot-ai-platform/" },
          },
          {
            title: "Application modernisation",
            text: "Core systems moved off legacy stacks, from on-premise installs to multi-tenant SaaS.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          {
            title: "Digital governance",
            text: "Ownership, data rules, security and AI policy, including GDPR and the EU AI Act.",
            link: { label: "GDPR platform case study", href: "/casestudy/gdpr-compliance-platform/" },
          },
        ],
      },
      {
        type: "results",
        eyebrow: "Results you can expect",
        title: "What results does digital transformation deliver?",
        items: [
          {
            title: "Less manual processing",
            text: "Work that ran on spreadsheets and re-keying moves into systems. A Dutch staffing consultancy now changes payroll rules in configuration, not code.",
          },
          {
            title: "New revenue from software",
            text: "A US machine maker turned control software that shipped with its machines into a cloud platform it sells as a service.",
          },
          { title: "An early first improvement", text: "One initiative goes live and is measured before the rest of the plan scales." },
          { value: "1", title: "Shared roadmap", text: "One roadmap the board and IT both sign." },
        ],
      },
      {
        type: "process",
        eyebrow: "How we work",
        title: "What are the stages of a digital transformation project?",
        steps: [
          { title: "Assess", text: "Processes, systems and data today." },
          { title: "Prioritise", text: "Value, effort and risk per initiative, in one roadmap." },
          { title: "Pilot", text: "One initiative live, measured against a baseline." },
          { title: "Scale", text: "Roll out what worked; stop what did not." },
          { title: "Govern", text: "Ownership, data and AI rules that keep changes safe as they spread." },
        ],
      },
    ],
    caseStudies: ["cnc-iot-ai-platform", "staffing-saas-migration", "gdpr-compliance-platform"],
    faqs: [
      {
        q: "Where should a digital transformation start?",
        a: "With a problem the business already feels: slow order handling, manual reporting or a system nobody can change. Helios Solutions assesses processes, systems and data, ranks initiatives by value, effort and risk, and picks one pilot that can go live and be measured. Its results then shape the rest of the roadmap.",
      },
      {
        q: "How long does a digital transformation engagement take?",
        a: "A digital transformation runs in phases rather than one long project: assessment, a prioritised roadmap, one pilot, then scaling initiative by initiative. Helios Solutions sizes each phase in the proposal from the number of processes, systems and teams involved. The pilot is chosen so it can go live and be measured early, before the larger investment.",
      },
      {
        q: "How do you measure transformation success?",
        a: "We agree the measures before any work starts, using numbers you already track, such as processing time, error rates, cost per order or customer response times. Each initiative gets a baseline and a target. After the pilot we compare results against the baseline and decide together whether to scale it, change it or stop.",
      },
      {
        q: "How does AI fit into a transformation plan?",
        a: "As one tool among several, used where it pays off. Good candidates are document handling, search, forecasting and support, where data exists and errors can be checked. We rank AI use cases like any other initiative, by value and risk, and put governance in place so they meet the EU AI Act and your own policies.",
      },
    ],
    topic: "digital-transformation",
    articles: ["planning-digital-transformation", "ai-reshaping-storytelling-enterprise-it", "choosing-an-outsourcing-partner"],
    formService: "Digital transformation",
    related: ["it-strategy", "legacy-modernisation", "generative-ai", "big-data-analytics"],
  },

  /* ---------------------------------------------------------------- */
  /* Talent on demand                                                 */
  /* ---------------------------------------------------------------- */
  // Section 4 conflicts: the live hire landing pages say "14+ years", "20 countries" and "50+ US SMEs".
  // None of these is used here; the page uses "founded in 2006" and "200+ people" from the fact sheet.
  // [CONFIRM] "50+ US SMEs" before it is used anywhere (audit Section 4, 6.74).
  // [CONFIRM] Rate ranges by role and seniority (audit 6.125, 6.126).
  // [CONFIRM] Stacks per role, e.g. Swift, Kotlin, Flutter, React Native (audit 6.125, 6.126).
  {
    slug: "talent-on-demand",
    kind: "service",
    name: "Talent on demand",
    menuText: "Dedicated engineers",
    group: "consulting",
    seo: {
      title: "Hire dedicated developers in India",
      description:
        "Hire dedicated developers, testers and teams from Helios Solutions in Vadodara, India, through an offshore development centre, team augmentation or fixed price.",
    },
    answer: {
      q: "How does hiring dedicated developers from Helios Solutions work?",
      a: "Helios Solutions adds dedicated developers, testers or whole teams from its delivery centre in Vadodara, India, to your project. You share the skills and duration you need, receive matching CVs, interview the engineers and choose who joins. They work in your tools and sprint rhythm, with a senior lead accountable for each team, drawn from a group of 200+ people.",
    },
    title: "Hire dedicated developers who work only for you",
    lead: "Helios Solutions adds developers, testers or a whole team to your project. They work in your tools and sprint rhythm, and you scale up or down as plans change.",
    heroImage: "team-laptops",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=talent-on-demand" },
    expertLabel: "Talk about your team",
    stats: [
      { value: "200+", label: "people across the Helios group" },
      { value: "2006", label: "founded in Vadodara, India" },
      { value: "1", label: "senior lead accountable for every team" },
    ],
    sections: [
      {
        type: "offers",
        eyebrow: "Roles",
        title: "Which developers can you hire?",
        items: [
          {
            title: "Mobile developers",
            text: "iOS, Android and cross-platform developers for native and hybrid apps.",
            link: { label: "Mobile app development", href: "/mobile-app-development/" },
          },
          {
            title: "Web developers",
            text: "Front-end developers in Angular and React, plus back-end and full-stack engineers.",
            link: { label: "Web application development", href: "/web-application-development/" },
          },
          {
            title: "Microsoft developers",
            text: ".NET, Azure and Power Platform developers, including .NET Framework upgrades.",
            link: { label: "Microsoft development", href: "/microsoft-application-development/" },
          },
          {
            title: "Cloud and DevOps engineers",
            text: "AWS, Azure, Kubernetes and CI/CD pipelines.",
            link: { label: "Cloud computing services", href: "/cloud-computing/" },
          },
          {
            title: "Data and AI engineers",
            text: "Python data pipelines, machine learning and LLM apps.",
            link: { label: "AI development", href: "/artificial-intelligence/" },
          },
          {
            title: "QA and API engineers",
            text: "Playwright, Selenium and Appium automation, API and performance testing.",
            link: { label: "Software testing and QA", href: "/quality-assurance/" },
          },
        ],
      },
      {
        type: "models",
        eyebrow: "Engagement models",
        title: "Which engagement model should you choose?",
        intro: "Pick the model that fits your scope and how much control you want.",
        items: [
          {
            title: "Offshore development centre",
            text: "A full dedicated team (developers, designers, testers, architects) for the length of your project. You keep control of delivery.",
            bestFor: "Long-running products that need a stable team",
          },
          {
            title: "Team augmentation",
            text: "Our engineers join your team on a project or module basis. Scale up or down as needed.",
            bestFor: "Filling skill gaps in an existing team",
          },
          {
            title: "Strategic alliance",
            text: "Shared roles and investment for a joint venture or product.",
            bestFor: "Joint ventures and co-owned products",
          },
          {
            title: "Fixed price",
            text: "Defined scope, cost and timeline, delivered in phases.",
            bestFor: "Well-defined scope with a clear end",
          },
        ],
      },
      {
        type: "process",
        eyebrow: "How it starts",
        title: "From first call to first sprint",
        steps: [
          { title: "Call", text: "Your goals, stack and team gaps." },
          { title: "Profiles", text: "CVs matched to the roles you need." },
          { title: "Interviews", text: "You meet and choose the engineers." },
          { title: "Onboarding", text: "Access, tools and a first sprint plan." },
        ],
      },
    ],
    caseStudies: ["secure-email-service", "concrete-strength-monitoring", "staffing-saas-migration"],
    faqs: [
      // [CONFIRM] Typical time to start; the live landing pages promise "less than 2 weeks" (audit 6.74, 6.125).
      {
        q: "How quickly can dedicated engineers start?",
        a: "Start dates depend on the roles and how specialised they are. After the first call, Helios Solutions shares matching profiles, you interview the engineers you like, and onboarding follows once you choose. A start date is agreed with you during that process, and you hear early if a particular role will take longer to fill.",
      },
      {
        q: "Can we interview the engineers?",
        a: "Yes, and we recommend it. You receive CVs matched to the roles you need, then meet the candidates by video. Many clients add a technical exercise or a pairing session at this stage. You choose who joins your team; nobody is placed on your project without your approval.",
      },
      {
        q: "How much does it cost to hire a dedicated developer?",
        a: "The cost of a dedicated developer depends on the role, seniority, engagement model and how long you need them. Helios Solutions sends a written quote per role after the first call, so you see the cost before anyone starts. Fixed-price work is quoted per phase against a defined scope instead of per person.",
      },
      {
        q: "What happens if an engineer leaves?",
        a: "We tell you as early as we know and propose a replacement with matching skills for you to interview. The outgoing engineer hands over code, documentation and open tasks, and the senior lead accountable for your team makes sure knowledge is not lost. Shared documentation and code reviews keep any one person from becoming a bottleneck.",
      },
      {
        q: "How do time zones work with European teams?",
        a: "India is a few hours ahead of central Europe, so working days overlap for most of the European morning and early afternoon. Teams hold stand-ups, reviews and planning in that window and use the rest of the day for focused work. Engineers can shift hours for releases or critical meetings when agreed in advance.",
      },
    ],
    topic: "outsourcing-dedicated-teams",
    articles: [
      "choosing-an-outsourcing-partner",
      "running-a-remote-team",
      "ai-native-development-the-next-evolution-of-software-engineering",
    ],
    formService: "Talent on demand",
    related: ["software-product-engineering", "web-application-development", "mobile-app-development", "quality-assurance"],
  },

  /* ---------------------------------------------------------------- */
  /* Microsoft                                                        */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] Microsoft partner designation and number of Microsoft-certified developers (audit 6.85-6.88).
  // [CONFIRM] Whether Dynamics CRM to Dynamics 365 upgrades and SharePoint Online migrations are offered (audit 6.87, 6.88).
  {
    slug: "microsoft-application-development",
    kind: "service",
    name: "Microsoft",
    menuText: "Azure, .NET, Dynamics, Power Platform",
    group: "technology",
    seo: {
      title: "Microsoft application development",
      description:
        "Microsoft application development by Helios Solutions: .NET and ASP.NET Core apps, Azure, Dynamics 365, SharePoint Online, Power Platform and Copilot readiness.",
    },
    answer: {
      q: "Which Microsoft technologies does Helios Solutions work with?",
      a: "Helios Solutions builds and modernises applications on .NET, C#, ASP.NET Core, Blazor and .NET MAUI, Azure and Azure SQL, Dynamics 365, SharePoint Online, Power Apps, Power Automate, Power BI and Azure OpenAI. Work includes .NET Framework and Xamarin upgrades, Power BI reporting on Azure SQL for an elevator IoT company, and a .NET and Angular SaaS for a Dutch consultancy.",
    },
    title: "Microsoft application development on the stack you already pay for",
    lead: "Helios Solutions builds custom .NET applications, Azure cloud, Dynamics 365, Power Platform and Copilot solutions, joined up into systems your teams use every day.",
    heroImage: "code-blue",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=microsoft-application-development" },
    expertLabel: "Talk to a Microsoft architect",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Microsoft development services",
        items: [
          { title: ".NET development", text: "Web, API and desktop apps on current .NET, MAUI for mobile, and .NET Framework apps migrated." },
          {
            title: "Azure",
            text: "Azure apps, data and AI services, with EU regions.",
            link: { label: "Cloud computing", href: "/cloud-computing/" },
          },
          { title: "Dynamics 365", text: "CRM for sales, marketing and service teams, configured, extended and integrated with ERP and e-commerce." },
          {
            title: "Power Platform",
            text: "Power Apps, Power Automate and Power BI, with environments and data-loss rules set from the start.",
            link: { label: "Big data & analytics", href: "/big-data-analytics/" },
          },
          { title: "Microsoft 365 and SharePoint", text: "Intranets, document management and team sites on SharePoint Online." },
          { title: "Copilot readiness", text: "Data, permissions and use cases ready before you roll out Copilot." },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Joined up",
        title: "One Microsoft estate, not a set of islands",
        text: "We connect the Microsoft products you already license, so data, permissions and processes line up across them.",
        points: [
          ".NET Framework, WPF and Xamarin apps moved to current .NET",
          "Azure services in EU regions",
          "Power Platform environments and data-loss rules set from day one",
          "Permissions and data ready before Copilot",
        ],
        link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "What we build with today",
        groups: [
          { label: "Development", items: [".NET", "C#", "ASP.NET Core", ".NET MAUI", "Blazor"] },
          { label: "Cloud and data", items: ["Azure", "Azure SQL", "Microsoft Fabric", "Power BI"] },
          { label: "Business apps", items: ["Dynamics 365", "Power Apps", "Power Automate", "SharePoint Online"] },
          { label: "AI", items: ["Azure OpenAI", "Microsoft Copilot", "Copilot Studio"] },
        ],
      },
    ],
    caseStudies: ["data-visualisation-using-powerbi", "cnc-iot-ai-platform", "staffing-saas-migration"],
    faqs: [
      {
        q: "How do you migrate from .NET Framework to modern .NET?",
        a: "Helios Solutions assesses each application, checks which libraries have current .NET equivalents and plans the move in stages. Web apps usually move to ASP.NET Core, desktop apps to WPF or WinForms on current .NET, and Xamarin apps to .NET MAUI. Automated tests compare old and new behaviour before each release, so users see no change.",
      },
      {
        q: "What is the difference between Dynamics CRM and Dynamics 365?",
        a: "Dynamics CRM was Microsoft's software for sales, marketing and customer service. Microsoft now offers those functions as apps inside Dynamics 365, such as Sales and Customer Service, alongside finance and operations apps, mostly run in Microsoft's cloud. Helios Solutions configures, extends and integrates Dynamics 365 for sales and service teams, connecting it to ERP and e-commerce systems.",
      },
      {
        q: "What is SharePoint used for?",
        a: "SharePoint is Microsoft's platform for intranets, document management and team sites, offered as SharePoint Online within Microsoft 365 or as SharePoint Server on-premise. Organisations use it to store and share documents with version control and permissions, publish news and policies, and run approval workflows with Power Automate. It also controls what Microsoft Copilot can see.",
      },
      {
        q: "How do we prepare for Microsoft Copilot?",
        a: "Copilot sees whatever a user can already access, so start with permissions and data. We review SharePoint and Teams sharing, clean up oversharing, apply sensitivity labels and pick a few use cases worth measuring. A small pilot group tests them before a wider rollout, so you learn where Copilot helps and where it does not.",
      },
      {
        q: "Do you work with our Microsoft licensing partner?",
        a: "Yes. Licensing and delivery are separate jobs, and we are happy to work alongside the partner who manages your licences. We focus on design, build and support, tell you which licences a solution needs, and coordinate with your partner so you are not paying for capacity you do not use.",
      },
    ],
    topic: "microsoft-dotnet",
    articles: ["modernising-legacy-applications", "power-platform-governance", "power-bi-reporting-that-teams-use"],
    formService: "Microsoft",
    related: ["cloud-computing", "big-data-analytics", "legacy-modernisation", "enterprise-solutions"],
  },

  /* ---------------------------------------------------------------- */
  /* Python                                                           */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] Number of Python developers and data scientists, and Python projects delivered (audit 6.104).
  // [CONFIRM] A second Python case result (audit 6.104).
  {
    slug: "python-development",
    kind: "service",
    name: "Python",
    menuText: "Django, FastAPI, data and ML",
    group: "technology",
    seo: {
      title: "Python development services",
      description:
        "Python development services from Helios Solutions: Django and FastAPI platforms, REST APIs, data pipelines and ML, including TensorFlow car recognition.",
    },
    answer: {
      q: "What can Helios Solutions build with Python?",
      a: "Helios Solutions builds Python web platforms with Django and Flask, APIs with FastAPI and Django REST Framework, data pipelines with pandas and Apache Spark, and machine-learning services with TensorFlow, PyTorch and scikit-learn. It also upgrades Python 2 code and old Django versions. For a European used-car leader, TensorFlow image recognition identifies a car's make and model from a photo.",
    },
    title: "Python development services for web platforms, data and AI",
    lead: "Helios Solutions builds APIs, web platforms, data pipelines and machine-learning services in Python, with tests, documentation and deployment shipped alongside the code.",
    heroImage: "code-screen",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=python-development" },
    expertLabel: "Talk to a Python engineer",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Python services",
        items: [
          {
            title: "Web platforms",
            text: "Django and Flask applications with admin, auth and payments.",
            link: { label: "Web applications", href: "/web-application-development/" },
          },
          { title: "APIs and microservices", text: "FastAPI and Django REST Framework services, documented in OpenAPI and tested." },
          {
            title: "Data engineering",
            text: "Pipelines, ETL and data quality checks in Python and Spark.",
            link: { label: "Big data & analytics", href: "/big-data-analytics/" },
          },
          {
            title: "Machine learning and AI",
            text: "Model training, serving and LLM apps, such as TensorFlow image recognition.",
            link: { label: "Artificial intelligence", href: "/artificial-intelligence/" },
          },
          { title: "Upgrades and takeovers", text: "Python 2 to 3, old Django versions, and code from other vendors." },
          {
            title: "Python teams",
            text: "Dedicated Python engineers who join your team and sprint rhythm.",
            link: { label: "Talent on demand", href: "/talent-on-demand/" },
          },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Production-ready",
        title: "Python that is ready for production",
        text: "Tests, documentation and deployment come with the code, not after it, so your own team or a future supplier can run it.",
        points: [
          "APIs documented in OpenAPI and tested in CI",
          "Data quality checks built into pipelines",
          "Python 2 to 3 and old Django versions upgraded",
          "Code from other vendors reviewed and taken over",
        ],
      },
      {
        type: "tech",
        eyebrow: "Technology",
        title: "What we build with today",
        groups: [
          { label: "Frameworks", items: ["Django", "Django REST Framework", "FastAPI", "Flask"] },
          { label: "Data and ML", items: ["pandas", "Apache Spark", "TensorFlow", "PyTorch", "scikit-learn"] },
          { label: "Infrastructure", items: ["PostgreSQL", "Redis", "Celery", "Docker", "Kubernetes"] },
        ],
      },
    ],
    caseStudies: ["ai-car-recognition", "ai-driver-scorecards"],
    showSolBi: true,
    faqs: [
      {
        q: "Django, Flask or FastAPI: which should you choose?",
        a: "Django suits web platforms that need an admin, user accounts and forms out of the box. Flask suits small apps where you pick each library yourself. FastAPI suits lean, high-throughput APIs and ML services that need async performance and typed requests. Helios Solutions often combines Django for the platform with FastAPI for specific services.",
      },
      {
        q: "Can you take over an existing Python codebase?",
        a: "Yes. Helios Solutions starts with a code review covering structure, dependencies, tests, security and deployment, then tells you what is solid and what needs attention. Python 2 code or outdated Django versions get an upgrade plan. Where the previous team is available, a short handover saves time, but the takeover can proceed without one.",
      },
      {
        q: "Do you write tests and documentation?",
        a: "Yes, as part of the work rather than an extra. Code ships with unit and integration tests that run in the CI pipeline, and APIs come with OpenAPI documentation. We also keep setup guides and architecture notes in the repository, so your own team or a future supplier can work with the code.",
      },
    ],
    topic: "web-development",
    articles: ["architecture-decisions-guide", "data-quality-foundation-for-ai", "api-design-guide"],
    formService: "Python development",
    related: ["artificial-intelligence", "big-data-analytics", "generative-ai", "web-application-development"],
  },

  /* ---------------------------------------------------------------- */
  /* Healthcare                                                       */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] Healthcare projects delivered and countries (audit 6.71).
  // [CONFIRM] Measured outcome for each healthcare case study (audit 6.71, 6.78).
  {
    slug: "healthcare-solutions",
    kind: "industry",
    name: "Healthcare",
    menuText: "Telemonitoring, patient data, FHIR/HL7",
    group: "industry",
    seo: {
      title: "Healthcare software development",
      description:
        "Helios Solutions builds healthcare software for providers, payers and digital-health firms: telemonitoring apps, patient data vaults and FHIR/HL7 integration.",
    },
    answer: {
      q: "What healthcare software has Helios Solutions built?",
      a: "Helios Solutions builds healthcare software for providers, payers, suppliers and digital-health companies in Europe. Projects include a telemonitoring app that reads glucometers, blood-pressure monitors and scales and raises SOS alerts, a patient-controlled health data vault with time-bound clinician access, and a German doctor search and booking platform covering 370,000+ institutions. Work is designed for GDPR, FHIR/HL7 and EU MDR.",
    },
    title: "Healthcare software development that is safe, connected and compliant",
    lead: "Helios Solutions builds patient apps, remote monitoring, health data platforms and AI for payers, providers and suppliers, designed for GDPR, FHIR/HL7 and EU MDR.",
    heroImage: "doctor-phone",
    secondaryCta: { label: "See healthcare work", href: "/casestudy/?industry=healthcare" },
    expertLabel: "Talk to a healthcare lead",
    sections: [
      {
        type: "segments",
        eyebrow: "Who we work with",
        title: "Healthcare software by segment",
        items: [
          { title: "Payers", points: ["Claims management", "Value-based payment", "Healthcare analytics", "EDI integration"] },
          { title: "Providers", points: ["EHR integration", "Patient portals", "Remote patient monitoring", "E-prescribing"] },
          { title: "Vendors and distributors", points: ["Pharmacy retail", "Inventory and logistics", "E-commerce"] },
          { title: "Practitioners", points: ["Practice management", "EMR", "Medical billing", "Online appointment booking"] },
        ],
      },
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Healthcare technology services",
        items: [
          {
            title: "Remote patient monitoring",
            text: "Apps that collect readings from Bluetooth glucometers, blood-pressure monitors and scales, and alert care teams.",
            link: { label: "IoT solutions for healthcare", href: "/internet-of-things/" },
          },
          { title: "Interoperability", text: "FHIR and HL7 integration between EHRs, labs and apps." },
          {
            title: "AI in healthcare",
            text: "Document AI, triage support and analytics, with human oversight.",
            link: { label: "Artificial intelligence", href: "/artificial-intelligence/" },
          },
          {
            title: "Health data and analytics",
            text: "Data platforms and dashboards for operations and outcomes.",
            link: { label: "Big data & analytics", href: "/big-data-analytics/" },
          },
          {
            title: "Patient and clinician apps",
            text: "Portals, patient-controlled records and booking platforms that are accessible and secure.",
            link: { label: "Mobile apps", href: "/mobile-app-development/" },
          },
          {
            title: "Healthcare IT consulting",
            text: "Roadmaps, vendor selection and modernisation plans.",
            link: { label: "IT strategy", href: "/it-strategy/" },
          },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Compliance",
        title: "Built for healthcare rules from the first sprint",
        text: "We design for patient-data protection and medical-device rules up front, so audits do not stall your launch.",
        points: [
          "GDPR and patient-data protection",
          "FHIR and HL7 interoperability",
          "EU MDR for software as a medical device",
          "European Health Data Space (EHDS) readiness",
          "WCAG 2.2 accessibility",
        ],
      },
    ],
    caseStudies: ["health-telemonitoring-app", "patient-health-data-vault", "doctor-search-platform"],
    faqs: [
      {
        q: "How does Helios Solutions handle patient data under GDPR?",
        a: "Health data is a special category under GDPR, so Helios Solutions designs for it from the start: data minimisation, encryption in transit and at rest, role-based access, audit logs and EU hosting. The team supports your data protection impact assessment and signs a data processing agreement. Patients get clear consent and access controls where the product needs them.",
      },
      {
        q: "How is IoT used in healthcare?",
        a: "IoT in healthcare connects medical devices and wearables to software, so readings reach clinicians without manual entry. Common uses are remote patient monitoring, wearables that track vital signs and tracking hospital equipment. Helios Solutions built a telemonitoring app for a European provider that reads glucometers, blood-pressure monitors and scales, and raises SOS alerts when vital signs change.",
      },
      {
        q: "Do you build software as a medical device?",
        a: "We build software that may qualify as a medical device under EU MDR, working with your regulatory team or notified body. That means documented requirements, risk management, traceable testing and change control from the first sprint. The legal manufacturer holds the CE marking; our job is to deliver the software and the evidence that supports it.",
      },
      {
        q: "Can you integrate with our EHR?",
        a: "Usually, yes. We integrate through FHIR APIs where the EHR supports them and HL7 v2 messages where it does not, plus vendor-specific APIs when needed. We start by reviewing the interfaces your EHR vendor exposes and the access it requires, then build and test against a sandbox before touching live data.",
      },
    ],
    topic: "healthcare-mhealth",
    articles: ["remote-patient-monitoring", "privacy-first-ai-regulated-industries", "synthetic-data-innovation-and-privacy"],
    formService: "Healthcare",
    related: ["internet-of-things", "mobile-app-development", "artificial-intelligence", "big-data-analytics"],
  },

  /* ---------------------------------------------------------------- */
  /* Manufacturing                                                    */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] Number of manufacturing clients and countries (audit 6.82).
  // [CONFIRM] A measured result per manufacturing case, e.g. downtime reduced (audit 6.82).
  {
    slug: "manufacturing-software-solutions",
    kind: "industry",
    name: "Manufacturing",
    menuText: "Connected machines, Power BI, IoT",
    group: "industry",
    seo: {
      title: "Manufacturing software development",
      description:
        "Helios Solutions builds manufacturing software: IIoT for 40+ CNC machine types, Power BI maintenance analytics on Azure SQL, ERP integration and shop-floor AI.",
    },
    answer: {
      q: "What manufacturing software has Helios Solutions built?",
      a: "Helios Solutions builds industrial IoT, analytics and AI software for manufacturers and equipment makers. For a US window and door machine maker, it turned CNC control software into one cloud platform for 40+ machine types, with AI material optimisation. For a European elevator IoT company, it built Power BI KPI reports on Azure SQL with automated PDF reports by email.",
    },
    title: "Manufacturing software that runs on data you trust",
    lead: "Helios Solutions builds IoT for machines, Power BI for operations and AI for planning and quality, connected to your ERP and built to run for years.",
    heroImage: "engineer-lab",
    secondaryCta: { label: "See manufacturing work", href: "/casestudy/?industry=manufacturing" },
    expertLabel: "Talk to a manufacturing lead",
    sections: [
      {
        type: "segments",
        eyebrow: "Where we help",
        title: "Manufacturing software by department",
        items: [
          { title: "Production", points: ["Machine connectivity", "OEE tracking", "Quality tracking"] },
          { title: "Inventory", points: ["Stock visibility", "Replenishment"] },
          { title: "Sales", points: ["Configurators", "Dealer portals", "Quoting"] },
          { title: "Supply chain", points: ["Supplier integration", "Tracking"] },
          { title: "Field service", points: ["Service apps", "Remote diagnostics", "Maintenance"] },
          { title: "Smart manufacturing", points: ["IoT", "Digital twins", "AI on shop-floor data"] },
        ],
      },
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Manufacturing software development services",
        items: [
          {
            title: "Industrial IoT",
            text: "Machines and sensors connected securely to the cloud, from one platform for 40+ CNC machine types.",
            link: { label: "Internet of Things", href: "/internet-of-things/" },
          },
          {
            title: "Operations analytics",
            text: "Power BI reporting for maintenance, output and quality, from fleet view down to a single machine.",
            link: { label: "Data & analytics", href: "/big-data-analytics/" },
          },
          {
            title: "AI for manufacturing",
            text: "AI-driven material optimisation for cutting plans, predictive maintenance and quality checks.",
            link: { label: "Artificial intelligence", href: "/artificial-intelligence/" },
          },
          {
            title: "ERP and MES integration",
            text: "Shop-floor data flowing into the systems that plan the work.",
            link: { label: "Enterprise solutions", href: "/enterprise-solutions/" },
          },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Built to last",
        title: "Shop-floor software built to run for years",
        text: "Factories keep machines for decades. We build connected systems that stay secure, maintainable and tied into the way you plan work.",
        points: [
          "Machines and sensors connected securely to the cloud",
          "Shop-floor data flowing into ERP and MES",
          "Power BI reporting for maintenance, output and quality",
          "AI added where the data supports it",
        ],
      },
    ],
    caseStudies: ["cnc-iot-ai-platform", "data-visualisation-using-powerbi", "concrete-strength-monitoring"],
    faqs: [
      {
        q: "What software does a manufacturer need?",
        a: "Most manufacturers run on an ERP for orders, stock and finance, plus job tracking or MES on the shop floor, inventory and supply-chain tools, and field-service apps. The gaps are usually between them. Helios Solutions connects machines and sensors to these systems, adds Power BI reporting on top, and builds custom software where off-the-shelf tools stop.",
      },
      {
        q: "How does industrial IoT improve manufacturing operations?",
        a: "Industrial IoT gives one live view of machines that used to be managed one by one. Helios Solutions rebuilt a US machine maker's CNC control software as a cloud platform covering 40+ machine types, with 2D/3D previews of cutting jobs and AI material optimisation. The maker now sells that platform as a service, a new revenue stream.",
      },
      {
        q: "Can you connect older machines?",
        a: "Often, yes. Many older machines expose data through PLCs, serial ports or fieldbus protocols that a gateway can read and translate to OPC UA or MQTT. Where a machine exposes nothing, retrofit sensors can capture signals such as power draw, vibration or cycle counts. We survey your machines first and say plainly what each can provide.",
      },
      {
        q: "How do you secure shop-floor networks?",
        a: "We keep production networks separate from office IT, so machines connect outward through gateways rather than being reachable from the internet. Devices authenticate with certificates, traffic is encrypted and access is logged. We follow IEC 62443 principles and agree the design with your IT and operations teams before anything connects.",
      },
      {
        q: "Where does AI help first in manufacturing?",
        a: "Where you already have data and a costly problem. Predictive maintenance on machines with sensor history, visual quality checks on repetitive parts and material optimisation in cutting are common first steps. We start with one use case, measure it against current results, and only scale it once it proves its value on the shop floor.",
      },
    ],
    topic: "iot-edge",
    articles: ["predictive-maintenance-guide", "power-bi-reporting-that-teams-use", "data-quality-foundation-for-ai"],
    formService: "Manufacturing",
    related: ["internet-of-things", "big-data-analytics", "artificial-intelligence", "enterprise-solutions"],
  },

  /* ---------------------------------------------------------------- */
  /* Retail & e-commerce                                              */
  /* ---------------------------------------------------------------- */
  // [CONFIRM] Number of webshops built or migrated, and Adobe Commerce or Shopify partner status (audit 6.115).
  // [CONFIRM] Typical Magento 1 to Magento 2 migration duration, and the Magento 1 to 2 case outcome (audit 6.115).
  {
    slug: "retail-and-ecommerce-solutions",
    kind: "industry",
    name: "Retail & e-commerce",
    menuText: "Commerce platforms, omnichannel",
    group: "industry",
    seo: {
      title: "Retail & e-commerce software development",
      description:
        "Helios Solutions builds retail and e-commerce software: Adobe Commerce, Shopify and WooCommerce shops, ERP and POS integration, and an HTML5 3D customiser.",
    },
    answer: {
      q: "What retail and e-commerce software has Helios Solutions built?",
      a: "Helios Solutions builds commerce platforms, integrations and analytics for retailers and e-commerce brands in Europe and the US. It rebuilt a US drinkware brand's Flash customiser in HTML5 with 360° rotation and an under-2-second page target, built a multi-vendor marketplace for Swiss artisans, and optimises webshops as a white-label partner for a European digital agency.",
    },
    title: "Retail and e-commerce software that joins up stores, webshops and stock",
    lead: "Helios Solutions builds commerce platforms, omnichannel journeys, ERP and PIM integration, and AI search and recommendations, each measured in revenue.",
    heroImage: "retail-store",
    secondaryCta: { label: "See retail work", href: "/casestudy/?industry=retail" },
    expertLabel: "Talk to a commerce lead",
    sections: [
      {
        type: "segments",
        eyebrow: "Who we work with",
        title: "Retail software by segment",
        items: [
          { title: "Supermarket and grocery", points: ["Click-and-collect", "Stock visibility", "Sales and margin reporting"] },
          { title: "Warehouse and distribution", points: ["ERP integration", "Inventory and order sync", "B2B ordering"] },
          { title: "Food and beverage", points: ["Webshops", "Product information in sync", "Retail analytics"] },
          { title: "Fashion", points: ["Omnichannel journeys", "AI search and recommendations", "Conversion improvements"] },
          { title: "Specialty retail", points: ["Product configurators", "Marketplaces", "Unified customer data"] },
        ],
      },
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Retail technology services",
        items: [
          {
            title: "Commerce platforms",
            text: "Adobe Commerce, Shopify, Salesforce and WooCommerce builds, and moves off Magento 1, osCommerce and Zen Cart.",
            link: { label: "E-commerce platform", href: "/ecommerce-platform/" },
          },
          { title: "Omnichannel", text: "Click-and-collect, stock visibility and unified customer data." },
          { title: "ERP, PIM and POS integration", text: "Products, prices and orders in sync across channels." },
          {
            title: "AI search and recommendations",
            text: "Better search and product suggestions, tested against revenue.",
            link: { label: "Generative & agentic AI", href: "/generative-ai/" },
          },
          {
            title: "Retail analytics",
            text: "Sales, margin and stock reporting in Power BI.",
            link: { label: "Big data & analytics", href: "/big-data-analytics/" },
          },
          { title: "Performance", text: "Core Web Vitals and conversion work, such as a product customiser built to load in under 2 seconds." },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Measured in revenue",
        title: "Changes you can see in the numbers",
        text: "Every feature we ship for a retailer has a measure attached, from page speed to search conversion, so you know what paid back.",
        points: [
          "AI search and recommendations tested against revenue",
          "Core Web Vitals and conversion improvements",
          "Products, prices and orders in sync across channels",
          "Supported platforms only, with a migration path off old ones",
        ],
        link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
      },
    ],
    caseStudies: ["drinkware-3d-customiser", "artisan-marketplace", "webshop-optimisation"],
    faqs: [
      {
        q: "Which e-commerce platform fits our catalogue and markets?",
        a: "Platform choice depends on catalogue size, B2B or B2C needs, the number of countries and languages, and how much you want to customise. Shopify suits fast launches, Adobe Commerce and Salesforce suit complex catalogues and multi-store setups, and WooCommerce suits content-led shops. Helios Solutions compares them against your requirements and total cost before recommending one.",
      },
      {
        q: "How long does a Magento 1 to Magento 2 migration take?",
        a: "Magento 1 reached end of life in June 2020, so stores still on it get no security patches. The length of a move to Adobe Commerce (Magento 2) or another platform depends on catalogue size, custom extensions, integrations and data volume. Helios Solutions scopes these first, then migrates data with rerunnable scripts and tests the new store before switching.",
      },
      {
        q: "Can you integrate our ERP and POS?",
        a: "Yes. We connect commerce platforms to ERP, PIM and POS systems so products, prices, stock and orders stay in sync across channels. Depending on your systems, that means standard connectors, APIs or a middleware layer. We map the data flows first, agree which system owns each record, and test the sync before go-live.",
      },
      {
        q: "How do you measure the impact of AI features?",
        a: "With controlled tests against revenue, not impressions. We run AI search or recommendations alongside your current setup for a share of visitors and compare conversion, order value and search exits. The feature only rolls out fully if the numbers hold up, and we keep monitoring afterwards because catalogues and customer behaviour change.",
      },
    ],
    topic: "ecommerce-development",
    articles: ["choosing-an-ecommerce-platform", "web-performance-and-conversion", "genai-in-retail"],
    formService: "Retail & e-commerce",
    related: ["ecommerce-platform", "web-application-development", "generative-ai", "big-data-analytics"],
  },
];
