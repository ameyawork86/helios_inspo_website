// Case-study library (the S6 shared library). One entry per slug in caseStudySlugs, in order.
// Clients are anonymised. Metrics use only facts already approved for the site; no invented results.
// Client facts (country, stack) come from the live heliossolutions.co case pages as reviewed in the
// SEO/AEO/GEO content audit (Section 6.135-6.164). [CONFIRM] comments mark what Helios must still verify.
import type { CaseStudy } from "./types";

export const caseStudies: CaseStudy[] = [
  // [CONFIRM] measured result: % reduction in material scrap, output increase, revenue from the platform.
  // [CONFIRM] client description: the live index card says "customised CNC machines for windows and doors for 30 years",
  //   the live case page says "industry leader in custom fabrication solutions". This story uses "US maker of CNC machines for windows and doors".
  // [CONFIRM] IoT platform and AI libraries used (the live page lists only .NET and WPF).
  {
    slug: "cnc-iot-ai-platform",
    title: "IoT and AI software for CNC machines",
    headline: "IoT and AI software that runs 40+ types of CNC machine from one cloud platform",
    seo: {
      title: "IoT and AI platform for CNC machines",
      description:
        "Case study: Helios Solutions turned a US CNC machine maker's .NET control software into an IoT and AI cloud platform for 40+ machine types and new revenue.",
    },
    answer: {
      q: "How did Helios Solutions connect 40+ CNC machine types to one cloud platform?",
      a: "Helios Solutions rebuilt the machine-bound control software of a US maker of CNC machines for windows and doors as a connected .NET cloud platform. It manages more than 40 machine types from one place, adds 2D/3D cutting visualisation and AI-driven material optimisation to cut scrap, and became a product the client sells, opening a new revenue stream.",
    },
    summary:
      "Helios Solutions moved 40+ CNC machine types onto one IoT and AI cloud platform, which the client now sells as a new revenue stream.",
    intro:
      "Helios Solutions turned the control software of a US maker of CNC machines for windows and doors into a cloud platform. The software used to live on each machine; it now runs more than 40 machine types from one place, with 2D/3D cutting visualisation and AI-driven material optimisation. The platform became a product in its own right and opened a new revenue stream.",
    industry: "manufacturing",
    tag: "IoT & AI",
    services: ["internet-of-things", "artificial-intelligence", "legacy-modernisation"],
    tech: [".NET", "WPF", "IoT", "Machine learning", "2D/3D visualisation", "Cloud"],
    image: "engineer-lab",
    client: "US maker of CNC machines for windows and doors",
    region: "United States",
    year: 2021,
    featured: true,
    flagship: true,
    metrics: [
      { value: "40+", label: "machine types on one platform" },
      { value: "1", label: "cloud platform for every machine" },
      { value: "New", label: "revenue stream for the client" },
    ],
    challenge: {
      text: "Each machine ran its own control software, so the maker had no shared view of its installed base. Operators planned cuts by hand, and material use depended on their experience.",
      points: [
        "Control software tied to individual machines",
        "More than 40 machine types, each with its own data",
        "No visual preview of cutting jobs before they ran",
        "Material scrap hard to see and harder to reduce",
      ],
    },
    solution: {
      text: "We rebuilt the control software as a connected .NET platform that collects machine data in the cloud and adds AI for material use.",
      points: [
        "Connectors for 40+ machine types, managed from one place",
        "2D and 3D visualisation of cutting and punching jobs",
        "AI-driven material optimisation for cutting plans",
        "Cloud platform the maker can sell to its own customers",
      ],
    },
    results: {
      text: "The maker now manages its machines from one platform and sells that platform as a service. Software that used to ship with the hardware became a product of its own.",
      points: [
        "One platform across 40+ machine types",
        "Cutting jobs checked visually before they run",
        "Material optimisation built into everyday planning",
        "A new revenue stream for the client",
      ],
    },
    expertLabel: "Talk to an IoT engineer",
  },
  // [CONFIRM] measured result: % fewer unplanned breakdowns, diagnosis time or reporting hours saved.
  // [CONFIRM] client country and number of elevators monitored (the live page names neither).
  {
    slug: "data-visualisation-using-powerbi",
    title: "Power BI analytics for elevator maintenance",
    headline: "Power BI analytics that show elevator faults before they cause a breakdown",
    seo: {
      title: "Power BI analytics for elevator IoT data",
      description:
        "Case study: Helios Solutions built Power BI reports on elevator IoT data in Azure SQL, so an elevator firm's technicians spot repairs before a breakdown.",
    },
    answer: {
      q: "How did Helios Solutions use Power BI to help technicians catch elevator faults early?",
      a: "Helios Solutions built interactive Power BI reports for an elevator IoT company that offers remote monitoring and predictive maintenance. The reports read live device data from Azure SQL Database, use Power Query and DAX to model KPIs and handle UTC timestamps, and send automated PDF reports by email, so technicians spot repair points before a breakdown occurs.",
    },
    summary:
      "Helios Solutions built Power BI reports on elevator IoT data that let technicians spot repairs before a breakdown happens.",
    intro:
      "Helios Solutions built interactive Power BI reports on Azure SQL for an elevator IoT company that had device data but no clear view of its KPIs. Automated PDF reports now reach the team by email.",
    industry: "manufacturing",
    tag: "Power BI",
    services: ["big-data-analytics", "microsoft-application-development"],
    tech: ["Power BI", "Azure SQL", "Power Query", "DAX"],
    image: "dashboard-dark",
    client: "Elevator IoT company",
    region: "Europe",
    year: 2020,
    flagship: true,
    metrics: [
      { value: "Automated", label: "PDF KPI reports by email" },
      { value: "1", label: "source of truth for KPIs" },
      { value: "Fleet", label: "to single-elevator drill-down" },
    ],
    challenge: {
      text: "Technicians and managers could not see which elevators needed attention. Data from connected devices sat in a database, with no reports anyone used.",
      points: [
        "No single view of uptime and fault KPIs",
        "Time zones made device timestamps hard to compare",
        "Reports were built by hand",
      ],
    },
    solution: {
      text: "Interactive Power BI reports on Azure SQL Database, modelled with Power Query and DAX.",
      points: [
        "Custom KPI dashboards per role",
        "Correct handling of UTC timestamps across regions",
        "Automated PDF reports sent by email",
        "Drill-down from fleet to single elevator",
      ],
    },
    results: {
      text: "Technicians can spot repairs before a breakdown, and managers read the same KPIs from one model.",
      points: [
        "Custom KPI reports for technicians and managers",
        "One data model behind every report",
        "Better bottom-line performance of the elevators",
      ],
    },
    expertLabel: "Talk to a data engineer",
  },
  // [CONFIRM] measured result: accident-rate change, false claims disputed successfully, hours saved per driver; fleet size.
  // [CONFIRM] client facts: the live page says the client operates in 26 countries and has worked in the market for 14 years;
  //   sibling fleet pages on the live site say 24 countries and 17 years. Use one verified figure and a founding year.
  //   Region changed from "North America" to the live page's footprint (Africa, Europe and South-East Asia).
  {
    slug: "ai-driver-scorecards",
    title: "AI driver scorecards for a global telematics client",
    headline: "AI driver scorecards that turn in-cab camera footage into safer driving",
    seo: {
      title: "AI driver scorecards for fleet safety",
      description:
        "Case study: Helios Solutions built an AI driver scorecard app with smart-camera alerts and ELD/HOS records for a fleet telematics provider in 26 countries.",
    },
    answer: {
      q: "How did Helios Solutions build AI driver scorecards for a fleet telematics provider?",
      a: "Helios Solutions built a driver app for a fleet, ELD and telematics provider that operates in 26 countries. AI models analyse in-cab and road camera footage to score driver safety, blind-spot alerts reach drivers in real time, and ELD and hours-of-service (HOS) records sit in the same app, so every trip is scored automatically.",
    },
    summary:
      "Helios Solutions built an AI driver scorecard app that scores every trip from camera footage, so drivers get safety feedback sooner.",
    intro:
      "Helios Solutions built a driver app with AI scorecards for a fleet telematics provider. The client has provided fleet, ELD and telematics solutions for 14 years and operates in 26 countries across Africa, Europe and South-East Asia. It wanted to score driver safety from what its in-cab cameras already recorded, so the app combines AI camera footage, blind-spot alerts and ELD/HOS records into one scorecard that drivers and fleet managers can act on.",
    industry: "transport-logistics",
    tag: "AI",
    services: ["artificial-intelligence", "mobile-app-development", "software-product-engineering"],
    tech: ["Computer vision", "Machine learning", "Android and iOS app", "ELD/HOS integration"],
    image: "truck-road",
    client: "Fleet telematics provider operating in 26 countries",
    region: "Africa, Europe and South-East Asia",
    year: 2022,
    flagship: true,
    metrics: [
      { value: "AI", label: "driver safety scoring from camera footage" },
      { value: "Live", label: "blind-spot alerts for drivers" },
      { value: "1", label: "app for scores, tasks and ELD/HOS records" },
    ],
    challenge: {
      text: "Camera footage, compliance records and task data lived in separate tools. Safety reviews meant watching video by hand, so feedback reached drivers late or not at all.",
      points: [
        "Footage reviewed manually, one incident at a time",
        "ELD and hours-of-service (HOS) records kept apart from safety data",
        "HOS rules to apply across time zones",
        "Drivers had no clear view of how they were scored",
        "Task completion tracked outside the driver's workflow",
      ],
    },
    solution: {
      text: "We built a driver app backed by AI models that analyse camera footage and turn events into a consistent safety score.",
      points: [
        "AI analysis of in-cab and road camera footage",
        "Blind-spot alerts surfaced to the driver",
        "ELD/HOS records and task completion in the same app",
        "Scorecards for drivers and fleet managers",
      ],
    },
    results: {
      text: "Safety scoring now runs on every trip rather than on the few clips someone had time to watch. Drivers see their own scores alongside the records they already keep.",
      points: [
        "Consistent, automated driver safety scoring",
        "Faster feedback to drivers after risky events",
        "Compliance records and safety data in one place",
      ],
    },
    expertLabel: "Talk to an AI engineer",
  },
  // [CONFIRM] dates: add "as of [year]" to the 6 million users figure and the partnership start year (live page: "more than 11 years", undated).
  // [CONFIRM] measured result: uptime or security-test results.
  // [CONFIRM] whether the service is end-to-end encrypted (the live H1 says so, the body does not); this copy says "secure" only.
  {
    slug: "secure-email-service",
    title: "Secure web email service for 6M+ users",
    headline: "Eleven years engineering a secure web email service used by more than 6 million people",
    seo: {
      title: "Secure SaaS email service for 6M+ users",
      description:
        "Case study: for 11 years Helios Solutions has engineered a Dutch provider's secure web email, chat and video service, now used by more than 6 million people.",
    },
    answer: {
      q: "How has Helios Solutions supported a secure email service with 6 million users?",
      a: "Helios Solutions has provided a dedicated offshore team to a Dutch secure email provider for 11 years. The team builds the web client in Ext JS on a pluggable architecture, adds calendar, chat and video as modules, and runs security, regression and penetration testing on releases for a service used by more than 6 million people.",
    },
    summary:
      "A dedicated Helios Solutions team has added calendar, chat and video to a secure web email service for 11 years, keeping it safe for more than 6 million users.",
    intro:
      "Helios Solutions has built and run a secure web email service with a Dutch internet services company for 11 years. The service has more than 6 million users. Our dedicated team adds calendar, chat and video on a pluggable architecture and tests every release for security and regressions.",
    industry: "internet-services",
    tag: "Product engineering",
    services: ["software-product-engineering", "talent-on-demand", "quality-assurance"],
    tech: ["Web mail", "Ext JS (Sencha)", "MAPI", "Pluggable architecture", "Calendar and chat", "Video calling", "Penetration testing"],
    image: "laptop-phone",
    client: "Dutch secure email provider",
    region: "Netherlands",
    duration: "11 years, ongoing",
    year: 2013,
    flagship: true,
    metrics: [
      { value: "6M+", label: "users on the service" },
      { value: "11", label: "years of partnership" },
      { value: "Pen-tested", label: "security on every major release" },
    ],
    challenge: {
      text: "A mail service at this scale has to add features without putting security or stability at risk. The client needed a long-term team that could learn the product deeply and stay.",
      points: [
        "Millions of users depend on the service every day",
        "New features had to fit a mature, security-critical codebase",
        "Calendar, chat and video expected alongside mail",
        "Security and regression testing on every release",
      ],
    },
    solution: {
      text: "A dedicated team that grew with the product, working on a pluggable architecture so new features ship as modules rather than rewrites.",
      points: [
        "Pluggable architecture for calendar, chat and video",
        "Long-term dedicated team with deep product knowledge",
        "Security and regression testing built into delivery",
        "Regular penetration testing of the platform",
      ],
    },
    results: {
      text: "The service has kept growing for 11 years with the same core team behind it. Features land as plug-ins, and testing keeps each release safe for 6M+ users.",
      points: [
        "Secure service for more than 6 million users",
        "Calendar, chat and video added without a rewrite",
        "An 11-year partnership that is still running",
      ],
    },
    expertLabel: "Talk to a product engineering lead",
  },
  // [CONFIRM] measured result: recognition accuracy, listings or images processed per day, hours of manual tagging saved.
  // [CONFIRM] client country, and whether AngularJS (named in the live page's Solution, not its stack) belongs in the stack.
  {
    slug: "ai-car-recognition",
    title: "AI car recognition for a European used-car leader",
    headline: "AI car recognition that identifies make and model from a photo and feeds it into pricing",
    seo: {
      title: "AI car recognition for used-car pricing",
      description:
        "Case study: Helios Solutions used Python and TensorFlow to identify car make and model from seller photos and automate pricing for a European used-car leader.",
    },
    answer: {
      q: "How did Helios Solutions build AI car recognition for a used-car leader?",
      a: "Helios Solutions built an AI car recognition system for a European used-car leader. Python and TensorFlow models segment the photos sellers post, recognise each car's make and model, and pass the result to price management by type, model and brand. Mobile apps capture photos on site, so listings start from consistent vehicle data with less manual entry.",
    },
    summary:
      "Helios Solutions built TensorFlow image recognition that reads a car's make and model from a photo, cutting manual data entry for each listing.",
    intro:
      "Helios Solutions built AI car recognition for a European used-car leader that wanted listings to start from a photo, not a form. TensorFlow image segmentation and recognition identify make and model from pictures, connected to price management and delivered through mobile apps.",
    industry: "automotive",
    tag: "Computer vision",
    services: ["artificial-intelligence", "python-development", "mobile-app-development"],
    tech: ["Python", "TensorFlow", "Image segmentation", "Android and iOS apps"],
    image: "car-showroom",
    client: "European used-car leader",
    region: "Europe",
    year: 2019,
    flagship: true,
    metrics: [
      { value: "Photo", label: "to make and model, automatically" },
      { value: "Built in", label: "price management" },
      { value: "Mobile", label: "apps for capture on the lot" },
    ],
    challenge: {
      text: "Every car had to be identified and entered by hand before it could be priced. With high stock turnover, that manual step slowed listings and invited errors.",
      points: [
        "Make and model typed in by staff for each vehicle",
        "Inconsistent data across branches",
        "Pricing depended on correct vehicle details",
      ],
    },
    solution: {
      text: "We trained TensorFlow models to segment car images and recognise make and model, then wired the result into pricing.",
      points: [
        "Image segmentation to isolate the vehicle in each photo",
        "Make and model recognition with TensorFlow",
        "Price management linked to the recognised vehicle",
        "Mobile apps to capture photos on site",
      ],
    },
    results: {
      text: "Staff photograph a car and the system fills in what it is. Pricing starts from consistent vehicle data instead of free text.",
      points: [
        "Vehicle details captured from photos",
        "Less manual data entry per listing",
        "Pricing based on consistent recognition results",
      ],
    },
    expertLabel: "Talk to an AI engineer",
  },
  // [CONFIRM] measured result: consultants or tenants managed, records migrated, time saved per payroll run.
  // [CONFIRM] which country's income tax rules the payroll module applies (Dutch payroll tax?).
  {
    slug: "staffing-saas-migration",
    title: "Staffing software moved to multi-tenant SaaS",
    headline: "On-premise staffing software rebuilt as a multi-tenant .NET and Angular SaaS",
    seo: {
      title: "Staffing software migration to SaaS",
      description:
        "Case study: Helios Solutions moved a Dutch staffing consultancy's on-premise software to a multi-tenant .NET and Angular SaaS with a candidate portal.",
    },
    answer: {
      q: "How did Helios Solutions move a Dutch staffing consultancy's software to SaaS?",
      a: "Helios Solutions rebuilt the on-premise software of a Netherlands-based staff augmentation consultancy as a multi-tenant SaaS on .NET, C# and Angular. The platform adds a skill matrix, a candidate portal, payroll with yearly income tax rules, and accommodation and transport tracking, so the consultancy runs one codebase for every customer and ships each update once.",
    },
    summary:
      "Helios Solutions rebuilt a Dutch staffing consultancy's on-premise software as a .NET and Angular SaaS, so one release now updates every customer.",
    intro:
      "Helios Solutions rebuilt the on-premise software of a Dutch staffing consultancy as a multi-tenant SaaS on .NET and Angular. The old software was hard to scale and update; the new platform adds a skill matrix, a candidate portal and configurable payroll rules.",
    industry: "hr-staffing",
    tag: "Cloud migration",
    services: ["legacy-modernisation", "cloud-computing", "microsoft-application-development"],
    tech: [".NET", "C#", "Angular", "Multi-tenant SaaS", "Cloud"],
    image: "team-table",
    client: "Dutch staffing consultancy",
    region: "Netherlands",
    year: 2018,
    flagship: true,
    metrics: [
      { value: "SaaS", label: "multi-tenant, from on-premise" },
      { value: "1", label: "candidate portal for applicants" },
      { value: ".NET + Angular", label: "modern, supported stack" },
    ],
    challenge: {
      text: "Each installation was managed separately, so updates were slow and new customers meant new servers. Candidates and payroll were handled in ways the old software could not support well.",
      points: [
        "On-premise installs to maintain one by one",
        "No self-service for candidates",
        "Payroll rules hard-coded and hard to change",
        "Skills data spread across spreadsheets",
      ],
    },
    solution: {
      text: "A dedicated team rebuilt the product as a multi-tenant SaaS on .NET and Angular, moving features across in stages.",
      points: [
        "Multi-tenant architecture with tenant isolation",
        "Candidate portal for applications and profiles",
        "Configurable payroll rules, including yearly income tax rules",
        "Skill matrix for matching people to roles",
        "Accommodation and transport tracking for placed staff",
      ],
    },
    results: {
      text: "The consultancy now runs one platform for all its customers and ships updates once. The product can be sold as a service rather than installed.",
      points: [
        "One codebase and one deployment for every tenant",
        "Candidates serve themselves through the portal",
        "Payroll changes made in configuration, not code",
      ],
    },
    expertLabel: "Talk to a cloud migration engineer",
  },
  // [CONFIRM] measured result: sales change after the cloud move (the live quote says sales went up), and client approval
  //   to publish the "more than 100 customers in France and Germany" figure.
  {
    slug: "vending-inventory-cloud",
    title: "Vending-machine inventory app moved to the cloud",
    headline: "A vending-machine inventory app moved to the cloud and sold as a multi-tenant service",
    seo: {
      title: "Cloud vending machine inventory software",
      description:
        "Case study: Helios Solutions moved a French vending inventory app to a multi-tenant cloud in 5 languages, now sold to 100+ customers in France and Germany.",
    },
    answer: {
      q: "How did Helios Solutions take a vending machine inventory app to the cloud?",
      a: "Helios Solutions moved a French IT company's web app for vending-machine inventory from local installations to a multi-tenant cloud service on .NET. The team fixed the security architecture and added stock sync across machines, role-based access and an interface in French, English, Dutch, German and Spanish. The client now sells subscriptions to more than 100 customers in France and Germany.",
    },
    summary:
      "Helios Solutions moved a vending-machine inventory app to a five-language multi-tenant cloud, which the client now sells to more than 100 customers in France and Germany.",
    intro:
      "Helios Solutions moved a French software vendor's inventory app for vending-machine operators from local installations to the cloud. It now runs as a multi-tenant service in five languages, which the vendor sells to more than 100 customers in France and Germany.",
    industry: "retail",
    tag: "Cloud migration",
    services: ["legacy-modernisation", "cloud-computing"],
    tech: [".NET", "Cloud", "Multi-tenant SaaS", "Localisation", "Web application"],
    image: "checkout",
    client: "French vending software vendor",
    region: "France and Germany",
    year: 2016,
    metrics: [
      { value: "100+", label: "subscribing customers" },
      { value: "5", label: "languages supported" },
      { value: "SaaS", label: "multi-tenant, from local installs" },
    ],
    challenge: {
      text: "Local installations made each new customer a project of its own. Selling across countries also meant the app had to work in several languages.",
      points: [
        "Installs and updates handled customer by customer",
        "A security architecture that needed rebuilding",
        "Stock to keep in sync across many machines",
        "Customers in several countries and languages",
      ],
    },
    solution: {
      text: "We re-architected the app for the cloud with tenant separation and full localisation.",
      points: [
        "Multi-tenant cloud architecture",
        "Interface in French, English, Dutch, German and Spanish",
        "Role-based access and one-click product management",
        "Central updates for every customer at once",
      ],
    },
    results: {
      text: "The vendor sells the app as a subscription and onboards customers without new installations.",
      points: [
        "More than 100 customers in France and Germany",
        "One release reaches every customer",
        "Ready for new markets in five languages",
      ],
    },
    expertLabel: "Talk to a cloud engineer",
  },
  // [CONFIRM] measured result: % cost or time saved on site, number of sites or sensors monitored today.
  // [CONFIRM] current stack (the live page lists .NET, C#, jQuery, Silverlight and SQL Server; Silverlight support ended in 2021).
  {
    slug: "concrete-strength-monitoring",
    title: "Concrete temperature and strength monitoring",
    headline: "IoT concrete strength monitoring that grew from a desktop tool into SaaS",
    seo: {
      title: "IoT concrete strength monitoring",
      description:
        "Case study: since 2007 Helios Solutions has built SaaS software for a Dutch concrete expert that reads IoT sensors every 5 seconds to track concrete strength.",
    },
    answer: {
      q: "How did Helios Solutions build IoT concrete strength monitoring software?",
      a: "Helios Solutions has worked with a Netherlands-based concrete-technology company since 2007. It took the company's concrete-maturity analytics from desktop graphs of compressive strength to an IoT SaaS that reads 20–30 sensors per site every 5 seconds, estimates strength in real time and sends email or SMS alarms, so site teams see curing without collecting data by hand.",
    },
    summary:
      "Helios Solutions turned a desktop concrete-maturity tool into an IoT SaaS that reads 20–30 sensors per site every 5 seconds, so site teams see curing in real time.",
    intro:
      "Helios Solutions has worked since 2007 with a Dutch engineering and construction technology company that measures concrete temperature and strength on site to know when a pour is ready. Together we took its concrete-maturity analytics from desktop software to an IoT SaaS that reads 20–30 sensors per site every 5 seconds.",
    industry: "engineering-construction",
    tag: "IoT",
    services: ["internet-of-things", "big-data-analytics", "talent-on-demand"],
    tech: ["IoT sensors", ".NET", "SQL Server", "Data analytics", "SaaS", "Desktop to cloud"],
    image: "construction-site",
    client: "Dutch concrete-maturity technology company",
    region: "Netherlands",
    duration: "Since 2007, ongoing",
    year: 2007,
    flagship: true,
    metrics: [
      { value: "20–30", label: "sensors per site" },
      { value: "5 s", label: "between sensor readings" },
      { value: "2007", label: "client since" },
    ],
    challenge: {
      text: "Site teams need to know when concrete is strong enough to load, and the original desktop software meant collecting data on site and analysing it later.",
      points: [
        "Sensor data gathered manually from each site",
        "Analysis tied to a desktop installation",
        "Many sensors per pour to track at once",
        "Decisions on formwork and loading waited for data",
      ],
    },
    solution: {
      text: "A long-term team moved the product step by step from desktop to an IoT SaaS that streams sensor data from site to cloud.",
      points: [
        "IoT connection for 20–30 sensors per site",
        "Temperature readings every 5 seconds",
        "Concrete-maturity analytics in the cloud",
        "Email and SMS alarms when readings need attention",
        "Continuous development by the same team since 2007",
      ],
    },
    results: {
      text: "Site teams see temperature and strength as the concrete cures, without waiting for someone to collect the data.",
      points: [
        "Real-time view of curing on every monitored site",
        "Product now sold as SaaS rather than desktop software",
        "A partnership that has lasted since 2007",
      ],
    },
    expertLabel: "Talk to an IoT engineer",
  },
  // [CONFIRM] measured result: centres onboarded, admin hours saved, parents using the app.
  {
    slug: "childcare-cloud-erp",
    title: "Cloud ERP for child-care centres",
    headline: "A cloud ERP for child-care centres, with portals for directors, teachers and parents",
    seo: {
      title: "Cloud ERP for child-care centres",
      description:
        "Case study: Helios Solutions built a cloud ERP with web portals and mobile apps for a US day-care provider, for attendance, inspections, parents and reports.",
    },
    answer: {
      q: "What cloud ERP did Helios Solutions build for a US child-care provider?",
      a: "Helios Solutions built a cloud ERP for a US day-care provider with more than 20 years in child care. Working from a 350-page requirements document, the team designed more than 350 screens in .NET and Ext JS, with portals for directors, teachers and parents, attendance, inspections and reports, plus Android and iOS apps, so every centre runs on one system.",
    },
    summary:
      "Helios Solutions built a cloud ERP with web and mobile apps for a US day-care provider, so all its centres now run on one system.",
    intro:
      "Helios Solutions built a cloud ERP for a US day-care provider that ran its centres on separate tools for each part of the business. The provider has more than 20 years in child care, and the ERP brings attendance, inspections, calendars, parent communication and reports into one vertical SaaS product that other centres can use too.",
    industry: "education",
    tag: "Cloud ERP",
    services: ["cloud-computing", "software-product-engineering"],
    tech: [".NET", "Ext JS", "Cloud ERP", "Multi-tenant SaaS", "Android and iOS apps"],
    image: "education",
    client: "US day-care provider",
    region: "United States",
    year: 2017,
    metrics: [
      { value: "350+", label: "screens designed" },
      { value: "1", label: "platform for every centre" },
      { value: "Cloud", label: "ERP, no local installs" },
    ],
    challenge: {
      text: "Running several child-care centres meant juggling records across disconnected tools, with no single view for head office.",
      points: [
        "Separate tools for each part of centre operations",
        "No shared view across centres",
        "Manual work to keep records in step",
        "A 350-page specification to turn into more than 350 screens",
      ],
    },
    solution: {
      text: "We designed and built a cloud ERP shaped around how child-care centres actually work.",
      points: [
        "Portals for the director, teachers and parents",
        "Attendance, inspections, a dynamic calendar and real-time reports",
        "Android and iOS apps alongside the web application",
        "Multi-tenant design ready for more centres",
      ],
    },
    results: {
      text: "Centres work from one system, and head office sees all of them in one place.",
      points: [
        "One source of records across centres",
        "New centres added without new installations",
        "A product the provider can grow with",
      ],
    },
    expertLabel: "Talk to a cloud engineer",
  },
  // [CONFIRM] measured result: organisations using the platform; delivery date against GDPR's 25 May 2018 start; backend and cloud stack.
  {
    slug: "gdpr-compliance-platform",
    title: "GDPR compliance tracking platform",
    headline: "A multi-tenant GDPR compliance platform for tracking, audits and breach reports",
    seo: {
      title: "GDPR compliance management platform",
      description:
        "Case study: Helios Solutions built a multi-tenant cloud platform for an Irish firm to track GDPR requests, map data assets, audit compliance and log breaches.",
    },
    answer: {
      q: "What GDPR compliance platform did Helios Solutions build?",
      a: "Helios Solutions built a multi-tenant cloud platform in Angular for an Irish company offering GDPR services, delivered as the regulation was about to take effect. Organisations use it to track GDPR requests, map data assets, record breaches from report to resolution and keep an audit trail of every change, so they can show their compliance status on demand.",
    },
    summary:
      "Helios Solutions built a multi-tenant GDPR compliance platform with breach tracking and a full audit trail, so organisations can prove compliance on demand.",
    intro:
      "Helios Solutions built a multi-tenant web platform for an Irish company as GDPR came into force, when organisations needed a way to show they were compliant, not just say it. The platform tracks compliance work, records breaches and keeps a full audit trail.",
    industry: "professional-services",
    tag: "Web platform",
    services: ["web-application-development", "enterprise-solutions", "digital-transformation"],
    tech: ["Angular", "Web application", "Multi-tenant SaaS", "Audit trail", "Role-based access"],
    image: "paperwork",
    client: "Irish GDPR services company",
    region: "Ireland",
    year: 2018,
    metrics: [
      { value: "Multi-tenant", label: "one platform for many organisations" },
      { value: "Full", label: "audit trail of compliance actions" },
      { value: "Built in", label: "breach tracking" },
    ],
    challenge: {
      text: "GDPR compliance was being tracked in documents and spreadsheets, which made it hard to prove what had been done and when.",
      points: [
        "No central record of compliance tasks",
        "Breaches logged inconsistently",
        "Audits required pulling evidence together by hand",
        "A short delivery window before GDPR took effect",
      ],
    },
    solution: {
      text: "A web platform where each organisation tracks its compliance work, with every action recorded.",
      points: [
        "Multi-tenant architecture with separated client data",
        "GDPR request tracking and data asset mapping",
        "Breach tracking from report to resolution",
        "Audit trail on every change",
        "Role-based access for teams and auditors",
      ],
    },
    results: {
      text: "Organisations can show their compliance status and history on demand.",
      points: [
        "Compliance evidence in one place",
        "Breaches recorded consistently",
        "Audits prepared from the platform, not from scratch",
      ],
    },
    expertLabel: "Talk to a web platform lead",
  },
  // [CONFIRM] measured result: actual page-load time against the 2-second target, conversion or mobile-order change, customised orders.
  {
    slug: "drinkware-3d-customiser",
    title: "3D product customiser for a US drinkware brand",
    headline: "A 3D product customiser rebuilt from Flash in HTML5, with 360° rotation and fast page loads",
    seo: {
      title: "3D product customiser for drinkware",
      description:
        "Case study: Helios Solutions rebuilt a US drinkware brand's Flash product customiser in HTML5 with 360° rotation on Demandware, for B2B and retail buyers.",
    },
    answer: {
      q: "How did Helios Solutions rebuild a Flash product customiser in HTML5?",
      a: "Helios Solutions rebuilt the Flash-based product customiser of a US drinkware brand that sells through B2B e-commerce and retail. The new HTML5 and CSS3 customiser runs on Demandware (now Salesforce Commerce Cloud): shoppers design tumblers and rotate them 360° on desktop or mobile, built to a page-load target of under 2 seconds, with no Flash dependency.",
    },
    summary:
      "Helios Solutions rebuilt a US drinkware brand's Flash customiser in HTML5 with 360° rotation, so shoppers can now design products in any browser, including on mobile.",
    intro:
      "Helios Solutions rebuilt the Flash-based product customiser of a US drinkware brand that sells through B2B e-commerce and retail, as browsers were dropping Flash. The new HTML5 customiser on Demandware (Salesforce Commerce Cloud) offers 360° product rotation and was built to a page-load target of under 2 seconds.",
    industry: "retail",
    tag: "Configurator",
    services: ["ecommerce-platform", "web-application-development"],
    tech: ["Demandware (Salesforce Commerce Cloud)", "HTML5", "CSS3", "JavaScript", ".NET", "360° rotation"],
    image: "retail-store",
    client: "US drinkware brand",
    region: "United States",
    year: 2015,
    metrics: [
      { value: "360°", label: "product rotation" },
      { value: "< 2 s", label: "page-load target" },
      { value: "HTML5", label: "replaces Flash" },
    ],
    challenge: {
      text: "The customiser was the heart of the store, and it ran on Flash. As browsers removed Flash support, shoppers were losing the ability to design products.",
      points: [
        "Customiser built on end-of-life Flash",
        "Did not work on mobile browsers",
        "Heavy pages slowed the buying journey",
      ],
    },
    solution: {
      text: "We rebuilt the customiser in HTML5 and treated page speed as a requirement from the start.",
      points: [
        "HTML5 configurator that runs in every modern browser",
        "360° rotation to view the design from every side",
        "Page-load target of under 2 seconds",
        "Works on desktop and mobile",
      ],
    },
    results: {
      text: "Shoppers design products in any browser, including on their phones, without plug-ins.",
      points: [
        "No dependency on Flash",
        "Customising works on mobile",
        "Fast pages built to a clear performance target",
      ],
    },
    expertLabel: "Talk to an e-commerce engineer",
  },
  // [CONFIRM] measured result: conversion and cart-abandonment change before and after the Magento migration; delivery time in weeks.
  // [CONFIRM] this story now carries the facts of the live "Maximizing ecommerce revenue through webshop optimization" case
  //   (Irish digital agency, Irish equestrian retailer, CashFlows, Exchequer); check the agency allows naming country and sector.
  {
    slug: "webshop-optimisation",
    title: "Webshop optimisation for a white-label agency partner",
    headline: "White-label webshop optimisation and Magento migration under an agency partner's brand",
    seo: {
      title: "White-label Magento webshop optimisation",
      description:
        "Case study: as white-label partner to an Irish agency, Helios Solutions moved an equestrian retailer from a custom CMS to Magento with CashFlows and Exchequer.",
    },
    answer: {
      q: "How does Helios Solutions optimise webshops as a white-label agency partner?",
      a: "Helios Solutions works as the white-label delivery partner of an Irish digital agency. For one of Ireland's largest equestrian supplies stores, the team migrated the webshop from a custom CMS to Magento on a tight deadline, moved product data by CSV, integrated the CashFlows payment gateway and Exchequer accounting, and streamlined checkout, all under the agency's brand.",
    },
    summary:
      "Helios Solutions moved an Irish equestrian retailer's webshop to Magento under an agency partner's brand, giving the agency more capacity without a larger team.",
    intro:
      "Helios Solutions works as the white-label partner of an Irish digital agency that wanted more engineering capacity without building a larger team. We optimise webshops for its clients under the agency's own brand, including a migration from a custom CMS to Magento for one of Ireland's largest equestrian supplies stores.",
    industry: "retail",
    tag: "Agency partnership",
    services: ["ecommerce-platform", "talent-on-demand"],
    tech: ["Magento", "CashFlows payment gateway", "Exchequer accounting", "Web performance", "Analytics"],
    image: "laptop-charts",
    client: "Irish digital agency",
    region: "Ireland",
    year: 2019,
    metrics: [
      { value: "White-label", label: "delivery under the agency's brand" },
      { value: "Magento", label: "migration from a custom CMS" },
      { value: "Ongoing", label: "partnership across client webshops" },
    ],
    challenge: {
      text: "The agency had more webshop work than its in-house team could take on, and its clients expected one point of contact.",
      points: [
        "Demand for webshop work beyond in-house capacity",
        "Clients needed to see the agency, not a subcontractor",
        "A custom-CMS webshop to move to Magento before an event launch",
        "Revenue depended on how well each shop performed",
      ],
    },
    solution: {
      text: "A team that works inside the agency's process and delivers under its name.",
      points: [
        "White-label delivery with the agency as client contact",
        "Custom CMS to Magento migration with CSV data import",
        "CashFlows payment gateway and Exchequer accounting integration",
        "Streamlined checkout and mobile-first releases",
      ],
    },
    results: {
      text: "The agency takes on more webshop work without hiring, and its clients get a consistent service.",
      points: [
        "More capacity without a larger in-house team",
        "One brand in front of every client",
        "Webshops improved for revenue, not just looks",
      ],
    },
    expertLabel: "Talk to a partnership lead",
  },
  // [CONFIRM] measured result: artisans onboarded, orders or gross sales; payment gateways used; whether the platform is live.
  {
    slug: "artisan-marketplace",
    title: "E-commerce platform for local artisans",
    headline: "An online marketplace that gives local Swiss artisans one place to sell",
    seo: {
      title: "Artisan marketplace web and mobile apps",
      description:
        "Case study: Helios Solutions built a Symfony web and mobile marketplace for a Swiss trader where farmers, bakers and brewers register and sell artisan goods.",
    },
    answer: {
      q: "What online marketplace did Helios Solutions build for Swiss artisans?",
      a: "Helios Solutions built a multi-vendor marketplace for a Swiss artisan speciality goods trader. Farmers, bakers, butchers, brewers and distillers register and sell through web and mobile apps built with PHP, Symfony and MySQL, with customer, artisan and admin roles, several payment gateways and social sharing, so local makers reach buyers online without running their own shops.",
    },
    summary:
      "Helios Solutions built a Swiss multi-vendor marketplace where local artisans now sell online without each running their own shop.",
    intro:
      "Helios Solutions built an e-commerce platform for a Swiss artisan speciality goods trader that wanted to bring local makers online without asking each of them to run a shop. Farmers, bakers, butchers, brewers and distillers list and sell their work in one place, on the web and on mobile.",
    industry: "retail",
    tag: "Marketplace",
    services: ["ecommerce-platform", "web-application-development"],
    tech: ["PHP", "Symfony", "MySQL", "Multi-vendor marketplace", "Android and iOS apps"],
    image: "open-shop",
    client: "Swiss artisan goods trader",
    region: "Switzerland",
    year: 2017,
    metrics: [
      { value: "Multi-vendor", label: "marketplace for local makers" },
      { value: "1", label: "storefront for many artisans" },
    ],
    challenge: {
      text: "Small makers rarely have the time or budget for their own online shop, so their work stayed offline.",
      points: [
        "Artisans without their own e-commerce",
        "Buyers had no single place to find local work",
        "Sellers needed simple tools to manage listings",
      ],
    },
    solution: {
      text: "A multi-vendor marketplace with seller tools and a single storefront for buyers.",
      points: [
        "Customer, artisan and admin roles with their own dashboards",
        "One storefront and checkout with several payment gateways",
        "Web and mobile apps, with sharing to WhatsApp, Facebook and Instagram",
        "Platform run centrally by the marketplace",
      ],
    },
    results: {
      text: "Artisans sell online without running their own shops, and buyers find local work in one place.",
      points: [
        "Local makers reach buyers online",
        "Simple listing tools for sellers",
        "One marketplace to operate and grow",
      ],
    },
    expertLabel: "Talk to an e-commerce engineer",
  },
  // [CONFIRM] measured result: policies sold per month, revenue change, dealer-count growth; the client's country.
  {
    slug: "car-insurance-platform",
    title: "Car-insurance platform for 150 dealers and 200 agents",
    headline: "A car insurance platform rebuilt as SaaS for 150 dealers and 200 call-centre agents",
    seo: {
      title: "Car insurance SaaS platform rebuild",
      description:
        "Case study: Helios Solutions rebuilt a European broker's car insurance booking platform as .NET SaaS, used by 150 car dealers and 200 call-centre agents.",
    },
    answer: {
      q: "How did Helios Solutions rebuild a car insurance platform for 150 dealers?",
      a: "Helios Solutions rebuilt the car insurance booking platform of a European broker, backed by a large European insurer, as SaaS on .NET, C# and MySQL. Its 150 car dealers and 200 call-centre agents now quote from one system, with automatic premium calculation, vehicle data pulled from the SAMS vehicle-registration API and a mobile app.",
    },
    summary:
      "Helios Solutions rebuilt a car insurance platform as SaaS with automatic premium calculation, so 150 dealers and 200 agents now quote from one system.",
    intro:
      "Helios Solutions rebuilt the platform of a European car insurance broker that sells policies through 150 dealers and 200 call-centre agents. The new SaaS platform adds automatic premium calculation, vehicle-registry API integration and a mobile app.",
    industry: "insurance",
    tag: "SaaS",
    services: ["enterprise-solutions", "web-application-development", "mobile-app-development"],
    tech: [".NET", "C#", "MySQL", "SaaS", "Vehicle-registry API", "Premium calculation engine", "Mobile app"],
    image: "driving",
    client: "European car insurance broker",
    region: "Europe",
    year: 2016,
    metrics: [
      { value: "150", label: "dealers on the platform" },
      { value: "200", label: "call-centre agents" },
      { value: "Auto", label: "premium calculation" },
    ],
    challenge: {
      text: "Dealers and agents quoted policies in an older system, keying in vehicle details and working out premiums with too many manual steps.",
      points: [
        "Vehicle details entered by hand for each quote",
        "Premiums calculated with manual steps",
        "Dealers and call centre on different workflows",
      ],
    },
    solution: {
      text: "We rebuilt the platform as SaaS and connected it to the vehicle registry so quotes start from accurate data.",
      points: [
        "Automatic premium calculation",
        "SAMS vehicle-registration API integration",
        "Shared platform for dealers and call-centre agents",
        "Mobile app as part of the platform",
      ],
    },
    results: {
      text: "Dealers and agents quote from the same system, with vehicle data pulled in automatically.",
      points: [
        "150 dealers and 200 agents on one platform",
        "Fewer manual steps per quote",
        "Consistent premiums across sales channels",
      ],
    },
    expertLabel: "Talk to an insurance platform lead",
  },
  // [CONFIRM] measured result: patients monitored; the client's country.
  // [CONFIRM] device connectivity (the live page names no protocol, so "Bluetooth" was removed from the stack) and the
  //   health-data standards followed (GDPR, MDR, HL7/FHIR if used).
  {
    slug: "health-telemonitoring-app",
    title: "Health telemonitoring app for a European provider",
    headline: "An IoT health telemonitoring app that brings home medical-device readings to care teams",
    seo: {
      title: "IoT health telemonitoring app",
      description:
        "Case study: Helios Solutions built an IoT telemonitoring app for a European health provider that reads glucometers and BP monitors and sends medication alerts.",
    },
    answer: {
      q: "What telemonitoring app did Helios Solutions build for a healthcare provider?",
      a: "Helios Solutions built an IoT remote patient monitoring app for a European healthcare provider caring for people with chronic degenerative diseases. The Android and iOS app reads glucometers, heart-rate and blood-pressure monitors and scales, sends medication reminders, offers video calls with care staff and raises SOS alerts when vital signs change, so care teams follow patients between visits.",
    },
    summary:
      "Helios Solutions built an IoT telemonitoring app that sends home device readings to care teams and raises SOS alerts, so changes are caught between visits.",
    intro:
      "Helios Solutions built an IoT telemonitoring app for a European healthcare provider that wanted to follow patients with chronic conditions at home between visits. The remote patient monitoring app collects glucometer, blood-pressure and scale readings, reminds patients about medication and raises an SOS alert when vital signs change.",
    industry: "healthcare",
    tag: "IoT",
    services: ["internet-of-things", "mobile-app-development"],
    tech: ["iOS (Swift)", "Android (Java)", "Medical device integration", "Video calling"],
    image: "doctor-phone",
    client: "European healthcare provider",
    region: "Europe",
    year: 2019,
    flagship: true,
    metrics: [
      { value: "3", label: "device types: glucometer, BP monitor, scale" },
      { value: "SOS", label: "alerts on changes in vital signs" },
      { value: "Video", label: "calls between patient and carer" },
    ],
    challenge: {
      text: "Care teams only saw a patient's readings at appointments, so changes between visits went unnoticed.",
      points: [
        "Readings recorded on paper or not at all",
        "No alert when vital signs changed",
        "Missed medication hard to spot",
        "Patients had to travel for routine check-ins",
      ],
    },
    solution: {
      text: "A mobile app that connects to home medical devices and sends readings to the care team.",
      points: [
        "Glucometer, blood-pressure monitor and scale integration",
        "Medication reminders and alerts",
        "SOS alerts triggered by changes in vital signs",
        "Video calls with care staff",
      ],
    },
    results: {
      text: "Care teams follow patients between visits and are alerted when something changes.",
      points: [
        "Home readings collected automatically",
        "Earlier warning of changes in a patient's condition",
        "Routine check-ins by video instead of travel",
      ],
    },
    expertLabel: "Talk to a healthcare lead",
  },
  // [CONFIRM] measured result: patients, clinicians or hospitals onboarded; compliance standard followed; the client's country.
  // [CONFIRM] the live page says the vault was built on Ethereum (blockchain) with Angular. Add "Ethereum" to the stack and copy
  //   if Helios wants blockchain named; the target query in the audit is "blockchain patient data sharing platform".
  {
    slug: "patient-health-data-vault",
    title: "Patient-controlled health data vault",
    headline: "A health data vault where patients decide which clinicians see their records, and for how long",
    seo: {
      title: "Patient health data sharing platform",
      description:
        "Case study: Helios Solutions built a health data vault for a European digital-health company where patients give clinicians time-limited access to records.",
    },
    answer: {
      q: "How did Helios Solutions let patients control who sees their health records?",
      a: "Helios Solutions built a health data vault with an Angular front end for a European digital-health company. Records sit in one central store instead of separate provider databases. Patients grant each clinician access for a set period, access expires automatically, patients are notified whenever their records are opened or shared, and every access is logged.",
    },
    summary:
      "Helios Solutions built a health data vault where patients grant clinicians time-bound access, giving patients full control over who sees their records.",
    intro:
      "Helios Solutions built a health data vault for a European digital-health company, because patients' records were spread across providers and patients rarely controlled who saw them. Patients grant clinicians time-bound access and are notified when their data is used, an approach that fits the European Health Data Space.",
    industry: "healthcare",
    tag: "Data",
    services: ["software-product-engineering", "web-application-development"],
    tech: ["Angular", "Web application", "Consent management", "Access control", "Notifications"],
    image: "circuit-screen",
    client: "European digital-health company",
    region: "Europe",
    year: 2018,
    metrics: [
      { value: "Time-bound", label: "clinician access to records" },
      { value: "Patient", label: "controls who sees their data" },
      { value: "Notified", label: "each time access is granted or used" },
    ],
    challenge: {
      text: "Sharing records between providers usually happens without the patient seeing it, and access once given is rarely taken back.",
      points: [
        "Records held in separate provider systems",
        "No patient control over who has access",
        "Access granted with no end date",
      ],
    },
    solution: {
      text: "A vault where the patient holds the keys: access is granted per clinician, for a set period, with notifications.",
      points: [
        "Patient-granted access per clinician",
        "Access that expires automatically",
        "Notifications when records are opened or shared",
        "Registration for doctors and hospitals",
        "Audit log of every access",
      ],
    },
    results: {
      text: "Patients see and control who uses their health data, and clinicians get the records they need for the time they need them.",
      points: [
        "Consent that is explicit and time-limited",
        "Full visibility of access for patients",
        "Architecture aligned with EHDS interoperability goals",
      ],
    },
    expertLabel: "Talk to a healthcare lead",
  },
  // [CONFIRM] measured result: bookings per month, practitioners listed; the third-party health encyclopedia API and pharmacy partner, if they may be named.
  {
    slug: "doctor-search-platform",
    title: "Doctor search and appointment platform",
    headline: "A doctor search and appointment booking platform built on a directory of 370,000+ institutions",
    seo: {
      title: "Doctor appointment booking platform",
      description:
        "Case study: Helios Solutions built a doctor search and booking platform and pharmacy webshop for a German directory of 370,000+ medical and social institutions.",
    },
    answer: {
      q: "What doctor booking platform did Helios Solutions build in Germany?",
      a: "Helios Solutions built a doctor search and appointment booking platform in CodeIgniter for a German address and information provider with data on more than 370,000 medical and social institutions. People filter by location, type and reviews, book visits online, order prescribed medicines from a pharmacy webshop and browse job openings that doctors publish, all in one place.",
    },
    summary:
      "Helios Solutions built a German doctor search and booking platform over 370,000+ institutions, so people now find a doctor and book a visit in one place.",
    intro:
      "Helios Solutions built the platform that lets people search a German healthcare directory of more than 370,000 medical and social institutions and book appointments online. The platform also includes a pharmacy webshop for prescribed medicines and job openings published by doctors.",
    industry: "healthcare",
    tag: "Platform",
    services: ["web-application-development"],
    tech: ["CodeIgniter (PHP)", "jQuery", "Search", "Appointment booking"],
    image: "surgeons",
    client: "German healthcare directory",
    region: "Germany",
    year: 2016,
    metrics: [
      { value: "370,000+", label: "medical and social institutions listed" },
      { value: "Online", label: "appointment booking" },
    ],
    challenge: {
      text: "With hundreds of thousands of listings, finding the right doctor or service and then booking a visit had to be quick and reliable.",
      points: [
        "A very large directory to search",
        "Listings of many institution types",
        "Booking handled outside the directory",
      ],
    },
    solution: {
      text: "A web platform that combines directory search with appointment booking.",
      points: [
        "Search across 370,000+ institutions, filtered by location, type and reviews",
        "Online appointment booking from the listing",
        "Pharmacy webshop for prescribed medicines",
        "Job openings and training published by doctors",
      ],
    },
    results: {
      text: "People find the right institution and book a visit in one place.",
      points: [
        "Search and booking in a single journey",
        "A directory that scales to hundreds of thousands of listings",
        "Booking available straight from each listing",
      ],
    },
    expertLabel: "Talk to a healthcare lead",
  },
];
