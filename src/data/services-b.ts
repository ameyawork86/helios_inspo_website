// Service and industry pages, batch B: build and modernise, consulting and teams,
// technologies, and the three industry pages. Copy follows the approved wireframes.
import type { ServicePage } from "./types";

export const servicesB: ServicePage[] = [
  /* ---------------------------------------------------------------- */
  /* Legacy modernisation & cloud migration                           */
  /* ---------------------------------------------------------------- */
  {
    slug: "legacy-modernisation",
    kind: "service",
    name: "Legacy modernisation & cloud migration",
    menuText: "Off end-of-life stacks",
    group: "build",
    isNew: true,
    title: "Move legacy systems to modern, cloud-ready software",
    lead: "We take ageing applications off end-of-life stacks and onto supported frameworks and cloud platforms, in planned waves, without stopping the business.",
    heroImage: "code-dark",
    secondaryCta: { label: "Get a modernisation assessment", href: "/connect-with-us/?intent=rfp" },
    expertLabel: "Talk to a modernisation lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "What we modernise",
        items: [
          { title: "Assessment and roadmap", text: "Code, data and risk review. A wave plan with costs and quick wins." },
          { title: "Re-platform and re-architect", text: "Monoliths split where it pays off; APIs in front of what stays." },
          { title: "Front-end migration", text: "AngularJS, Silverlight, Flash and Ext JS rebuilt in Angular or React." },
          {
            title: "Commerce re-platforming",
            text: "Magento 1, osCommerce and Zen Cart stores moved to supported platforms.",
            link: { label: "E-commerce platforms", href: "/ecommerce-platform/" },
          },
          {
            title: "Microsoft stack upgrades",
            text: ".NET Framework, WPF and Xamarin apps moved to current .NET and .NET MAUI.",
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
        title: "From end-of-life to supported",
        intro: "Common end-of-life stacks we move clients off.",
        columns: ["Today", "Moves to", "Why now"],
        rows: [
          ["AngularJS, Knockout, Ext JS / Sencha, jQuery UI", "Angular or React", "No security fixes; hard to hire for"],
          ["Silverlight, Flash", "Web standards (HTML5, TypeScript)", "No browser support"],
          ["Magento 1, osCommerce, Zen Cart, VirtueMart", "Adobe Commerce, Shopify, WooCommerce", "End of life; PCI risk"],
          [".NET Framework, WPF, Xamarin", "Current .NET, .NET MAUI", "Xamarin support ended"],
          ["Zend, CakePHP, CodeIgniter", "Laravel or Symfony", "Older versions unsupported"],
          ["On-premise servers", "AWS or Azure", "Cost, resilience, data residency"],
        ],
      },
      {
        type: "process",
        eyebrow: "How a migration runs",
        title: "Planned waves, no big-bang cutover",
        steps: [
          { title: "Assess", text: "Inventory, dependencies, data and risks." },
          { title: "Plan waves", text: "Order by value and risk; quick wins first." },
          { title: "Migrate and test", text: "Old and new run side by side; automated tests compare results." },
          { title: "Cut over", text: "Low-traffic window, rollback ready." },
          { title: "Optimise", text: "Cost, performance and monitoring in the cloud." },
        ],
      },
    ],
    caseStudies: ["staffing-saas-migration", "vending-inventory-cloud", "cnc-iot-ai-platform"],
    faqs: [
      {
        q: "Can we modernise without a full rewrite?",
        a: "Usually, yes. We start by mapping what still works and what blocks you. Stable business logic often stays, wrapped behind APIs, while the parts causing risk or cost are rebuilt first. A full rewrite only makes sense when the old code cannot be tested or safely changed, and the assessment tells you which case you are in.",
      },
      {
        q: "How do you avoid downtime during cutover?",
        a: "We run the old and new systems side by side and compare their results with automated tests before anyone switches. Cutover happens in a low-traffic window you agree, with a rehearsed rollback plan. Large systems move in waves, so each step is small, and users of the parts not yet moved notice nothing.",
      },
      {
        q: "What happens to our data during migration?",
        a: "Your data is profiled and cleaned before it moves, then migrated with scripts we can rerun and check. We reconcile record counts and key totals between old and new, and keep the source untouched until you sign off. Where rules require it, data stays in EU regions on AWS or Azure throughout.",
      },
      {
        q: "Can you take over a system another vendor built?",
        a: "Yes, and it is common for us. We start with a short review of the code, infrastructure, documentation and access, then tell you plainly what we found and what it will take to support. A handover period with the previous vendor helps, but we have also picked up systems where none was possible.",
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
  {
    slug: "cloud-computing",
    kind: "service",
    name: "Cloud computing",
    menuText: "AWS, Azure, Kubernetes, FinOps",
    group: "build",
    title: "Cloud platforms that are secure, affordable and ready for AI",
    lead: "We build cloud-native applications, migrate workloads and run them on AWS and Azure, with data kept in the EU where you need it.",
    heroImage: "server-rack",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=cloud-computing" },
    expertLabel: "Talk to a cloud architect",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Cloud services",
        items: [
          { title: "Cloud-native development", text: "Applications built for containers, serverless and managed services." },
          {
            title: "Cloud migration",
            text: "Workloads moved in planned waves. See Legacy modernisation for full re-platforming.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          { title: "Cloud integration and APIs", text: "Connect cloud apps, on-premise systems and data sources." },
          { title: "AWS and Azure", text: "Landing zones, networking and identity set up to best practice." },
          { title: "SaaS development", text: "Multi-tenant, secure SaaS products with billing and admin built in." },
          { title: "FinOps and security", text: "Cost reviews, tagging and alerts; security baselines and audits." },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Run well",
        title: "Your data in the EU, your bill under control",
        text: "We set up cloud platforms so residency, cost and security are designed in, not fixed after the first audit or the first surprise invoice.",
        points: [
          "Data kept in EU regions where you need it",
          "Landing zones, networking and identity to best practice",
          "Cost reviews, tagging and alerts",
          "Security baselines and audits",
          "Infrastructure as code for repeatable environments",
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
        a: "Start from what you already run. If your organisation lives in Microsoft 365, Entra ID and .NET, Azure usually fits with less friction. If your team knows AWS or relies on services only it offers, stay there. We compare cost, skills, data residency and the managed services you need, then recommend one in writing.",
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
        a: "Yes. Most clients keep us on for monitoring, patching, cost reviews and small changes after launch. The scope, response times and hours of cover are agreed per client, based on how critical the system is, and written into the support agreement rather than assumed. You keep full access to and ownership of your accounts.",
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
  {
    slug: "quality-assurance",
    kind: "service",
    name: "Quality assurance",
    menuText: "Test automation, API, mobile",
    group: "build",
    title: "Release with confidence, every sprint",
    lead: "Test strategy, automation and performance testing across web, mobile and APIs, built into your delivery pipeline.",
    heroImage: "devs-monitors",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=quality-assurance" },
    expertLabel: "Talk to a QA lead",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Testing services",
        items: [
          { title: "Test automation", text: "Playwright, Selenium and Appium suites in your CI pipeline." },
          { title: "Performance testing", text: "Load and stress tests before your peak traffic does it for you." },
          { title: "Functional and regression", text: "Manual and automated checks of every release." },
          { title: "API testing", text: "Contract and integration tests for every service." },
          {
            title: "Mobile app testing",
            text: "Real-device testing across iOS and Android.",
            link: { label: "Mobile apps", href: "/mobile-app-development/" },
          },
          { title: "Compatibility testing", text: "Browsers, screen sizes and assistive technology." },
          { title: "Accessibility testing", text: "WCAG 2.2 AA checks for the European Accessibility Act." },
          { title: "AI-assisted testing", text: "AI drafts test cases; engineers review and keep them." },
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
        title: "Tools we test with",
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
        a: "Yes. We start by learning the product, its users and its riskiest flows, then review any existing tests. Independent testers often find what the building team stopped seeing. We report defects in your tracker, in your format, and can automate the key regression checks so they keep running after we hand over.",
      },
      {
        q: "How much automation is enough?",
        a: "Enough to make releases boring. Automate the flows that break revenue or trust, run them on every build, and keep manual testing for exploration and new features. Chasing a coverage percentage leads to slow, brittle suites. We agree the critical paths with you first, then grow automation where defects actually appear.",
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
  {
    slug: "it-strategy",
    kind: "service",
    name: "IT strategy",
    menuText: "Roadmaps, audits, cost",
    group: "consulting",
    title: "An IT plan your board and your engineers both believe in",
    lead: "Independent advice on architecture, cloud, cost and AI. You get a roadmap with owners, costs and the first steps, not a slide deck.",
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
          { title: "IT infrastructure", text: "Reviews and plans for networks, hosting and resilience." },
          {
            title: "Cloud consulting",
            text: "Cloud strategy, landing zones and migration planning.",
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
        title: "What you get from an engagement",
        items: [
          { title: "Current-state review", text: "Systems, costs, risks and skills." },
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
        q: "How long does a strategy engagement take?",
        a: "It depends on scope. A focused review of one system or a cloud cost question is short; a full roadmap across architecture, cloud, cost and AI takes longer, because we interview people and read the systems themselves. We agree the scope and timeline in the proposal, and you see findings as we go, not only at the end.",
      },
      {
        q: "Do you recommend vendors you resell?",
        a: "We recommend what fits your requirements, budget and team, and explain why in writing. If any option involves a commercial relationship with us, we say so up front so you can weigh it. You can ask for alternatives compared side by side, and the final choice of vendor is always yours.",
      },
      {
        q: "Can you also deliver the roadmap?",
        a: "Yes, if you want us to. Our consultants work alongside the engineers who build cloud platforms, data systems and AI for clients, so the roadmap is written by people who know what delivery takes. You can also take it to your own team or another supplier; it is written to stand on its own.",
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
  {
    slug: "digital-transformation",
    kind: "service",
    name: "Digital transformation",
    menuText: "Process, data and AI change",
    group: "consulting",
    title: "Change how the business runs, one measurable step at a time",
    lead: "Strategy, new digital products and modernised systems, planned around outcomes your board can track. AI where it pays off.",
    heroImage: "workshop",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=digital-transformation" },
    expertLabel: "Talk to a consultant",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Consulting services",
        items: [
          { title: "Digital business strategy", text: "Where digital creates value, in what order, and what it costs." },
          { title: "Business model innovation", text: "New digital products and services, tested before you scale them." },
          {
            title: "Application modernisation",
            text: "Move core systems off legacy stacks.",
            link: { label: "Legacy modernisation", href: "/legacy-modernisation/" },
          },
          { title: "Digital governance", text: "Ownership, data rules, security and AI policy that hold up." },
        ],
      },
      {
        type: "results",
        eyebrow: "Results you can expect",
        title: "What changes after a transformation programme",
        items: [
          { title: "Less manual processing", text: "Work that ran on spreadsheets and re-keying moves into systems that do it for you." },
          { title: "An early first improvement", text: "One initiative goes live and is measured before the rest of the plan scales." },
          { value: "1", title: "Shared roadmap", text: "One roadmap the board and IT both sign." },
        ],
      },
      {
        type: "process",
        eyebrow: "How we work",
        title: "From strategy to working software",
        steps: [
          { title: "Assess", text: "Processes, systems and data today." },
          { title: "Prioritise", text: "Value, effort and risk per initiative." },
          { title: "Pilot", text: "One initiative live, measured." },
          { title: "Scale", text: "Roll out what worked; stop what did not." },
        ],
      },
    ],
    caseStudies: ["cnc-iot-ai-platform", "staffing-saas-migration", "gdpr-compliance-platform"],
    faqs: [
      {
        q: "Where should a transformation start?",
        a: "With a problem the business already feels: slow order handling, manual reporting or a system nobody can change. We assess processes, systems and data, rank initiatives by value, effort and risk, and pick one pilot that can go live and be measured. Its results then shape the rest of the roadmap.",
      },
      {
        q: "How do you measure success?",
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
  {
    slug: "talent-on-demand",
    kind: "service",
    name: "Talent on demand",
    menuText: "Dedicated engineers",
    group: "consulting",
    title: "Engineers who work only for you",
    lead: "Add developers, testers or a whole team to your project. They work in your tools and sprint rhythm, and you can scale up or down as plans change.",
    heroImage: "team-laptops",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=talent-on-demand" },
    expertLabel: "Talk about your team",
    stats: [
      { value: "200+", label: "engineers and specialists in the group" },
      { value: "1", label: "senior lead accountable for every team" },
    ],
    sections: [
      {
        type: "offers",
        eyebrow: "Roles",
        title: "Who you can add to your team",
        items: [
          {
            title: "Mobile developers",
            text: "iOS, Android and cross-platform.",
            link: { label: "Mobile apps", href: "/mobile-app-development/" },
          },
          {
            title: "Web developers",
            text: "Front-end, back-end and full-stack.",
            link: { label: "Web applications", href: "/web-application-development/" },
          },
          {
            title: "Microsoft developers",
            text: ".NET, Azure and Power Platform.",
            link: { label: "Microsoft", href: "/microsoft-application-development/" },
          },
          {
            title: "Cloud and DevOps engineers",
            text: "AWS, Azure, Kubernetes and CI/CD.",
            link: { label: "Cloud", href: "/cloud-computing/" },
          },
          {
            title: "Data and AI engineers",
            text: "Data pipelines, ML and LLM apps.",
            link: { label: "AI", href: "/artificial-intelligence/" },
          },
          {
            title: "QA and API engineers",
            text: "Test automation, API and performance testing.",
            link: { label: "Quality assurance", href: "/quality-assurance/" },
          },
        ],
      },
      {
        type: "models",
        eyebrow: "Engagement models",
        title: "Four ways to work with us",
        intro: "Pick the model that fits your scope and how much control you want.",
        items: [
          {
            title: "Offshore development centre",
            text: "A full dedicated team (developers, designers, testers, architects) for the length of your project. You keep control of delivery.",
          },
          { title: "Team augmentation", text: "Our engineers join your team on a project or module basis. Scale up or down as needed." },
          { title: "Strategic alliance", text: "Shared roles and investment for a joint venture or product." },
          { title: "Fixed price", text: "Defined scope, cost and timeline, delivered in phases." },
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
      {
        q: "How quickly can engineers start?",
        a: "It depends on the roles and how specialised they are. After the first call we share matching profiles, you interview the engineers you like, and onboarding follows once you choose. We agree a start date with you during that process and tell you early if a particular role will take longer to fill.",
      },
      {
        q: "Can we interview the engineers?",
        a: "Yes, and we recommend it. You receive CVs matched to the roles you need, then meet the candidates by video. Many clients add a technical exercise or a pairing session at this stage. You choose who joins your team; nobody is placed on your project without your approval.",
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
  {
    slug: "microsoft-application-development",
    kind: "service",
    name: "Microsoft",
    menuText: "Azure, .NET, Dynamics, Power Platform",
    group: "technology",
    title: "Build on the Microsoft stack you already pay for",
    lead: "Custom .NET applications, Azure cloud, Dynamics 365, Power Platform and Copilot, joined up into systems your teams use every day.",
    heroImage: "code-blue",
    secondaryCta: { label: "See our work", href: "/casestudy/?service=microsoft-application-development" },
    expertLabel: "Talk to a Microsoft architect",
    sections: [
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Microsoft services",
        items: [
          { title: ".NET development", text: "Web, API and desktop apps on current .NET, including MAUI for mobile." },
          {
            title: "Azure",
            text: "Azure apps, data and AI services, with EU regions.",
            link: { label: "Cloud computing", href: "/cloud-computing/" },
          },
          { title: "Dynamics 365", text: "CRM and business apps configured and extended." },
          {
            title: "Power Platform",
            text: "Power Apps, Power Automate and Power BI, governed properly.",
            link: { label: "Big data & analytics", href: "/big-data-analytics/" },
          },
          { title: "Microsoft 365 and SharePoint", text: "Intranets and document processes on SharePoint Online." },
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
          "Power Platform with governance from day one",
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
        q: "Can you upgrade our .NET Framework apps?",
        a: "Yes. We assess each application, check which libraries and dependencies have current .NET equivalents, and plan the move in stages. Web apps usually move to ASP.NET Core, desktop apps to WPF or WinForms on current .NET, and Xamarin apps to .NET MAUI. Automated tests compare old and new behaviour before each release.",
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
  {
    slug: "python-development",
    kind: "service",
    name: "Python",
    menuText: "Django, FastAPI, data and ML",
    group: "technology",
    title: "Python for web platforms, data and AI",
    lead: "APIs, web platforms, data pipelines and machine-learning services in Python, built by engineers who ship to production every week.",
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
          { title: "APIs and microservices", text: "FastAPI and Django REST Framework services, documented and tested." },
          {
            title: "Data engineering",
            text: "Pipelines, ETL and data quality checks in Python and Spark.",
            link: { label: "Big data & analytics", href: "/big-data-analytics/" },
          },
          {
            title: "Machine learning and AI",
            text: "Model training, serving and LLM apps.",
            link: { label: "Artificial intelligence", href: "/artificial-intelligence/" },
          },
          { title: "Upgrades and takeovers", text: "Python 2 to 3, old Django versions, and code from other vendors." },
          {
            title: "Python teams",
            text: "Dedicated Python engineers.",
            link: { label: "Talent on demand", href: "/talent-on-demand/" },
          },
        ],
      },
      {
        type: "checklist",
        eyebrow: "Production-ready",
        title: "Python that is ready for production",
        text: "Our Python engineers ship to production every week, so tests, documentation and deployment come with the code, not after it.",
        points: [
          "APIs documented and tested",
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
        q: "Django or FastAPI?",
        a: "Django suits web platforms that need an admin, user accounts, forms and a mature ecosystem out of the box. FastAPI suits lean, high-throughput APIs and ML services where async performance and typed request models matter. Many systems use both: Django for the platform, FastAPI for specific services. We choose based on what you are building.",
      },
      {
        q: "Can you take over an existing Python codebase?",
        a: "Yes. We start with a code review covering structure, dependencies, tests, security and deployment, then tell you what is solid and what needs attention. Python 2 code or outdated Django versions get an upgrade plan. Where the previous team is available, a short handover saves time, but we can work without one.",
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
  {
    slug: "healthcare-solutions",
    kind: "industry",
    name: "Healthcare",
    menuText: "Telemonitoring, patient data, FHIR/HL7",
    group: "industry",
    title: "Healthcare software that is safe, connected and compliant",
    lead: "Patient apps, remote monitoring, health data platforms and AI for payers, providers and suppliers, built for GDPR, FHIR/HL7 and EU MDR.",
    heroImage: "doctor-phone",
    secondaryCta: { label: "See healthcare work", href: "/casestudy/?industry=healthcare" },
    expertLabel: "Talk to a healthcare lead",
    sections: [
      {
        type: "segments",
        eyebrow: "Who we work with",
        title: "Segments we serve",
        items: [
          { title: "Payers", points: ["Claims management", "Value-based payment", "Healthcare analytics", "EDI integration"] },
          { title: "Providers", points: ["EHR integration", "Patient portals", "Remote patient monitoring", "E-prescribing"] },
          { title: "Vendors and distributors", points: ["Pharmacy retail", "Inventory and logistics", "E-commerce"] },
          { title: "Practitioners", points: ["Practice management", "EMR", "Medical billing"] },
        ],
      },
      {
        type: "offers",
        eyebrow: "What we do",
        title: "Healthcare technology services",
        items: [
          {
            title: "Remote patient monitoring",
            text: "Apps that collect readings from home devices and alert care teams.",
            link: { label: "Internet of Things", href: "/internet-of-things/" },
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
            text: "Portals and mobile apps that are accessible and secure.",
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
        q: "Do you build software as a medical device?",
        a: "We build software that may qualify as a medical device under EU MDR, working with your regulatory team or notified body. That means documented requirements, risk management, traceable testing and change control from the first sprint. The legal manufacturer holds the CE marking; our job is to deliver the software and the evidence that supports it.",
      },
      {
        q: "How do you handle patient data under GDPR?",
        a: "Health data is a special category under GDPR, so we design for it from the start: data minimisation, encryption in transit and at rest, role-based access, audit logs and EU hosting. We support your data protection impact assessment and sign a data processing agreement. Patients get clear consent and access controls where the product needs them.",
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
  {
    slug: "manufacturing-software-solutions",
    kind: "industry",
    name: "Manufacturing",
    menuText: "Connected machines, Power BI, IoT",
    group: "industry",
    title: "Connected factories that run on data you trust",
    lead: "IoT for machines, Power BI for operations and AI for planning and quality, connected to your ERP and built to run for years.",
    heroImage: "engineer-lab",
    secondaryCta: { label: "See manufacturing work", href: "/casestudy/?industry=manufacturing" },
    expertLabel: "Talk to a manufacturing lead",
    sections: [
      {
        type: "segments",
        eyebrow: "Where we help",
        title: "Across the value chain",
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
        title: "Manufacturing technology services",
        items: [
          {
            title: "Industrial IoT",
            text: "Machines and sensors connected securely to the cloud.",
            link: { label: "Internet of Things", href: "/internet-of-things/" },
          },
          {
            title: "Operations analytics",
            text: "Power BI reporting for maintenance, output and quality.",
            link: { label: "Data & analytics", href: "/big-data-analytics/" },
          },
          {
            title: "AI for manufacturing",
            text: "Material optimisation, predictive maintenance and quality checks.",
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
  {
    slug: "retail-and-ecommerce-solutions",
    kind: "industry",
    name: "Retail & e-commerce",
    menuText: "Commerce platforms, omnichannel",
    group: "industry",
    title: "Retail technology that joins up stores, webshops and stock",
    lead: "Commerce platforms, omnichannel journeys, ERP and PIM integration, and AI search and recommendations, measured in revenue.",
    heroImage: "retail-store",
    secondaryCta: { label: "See retail work", href: "/casestudy/?industry=retail" },
    expertLabel: "Talk to a commerce lead",
    sections: [
      {
        type: "segments",
        eyebrow: "Who we work with",
        title: "Retail segments",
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
            text: "Adobe Commerce, Shopify, Salesforce and WooCommerce.",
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
          { title: "Performance", text: "Core Web Vitals and conversion improvements." },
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
        q: "Which platform fits our catalogue and markets?",
        a: "It depends on catalogue size, B2B or B2C needs, the number of countries and languages, and how much you want to customise. Shopify suits fast launches, Adobe Commerce and Salesforce suit complex catalogues and multi-store setups, and WooCommerce suits content-led shops. We compare them against your requirements and total cost before recommending one.",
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
