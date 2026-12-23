// Language versions of the group homepage and contact page (language switch).
// English stays at the root. Each language gets /<code>/ and a localized contact path.
// Copy: file 06 of the December 2026 content pack, plus the AI services block. Every
// language version needs a native review before launch.
import type { Faq } from "./types";

export type LocaleCode = "nl" | "fr" | "de" | "fi" | "sv" | "nb" | "da";

/** Language menu order and native names. English is the root site. */
export const languageMenu: { code: "en" | LocaleCode; name: string; hreflang: string }[] = [
  { code: "en", name: "English", hreflang: "en" },
  { code: "nl", name: "Nederlands", hreflang: "nl" },
  { code: "fr", name: "Français", hreflang: "fr" },
  { code: "de", name: "Deutsch", hreflang: "de" },
  { code: "fi", name: "Suomi", hreflang: "fi" },
  { code: "sv", name: "Svenska", hreflang: "sv" },
  { code: "nb", name: "Norsk", hreflang: "nb" },
  { code: "da", name: "Dansk", hreflang: "da" },
];

type Contact = { label: string; lines: string[]; phone?: string; email?: string; site?: { label: string; href: string } };

export type LocalePage = {
  code: LocaleCode;
  /** Path of the localized contact page, with trailing slash. */
  contactPath: string;
  seo: { title: string; description: string };
  h1: string;
  intro: string;
  cta: { primary: string; secondary: string };
  answer: { q: string; a: string; facts: { label: string; value: string }[] };
  why: { title: string; text: string };
  services: { title: string; items: string[] };
  ai: { eyebrow: string; title: string; intro: string; items: { title: string; text: string }[]; link: string };
  faqTitle: string;
  faqs: Faq[];
  regional: { title: string; text: string; links: { label: string; href: string }[] };
  englishNote: string;
  contact: {
    seo: { title: string; description: string };
    h1: string;
    lead: string;
    formTitle: string;
    formText: string;
    formButton: string;
    contactsTitle: string;
    contacts: Contact[];
    homeLabel: string;
  };
};

const hq = (label: string): Contact => ({
  label,
  lines: ["802 Iscon Atria 2, Gotri Road", "Vadodara 390021, Gujarat, India"],
  phone: "+91 98797 17763",
  email: "info@heliossolutions.co",
});
const benelux = (label: string, href = "https://heliosbenelux.nl/"): Contact => ({
  label,
  lines: ["Nieuwegein, Nederland"],
  phone: "+31 65 180 8713",
  email: "info@heliosbenelux.nl",
  site: { label: "heliosbenelux.nl", href },
});
const swiss = (label: string): Contact => ({
  label,
  lines: ["Route du Village 4", "1066 Epalinges"],
  phone: "+41 21 652 5956",
  site: { label: "swisshelios.com", href: "https://swisshelios.com/" },
});
const nordic = (label: string, lines: string[], href: string): Contact => ({
  label,
  lines,
  phone: "+46 101 388 857",
  email: "sweden@heliossolutions.co",
  site: { label: "nordichelios.com", href },
});

export const localePages: Record<LocaleCode, LocalePage> = {
  nl: {
    code: "nl",
    contactPath: "/nl/contact/",
    seo: {
      title: "Helios Solutions | Softwareontwikkeling en AI uit India",
      description: "Software, AI en eigen ontwikkelteams uit India, aangestuurd door een tech lead in jouw regio. Sinds 2008 voor Nederlandse klanten. Start binnen 3 weken.",
    },
    h1: "Software en AI uit India, met regie dicht bij huis",
    intro:
      "Helios Solutions bouwt software, AI-toepassingen en vaste ontwikkelteams voor bedrijven in Europa en Noord-Amerika. We zijn in 2006 opgericht in Vadodara, India, en werken sinds 2008 voor Nederlandse klanten. Een tech lead die jouw taal spreekt, stuurt het team aan. Onze 200+ engineers en specialisten bouwen.",
    cta: { primary: "Plan een gesprek", secondary: "Bekijk onze projecten" },
    answer: {
      q: "Wat doet Helios Solutions?",
      a: "Helios Solutions is een softwarebedrijf, opgericht in 2006 in Vadodara, India. Met 200+ engineers en specialisten bouwt het maatwerksoftware, data-oplossingen en AI voor bedrijven in Europa en Noord-Amerika: van AI-advies en AI-integratie tot offshore ontwikkelteams. Nederlandse klanten werken met Helios Benelux in Nieuwegein.",
      facts: [
        { label: "Opgericht", value: "2006, Vadodara, India" },
        { label: "Europese klanten", value: "Sinds 2008" },
        { label: "Team", value: "200+ engineers en specialisten" },
        { label: "Start", value: "Binnen 3 weken" },
      ],
    },
    why: {
      title: "Waarom Helios",
      text: "Uitbesteden loopt zelden mis op code. Het loopt mis op communicatie, cultuur en eigenaarschap. Daarom zetten we sinds 2008 Europese projectleiders tussen klant en team. Jij kiest de engineers zelf, en je tekent bij een Helios-bedrijf in je eigen regio.",
    },
    services: {
      title: "Wat we doen",
      items: ["AI-ontwikkeling en advies", "Offshore ontwikkelcentrum", "Teamuitbreiding", "Productontwikkeling", "Cloud en DevOps", "Data en analytics", "Testen en kwaliteit"],
    },
    ai: {
      eyebrow: "AI-diensten",
      title: "AI die echt werk doet in jouw bedrijf",
      intro: "Onze AI-consultants zoeken eerst waar AI iets oplevert. Daarna koppelen we AI aan je bestaande systemen of bouwen we een oplossing op maat.",
      items: [
        { title: "AI-audit", text: "We bekijken je processen, data, beveiliging en huidige AI-tools. Je krijgt een lijst met kansen, risico's en kosten." },
        { title: "AI-integratie", text: "We koppelen AI aan je CRM, ERP, helpdesk en documenten, met je bestaande toegangsrechten." },
        { title: "AI in je bestaande software", text: "Slim zoeken, samenvattingen, gegevens uit documenten halen en een assistent in je eigen app. Zonder alles opnieuw te bouwen." },
        { title: "AI-oplossingen op maat", text: "Assistenten die antwoorden uit je eigen documenten (RAG), machine learning en beeldherkenning." },
        { title: "AI-agents", text: "Agents die taken uitvoeren via tools die jij goedkeurt. Een mens keurt belangrijke acties goed." },
      ],
      link: "Meer over AI-advies (Engels)",
    },
    faqTitle: "Veelgestelde vragen",
    faqs: [
      {
        q: "Wat is een offshore ontwikkelcentrum?",
        a: "Een offshore ontwikkelcentrum is een vast ontwikkelteam in een ander land dat alleen voor jouw bedrijf werkt. Bij Helios werkt het team vanuit Vadodara, India. Een tech lead in jouw regio stuurt het aan, en je tekent bij een Helios-bedrijf dicht bij huis.",
      },
      {
        q: "Wat levert een AI-audit op?",
        a: "Een AI-audit van Helios Solutions brengt in kaart waar AI tijd of geld bespaart en wat daarvoor nodig is. Je krijgt een rapport met de beste toepassingen, de risico's onder de AVG en de EU AI-verordening, en een plan met kosten en planning.",
      },
      {
        q: "Hoe snel kan een team starten?",
        a: "Een team van Helios Solutions kan binnen 3 weken starten. Je spreekt de engineers vooraf zelf en kiest wie in je team komt. Het team werkt in jouw tools en sprints.",
      },
    ],
    regional: {
      title: "Helios bij jou in de buurt",
      text: "Zit je in Nederland, België of Luxemburg? Helios Benelux in Nieuwegein helpt je verder, in het Nederlands, Frans, Duits of Engels.",
      links: [{ label: "Naar heliosbenelux.nl", href: "https://heliosbenelux.nl/" }],
    },
    englishNote: "De rest van deze website is in het Engels.",
    contact: {
      seo: {
        title: "Contact | Helios Solutions",
        description: "Neem contact op met Helios Solutions of Helios Benelux in Nieuwegein. Bel, mail of plan een gesprek over software, AI of een eigen ontwikkelteam.",
      },
      h1: "Contact met Helios",
      lead: "Vertel ons wat je wilt bouwen. We reageren binnen één werkdag.",
      formTitle: "Liever een formulier?",
      formText: "Ons contactformulier is in het Engels. Je mag het gewoon in het Nederlands invullen.",
      formButton: "Naar het contactformulier",
      contactsTitle: "Bel of mail ons",
      contacts: [benelux("Helios Benelux (Nederland, België, Luxemburg)"), hq("Helios Solutions, hoofdkantoor en ontwikkelcentrum")],
      homeLabel: "Terug naar de startpagina",
    },
  },

  fr: {
    code: "fr",
    contactPath: "/fr/contact/",
    seo: {
      title: "Helios Solutions | Développement logiciel et IA depuis l'Inde",
      description: "Logiciels, IA et équipes dédiées en Inde, pilotés par un responsable technique proche de vous. Clients européens depuis 2008. Démarrage en 3 semaines.",
    },
    h1: "Logiciels et IA conçus en Inde, pilotés à l'européenne",
    intro:
      "Helios Solutions développe des logiciels, des systèmes d'IA et des équipes de développement dédiées pour les entreprises d'Europe et d'Amérique du Nord. Fondée en 2006 à Vadodara, en Inde, l'entreprise travaille pour des clients européens depuis 2008. Un responsable technique qui parle votre langue pilote votre projet. Nos 200+ ingénieurs et spécialistes le réalisent.",
    cta: { primary: "Planifier un appel", secondary: "Voir nos réalisations" },
    answer: {
      q: "Que fait Helios Solutions ?",
      a: "Helios Solutions est une société de développement logiciel fondée en 2006 à Vadodara, en Inde. Ses 200+ ingénieurs et spécialistes créent des logiciels sur mesure, des solutions de données et d'IA pour les entreprises d'Europe et d'Amérique du Nord : conseil et intégration IA, centres de développement offshore et équipes dédiées.",
      facts: [
        { label: "Fondée", value: "2006, Vadodara, Inde" },
        { label: "Clients européens", value: "Depuis 2008" },
        { label: "Équipe", value: "200+ ingénieurs et spécialistes" },
        { label: "Démarrage", value: "En 3 semaines" },
      ],
    },
    why: {
      title: "Pourquoi Helios",
      text: "Un projet externalisé échoue rarement à cause du code. Il échoue sur la communication, la culture et la responsabilité. Depuis 2008, des chefs de projet européens font le lien entre nos clients et nos équipes. Vous choisissez vous-même les ingénieurs et vous signez avec une société Helios de votre région.",
    },
    services: {
      title: "Nos services",
      items: ["Développement et conseil en IA", "Centre de développement offshore", "Renfort d'équipe", "Ingénierie de produits logiciels", "Cloud et DevOps", "Données et analyse", "Tests et qualité"],
    },
    ai: {
      eyebrow: "Services d'IA",
      title: "Une IA qui fait un vrai travail dans votre entreprise",
      intro: "Nos consultants en IA identifient d'abord où l'IA est rentable. Ensuite, nous l'intégrons à vos systèmes existants ou nous créons une solution sur mesure.",
      items: [
        { title: "Audit IA", text: "Nous analysons vos processus, vos données, votre sécurité et vos outils d'IA actuels. Vous recevez une liste de cas d'usage, de risques et de coûts." },
        { title: "Intégration de l'IA", text: "Nous connectons l'IA à votre CRM, votre ERP, votre service client et vos documents, avec vos droits d'accès existants." },
        { title: "L'IA dans vos logiciels existants", text: "Recherche intelligente, résumés, extraction de données et assistant intégré à votre application. Sans tout reconstruire." },
        { title: "Solutions d'IA sur mesure", text: "Assistants qui répondent à partir de vos propres documents (RAG), apprentissage automatique et vision par ordinateur." },
        { title: "Agents IA", text: "Des agents qui accomplissent des tâches avec les outils que vous approuvez. Une personne valide les actions importantes." },
      ],
      link: "En savoir plus sur le conseil en IA (en anglais)",
    },
    faqTitle: "Questions fréquentes",
    faqs: [
      {
        q: "Qu'est-ce qu'un centre de développement offshore ?",
        a: "Un centre de développement offshore est une équipe dédiée, dans un autre pays, qui travaille uniquement pour votre entreprise. Chez Helios, l'équipe travaille depuis Vadodara, en Inde. Un responsable technique de votre région la pilote et vous signez avec une société Helios proche de vous.",
      },
      {
        q: "Que contient un audit IA ?",
        a: "Un audit IA de Helios Solutions montre où l'IA fait gagner du temps ou de l'argent et ce qu'il faut pour y arriver. Vous recevez un rapport avec les meilleurs cas d'usage, les risques au regard du RGPD et du règlement européen sur l'IA, et un plan avec coûts et délais.",
      },
      {
        q: "En combien de temps une équipe peut-elle démarrer ?",
        a: "Une équipe Helios Solutions peut démarrer en 3 semaines. Vous rencontrez les ingénieurs à l'avance et choisissez qui rejoint votre équipe. L'équipe travaille dans vos outils et vos sprints.",
      },
    ],
    regional: {
      title: "Helios près de chez vous",
      text: "En Belgique ou au Luxembourg ? Helios Benelux vous accompagne en français. En Suisse ? Swiss Helios à Epalinges.",
      links: [
        { label: "Helios Benelux", href: "https://heliosbenelux.nl/fr" },
        { label: "Swiss Helios", href: "https://swisshelios.com/" },
      ],
    },
    englishNote: "Le reste de ce site est en anglais.",
    contact: {
      seo: {
        title: "Contact | Helios Solutions",
        description: "Contactez Helios Solutions, Helios Benelux ou Swiss Helios. Appelez, écrivez-nous ou planifiez un appel sur vos logiciels, l'IA ou une équipe dédiée.",
      },
      h1: "Contacter Helios",
      lead: "Dites-nous ce que vous voulez construire. Nous répondons sous un jour ouvré.",
      formTitle: "Vous préférez un formulaire ?",
      formText: "Notre formulaire de contact est en anglais. Vous pouvez le remplir en français.",
      formButton: "Ouvrir le formulaire",
      contactsTitle: "Appelez-nous ou écrivez-nous",
      contacts: [
        benelux("Helios Benelux (Belgique, Luxembourg, Pays-Bas)", "https://heliosbenelux.nl/fr"),
        swiss("Swiss Helios (Suisse)"),
        hq("Helios Solutions, siège et centre de développement"),
      ],
      homeLabel: "Retour à l'accueil",
    },
  },

  de: {
    code: "de",
    contactPath: "/de/kontakt/",
    seo: {
      title: "Helios Solutions | Softwareentwicklung und KI aus Indien",
      description: "Software, KI und dedizierte Entwicklerteams aus Indien, geführt von einem technischen Leiter in Ihrer Region. Seit 2008 für Kunden in Europa. Start in 3 Wochen.",
    },
    h1: "Software und KI aus Indien, europäisch geführt",
    intro:
      "Helios Solutions entwickelt Software, KI-Systeme und dedizierte Entwicklerteams für Unternehmen in Europa und Nordamerika. Gegründet 2006 in Vadodara, Indien, arbeiten wir seit 2008 für europäische Kunden und seit 2011 für Unternehmen in der Schweiz und in Deutschland. Ein technischer Leiter, der Ihre Sprache spricht, führt Ihr Projekt. Unsere über 200 Ingenieure und Spezialisten setzen es um.",
    cta: { primary: "Gespräch vereinbaren", secondary: "Unsere Projekte" },
    answer: {
      q: "Was macht Helios Solutions?",
      a: "Helios Solutions ist ein Softwareunternehmen, 2006 in Vadodara, Indien, gegründet. Über 200 Ingenieure und Spezialisten entwickeln Individualsoftware, Datenlösungen und KI für Unternehmen in Europa und Nordamerika: von KI-Beratung und KI-Integration bis zu Offshore-Entwicklungszentren. Kunden in der Schweiz betreut Swiss Helios in Epalinges.",
      facts: [
        { label: "Gegründet", value: "2006, Vadodara, Indien" },
        { label: "Kunden in Europa", value: "Seit 2008" },
        { label: "Team", value: "200+ Ingenieure und Spezialisten" },
        { label: "Start", value: "In 3 Wochen" },
      ],
    },
    why: {
      title: "Warum Helios",
      text: "Outsourcing scheitert selten am Code. Es scheitert an Kommunikation, Kultur und Verantwortung. Deshalb stehen bei uns seit 2008 europäische Projektleiter zwischen Kunde und Team. Sie wählen die Entwickler selbst aus und schließen den Vertrag mit einer Helios-Gesellschaft in Ihrer Region.",
    },
    services: {
      title: "Unsere Leistungen",
      items: ["KI-Entwicklung und Beratung", "Offshore-Entwicklungszentrum", "Teamverstärkung", "Software-Produktentwicklung", "Cloud und DevOps", "Daten und Analytics", "Qualitätssicherung und Tests"],
    },
    ai: {
      eyebrow: "KI-Leistungen",
      title: "KI, die in Ihrem Unternehmen echte Arbeit leistet",
      intro: "Unsere KI-Berater klären zuerst, wo sich KI lohnt. Dann binden wir KI an Ihre bestehenden Systeme an oder entwickeln eine eigene Lösung.",
      items: [
        { title: "KI-Audit", text: "Wir prüfen Prozesse, Daten, Sicherheit und Ihre heutigen KI-Werkzeuge. Sie erhalten eine Liste mit Anwendungsfällen, Risiken und Kosten." },
        { title: "KI-Integration", text: "Wir verbinden KI mit CRM, ERP, Helpdesk und Dokumenten, mit Ihren bestehenden Zugriffsrechten." },
        { title: "KI in Ihrer bestehenden Software", text: "Intelligente Suche, Zusammenfassungen, Datenauslese aus Dokumenten und ein Assistent in Ihrer App. Ohne Neuentwicklung." },
        { title: "Individuelle KI-Lösungen", text: "Assistenten, die aus Ihren eigenen Dokumenten antworten (RAG), maschinelles Lernen und Bilderkennung." },
        { title: "KI-Agenten", text: "Agenten, die Aufgaben über freigegebene Werkzeuge erledigen. Wichtige Aktionen bestätigt ein Mensch." },
      ],
      link: "Mehr zur KI-Beratung (Englisch)",
    },
    faqTitle: "Häufige Fragen",
    faqs: [
      {
        q: "Was ist ein Offshore-Entwicklungszentrum?",
        a: "Ein Offshore-Entwicklungszentrum ist ein festes Entwicklerteam in einem anderen Land, das nur für Ihr Unternehmen arbeitet. Bei Helios arbeitet das Team in Vadodara, Indien. Ein technischer Leiter in Ihrer Region führt es, und Sie schließen den Vertrag mit einer Helios-Gesellschaft in Ihrer Nähe.",
      },
      {
        q: "Was bringt ein KI-Audit?",
        a: "Ein KI-Audit von Helios Solutions zeigt, wo KI Zeit oder Geld spart und was dafür nötig ist. Sie erhalten einen Bericht mit den besten Anwendungsfällen, den Risiken nach DSGVO und EU-KI-Verordnung und einen Plan mit Kosten und Zeitrahmen.",
      },
      {
        q: "Wie schnell kann ein Team starten?",
        a: "Ein Team von Helios Solutions kann in 3 Wochen starten. Sie lernen die Ingenieure vorher kennen und entscheiden, wer in Ihr Team kommt. Das Team arbeitet in Ihren Werkzeugen und Sprints.",
      },
    ],
    regional: {
      title: "Helios in Ihrer Nähe",
      text: "In der Schweiz? Swiss Helios in Epalinges ist für Sie da. In Luxemburg? Helios Benelux berät Sie auf Deutsch.",
      links: [
        { label: "Swiss Helios", href: "https://swisshelios.com/" },
        { label: "Helios Benelux", href: "https://heliosbenelux.nl/de" },
      ],
    },
    englishNote: "Der Rest dieser Website ist auf Englisch.",
    contact: {
      seo: {
        title: "Kontakt | Helios Solutions",
        description: "Kontaktieren Sie Helios Solutions, Swiss Helios oder Helios Benelux. Rufen Sie an, schreiben Sie uns oder vereinbaren Sie ein Gespräch über Software und KI.",
      },
      h1: "Kontakt zu Helios",
      lead: "Erzählen Sie uns, was Sie bauen möchten. Wir antworten innerhalb eines Arbeitstages.",
      formTitle: "Lieber per Formular?",
      formText: "Unser Kontaktformular ist auf Englisch. Sie können es auf Deutsch ausfüllen.",
      formButton: "Zum Kontaktformular",
      contactsTitle: "Rufen Sie an oder schreiben Sie uns",
      contacts: [
        swiss("Swiss Helios (Schweiz)"),
        benelux("Helios Benelux (Niederlande, Belgien, Luxemburg)", "https://heliosbenelux.nl/de"),
        hq("Helios Solutions, Hauptsitz und Entwicklungszentrum"),
      ],
      homeLabel: "Zur Startseite",
    },
  },

  fi: {
    code: "fi",
    contactPath: "/fi/yhteystiedot/",
    seo: {
      title: "Helios Solutions | Ohjelmistokehitys ja tekoäly Intiasta",
      description: "Ohjelmistot, tekoäly ja omat kehitystiimit Intiasta, pohjoismaisen teknisen vetäjän johdolla. Eurooppalaisia asiakkaita vuodesta 2008. Aloitus 3 viikossa.",
    },
    h1: "Ohjelmistot ja tekoäly Intiasta, pohjoismaisella johdolla",
    intro:
      "Helios Solutions rakentaa ohjelmistoja, tekoälyratkaisuja ja omia kehitystiimejä yrityksille Euroopassa ja Pohjois-Amerikassa. Yritys perustettiin vuonna 2006 Vadodarassa, Intiassa, ja se on palvellut eurooppalaisia asiakkaita vuodesta 2008. Projektiasi johtaa tekninen vetäjä, joka puhuu kieltäsi. Yli 200 insinööriämme ja asiantuntijaamme toteuttaa sen.",
    cta: { primary: "Varaa keskustelu", secondary: "Katso projektimme" },
    answer: {
      q: "Mitä Helios Solutions tekee?",
      a: "Helios Solutions on vuonna 2006 Vadodarassa, Intiassa, perustettu ohjelmistoyritys. Sen yli 200 insinööriä ja asiantuntijaa rakentaa räätälöityjä ohjelmistoja, dataratkaisuja ja tekoälyä yrityksille Euroopassa ja Pohjois-Amerikassa: tekoälykonsultoinnista ja tekoälyn integroinnista offshore-kehitystiimeihin. Pohjoismaissa asiakkaita palvelee Nordic Helios Tampereelta.",
      facts: [
        { label: "Perustettu", value: "2006, Vadodara, Intia" },
        { label: "Eurooppalaisia asiakkaita", value: "Vuodesta 2008" },
        { label: "Tiimi", value: "Yli 200 insinööriä ja asiantuntijaa" },
        { label: "Aloitus", value: "3 viikossa" },
      ],
    },
    why: {
      title: "Miksi Helios",
      text: "Ulkoistus epäonnistuu harvoin koodin takia. Se epäonnistuu viestinnän, kulttuurin ja vastuun takia. Siksi asiakkaan ja tiimin välissä on meillä aina paikallinen vetäjä. Valitset insinöörit itse.",
    },
    services: {
      title: "Palvelumme",
      items: ["Tekoälyn kehitys ja konsultointi", "Offshore-kehityskeskus", "Tiimin vahvistaminen", "Ohjelmistotuotekehitys", "Pilvi ja DevOps", "Data ja analytiikka", "Testaus ja laadunvarmistus"],
    },
    ai: {
      eyebrow: "Tekoälypalvelut",
      title: "Tekoälyä, joka tekee oikeaa työtä yrityksessäsi",
      intro: "Tekoälykonsulttimme selvittävät ensin, missä tekoäly kannattaa. Sen jälkeen liitämme tekoälyn nykyisiin järjestelmiisi tai rakennamme räätälöidyn ratkaisun.",
      items: [
        { title: "Tekoälyauditointi", text: "Käymme läpi prosessit, datan, tietoturvan ja nykyiset tekoälytyökalut. Saat listan käyttökohteista, riskeistä ja kustannuksista." },
        { title: "Tekoälyn integrointi", text: "Liitämme tekoälyn CRM-, ERP- ja asiakaspalvelujärjestelmiin sekä dokumentteihin, nykyisin käyttöoikeuksin." },
        { title: "Tekoälyä nykyiseen ohjelmistoon", text: "Älykäs haku, tiivistelmät, tietojen poiminta dokumenteista ja avustaja omaan sovellukseesi. Ilman uudelleenrakentamista." },
        { title: "Räätälöidyt tekoälyratkaisut", text: "Avustajat, jotka vastaavat omien dokumenttiesi pohjalta (RAG), koneoppiminen ja konenäkö." },
        { title: "Tekoälyagentit", text: "Agentit, jotka hoitavat tehtäviä hyväksymilläsi työkaluilla. Ihminen hyväksyy tärkeät toimet." },
      ],
      link: "Lisää tekoälykonsultoinnista (englanniksi)",
    },
    faqTitle: "Usein kysyttyä",
    faqs: [
      {
        q: "Mikä on offshore-kehityskeskus?",
        a: "Offshore-kehityskeskus on toisessa maassa toimiva oma kehitystiimi, joka työskentelee vain sinun yrityksellesi. Heliosilla tiimi työskentelee Vadodarassa, Intiassa. Sitä johtaa tekninen vetäjä omalla alueellasi, ja sopimuksen teet lähelläsi toimivan Helios-yhtiön kanssa.",
      },
      {
        q: "Mitä tekoälyauditointi sisältää?",
        a: "Helios Solutionsin tekoälyauditointi näyttää, missä tekoäly säästää aikaa tai rahaa ja mitä se vaatii. Saat raportin parhaista käyttökohteista, riskeistä GDPR:n ja EU:n tekoälysäädöksen kannalta sekä suunnitelman kustannuksineen ja aikatauluineen.",
      },
      {
        q: "Kuinka nopeasti tiimi voi aloittaa?",
        a: "Helios Solutionsin tiimi voi aloittaa 3 viikossa. Tapaat insinöörit etukäteen ja päätät itse, ketkä tulevat tiimiisi. Tiimi työskentelee sinun työkaluissasi ja sprinteissäsi.",
      },
    ],
    regional: {
      title: "Helios lähelläsi",
      text: "Suomessa tai muualla Pohjoismaissa? Nordic Helios Tampereella auttaa.",
      links: [{ label: "nordichelios.com", href: "https://nordichelios.com/fi/" }],
    },
    englishNote: "Muu osa sivustosta on englanniksi.",
    contact: {
      seo: {
        title: "Yhteystiedot | Helios Solutions",
        description: "Ota yhteyttä Helios Solutionsiin tai Nordic Heliokseen Tampereella. Soita, lähetä sähköpostia tai varaa keskustelu ohjelmistoista ja tekoälystä.",
      },
      h1: "Ota yhteyttä Heliokseen",
      lead: "Kerro, mitä haluat rakentaa. Vastaamme yhden työpäivän kuluessa.",
      formTitle: "Haluatko käyttää lomaketta?",
      formText: "Yhteydenottolomakkeemme on englanniksi. Voit täyttää sen suomeksi.",
      formButton: "Avaa lomake",
      contactsTitle: "Soita tai kirjoita",
      contacts: [nordic("Nordic Helios (Suomi, Ruotsi, Norja, Tanska)", ["Tampere, Suomi"], "https://nordichelios.com/fi/"), hq("Helios Solutions, pääkonttori ja kehityskeskus")],
      homeLabel: "Takaisin etusivulle",
    },
  },

  sv: {
    code: "sv",
    contactPath: "/sv/kontakt/",
    seo: {
      title: "Helios Solutions | Mjukvaruutveckling och AI från Indien",
      description: "Mjukvara, AI och dedikerade utvecklingsteam från Indien, ledda av en teknisk ansvarig i Norden. Europeiska kunder sedan 2008. Start inom 3 veckor.",
    },
    h1: "Mjukvara och AI från Indien, med nordisk ledning",
    intro:
      "Helios Solutions bygger mjukvara, AI-lösningar och dedikerade utvecklingsteam för företag i Europa och Nordamerika. Företaget grundades 2006 i Vadodara, Indien, och har arbetat med europeiska kunder sedan 2008. En teknisk ansvarig som talar ditt språk leder projektet. Våra över 200 ingenjörer och specialister bygger.",
    cta: { primary: "Boka ett samtal", secondary: "Se våra projekt" },
    answer: {
      q: "Vad gör Helios Solutions?",
      a: "Helios Solutions är ett mjukvaruföretag som grundades 2006 i Vadodara, Indien. Över 200 ingenjörer och specialister bygger skräddarsydd mjukvara, datalösningar och AI för företag i Europa och Nordamerika: från AI-rådgivning och AI-integration till offshore-utvecklingsteam. I Norden möter kunderna Nordic Helios i Tammerfors.",
      facts: [
        { label: "Grundat", value: "2006, Vadodara, Indien" },
        { label: "Europeiska kunder", value: "Sedan 2008" },
        { label: "Team", value: "Över 200 ingenjörer och specialister" },
        { label: "Start", value: "Inom 3 veckor" },
      ],
    },
    why: {
      title: "Varför Helios",
      text: "Outsourcing misslyckas sällan på grund av koden. Det misslyckas på kommunikation, kultur och ansvar. Därför står det alltid en lokal ledare mellan dig och teamet. Du väljer ingenjörerna själv.",
    },
    services: {
      title: "Det här gör vi",
      items: ["AI-utveckling och rådgivning", "Offshore-utvecklingscenter", "Teamförstärkning", "Produktutveckling", "Moln och DevOps", "Data och analys", "Test och kvalitet"],
    },
    ai: {
      eyebrow: "AI-tjänster",
      title: "AI som gör verklig nytta i ditt företag",
      intro: "Våra AI-konsulter tar först reda på var AI lönar sig. Sedan kopplar vi AI till dina befintliga system eller bygger en egen lösning.",
      items: [
        { title: "AI-revision", text: "Vi går igenom processer, data, säkerhet och dina nuvarande AI-verktyg. Du får en lista med användningsfall, risker och kostnader." },
        { title: "AI-integration", text: "Vi kopplar AI till CRM, affärssystem, kundtjänst och dokument, med dina befintliga behörigheter." },
        { title: "AI i din befintliga mjukvara", text: "Smart sökning, sammanfattningar, datautläsning ur dokument och en assistent i din app. Utan att bygga om allt." },
        { title: "Skräddarsydda AI-lösningar", text: "Assistenter som svarar utifrån dina egna dokument (RAG), maskininlärning och bildigenkänning." },
        { title: "AI-agenter", text: "Agenter som utför uppgifter med verktyg du godkänner. En människa godkänner viktiga åtgärder." },
      ],
      link: "Mer om AI-rådgivning (på engelska)",
    },
    faqTitle: "Vanliga frågor",
    faqs: [
      {
        q: "Vad är ett offshore-utvecklingscenter?",
        a: "Ett offshore-utvecklingscenter är ett eget utvecklingsteam i ett annat land som bara arbetar för ditt företag. Hos Helios arbetar teamet i Vadodara, Indien. En teknisk ansvarig i din region leder det, och du tecknar avtal med ett Helios-bolag nära dig.",
      },
      {
        q: "Vad ger en AI-revision?",
        a: "En AI-revision från Helios Solutions visar var AI sparar tid eller pengar och vad som krävs. Du får en rapport med de bästa användningsfallen, riskerna enligt GDPR och EU:s AI-förordning och en plan med kostnader och tidsplan.",
      },
      {
        q: "Hur snabbt kan ett team komma i gång?",
        a: "Ett team från Helios Solutions kan starta inom 3 veckor. Du träffar ingenjörerna i förväg och väljer själv vilka som ingår i ditt team. Teamet arbetar i dina verktyg och sprintar.",
      },
    ],
    regional: {
      title: "Helios nära dig",
      text: "I Sverige eller övriga Norden? Nordic Helios hjälper dig.",
      links: [{ label: "nordichelios.com", href: "https://nordichelios.com/sv/" }],
    },
    englishNote: "Resten av webbplatsen är på engelska.",
    contact: {
      seo: {
        title: "Kontakt | Helios Solutions",
        description: "Kontakta Helios Solutions eller Nordic Helios. Ring, mejla eller boka ett samtal om mjukvara, AI eller ett eget utvecklingsteam.",
      },
      h1: "Kontakta Helios",
      lead: "Berätta vad du vill bygga. Vi svarar inom en arbetsdag.",
      formTitle: "Hellre ett formulär?",
      formText: "Vårt kontaktformulär är på engelska. Du kan fylla i det på svenska.",
      formButton: "Till kontaktformuläret",
      contactsTitle: "Ring eller mejla oss",
      contacts: [nordic("Nordic Helios (Sverige, Finland, Norge, Danmark)", ["Tammerfors, Finland"], "https://nordichelios.com/sv/"), hq("Helios Solutions, huvudkontor och utvecklingscenter")],
      homeLabel: "Till startsidan",
    },
  },

  nb: {
    code: "nb",
    contactPath: "/nb/kontakt/",
    seo: {
      title: "Helios Solutions | Programvareutvikling og AI fra India",
      description: "Programvare, AI og dedikerte utviklingsteam fra India, ledet av en teknisk ansvarlig i Norden. Norske kunder siden 2012. Teamet kan starte innen 3 uker.",
    },
    h1: "Programvare og AI fra India, med nordisk ledelse",
    intro:
      "Helios Solutions bygger programvare, AI-løsninger og dedikerte utviklingsteam for bedrifter i Europa og Nord-Amerika. Selskapet ble grunnlagt i 2006 i Vadodara i India, har hatt europeiske kunder siden 2008 og norske kunder siden 2012. En teknisk ansvarlig som snakker ditt språk leder prosjektet. Våre over 200 ingeniører og spesialister bygger.",
    cta: { primary: "Book en samtale", secondary: "Se prosjektene våre" },
    answer: {
      q: "Hva gjør Helios Solutions?",
      a: "Helios Solutions er et programvareselskap grunnlagt i 2006 i Vadodara i India. Over 200 ingeniører og spesialister bygger skreddersydd programvare, dataløsninger og AI for bedrifter i Europa og Nord-Amerika: fra AI-rådgivning og AI-integrasjon til offshore utviklingsteam. I Norden møter kundene Nordic Helios i Tammerfors.",
      facts: [
        { label: "Grunnlagt", value: "2006, Vadodara, India" },
        { label: "Europeiske kunder", value: "Siden 2008" },
        { label: "Team", value: "Over 200 ingeniører og spesialister" },
        { label: "Oppstart", value: "Innen 3 uker" },
      ],
    },
    why: {
      title: "Hvorfor Helios",
      text: "Utkontraktering går sjelden galt på grunn av koden. Det går galt på kommunikasjon, kultur og ansvar. Derfor står det alltid en lokal leder mellom deg og teamet. Du velger ingeniørene selv.",
    },
    services: {
      title: "Dette gjør vi",
      items: ["AI-utvikling og rådgivning", "Offshore utviklingssenter", "Teamforsterkning", "Produktutvikling", "Sky og DevOps", "Data og analyse", "Testing og kvalitet"],
    },
    ai: {
      eyebrow: "AI-tjenester",
      title: "AI som gjør ekte arbeid i bedriften din",
      intro: "AI-konsulentene våre finner først ut hvor AI lønner seg. Deretter kobler vi AI til systemene du allerede har, eller bygger en egen løsning.",
      items: [
        { title: "AI-revisjon", text: "Vi går gjennom prosesser, data, sikkerhet og AI-verktøyene du bruker i dag. Du får en liste med bruksområder, risikoer og kostnader." },
        { title: "AI-integrasjon", text: "Vi kobler AI til CRM, ERP, kundeservice og dokumenter, med tilgangsrettighetene du allerede har." },
        { title: "AI i programvaren du har", text: "Smart søk, sammendrag, uthenting av data fra dokumenter og en assistent i appen din. Uten å bygge alt på nytt." },
        { title: "Skreddersydde AI-løsninger", text: "Assistenter som svarer ut fra dine egne dokumenter (RAG), maskinlæring og bildegjenkjenning." },
        { title: "AI-agenter", text: "Agenter som utfører oppgaver med verktøy du godkjenner. Et menneske godkjenner viktige handlinger." },
      ],
      link: "Mer om AI-rådgivning (på engelsk)",
    },
    faqTitle: "Vanlige spørsmål",
    faqs: [
      {
        q: "Hva er et offshore utviklingssenter?",
        a: "Et offshore utviklingssenter er et fast utviklingsteam i et annet land som bare jobber for din bedrift. Hos Helios jobber teamet i Vadodara i India. En teknisk ansvarlig i din region leder det, og du signerer avtale med et Helios-selskap nær deg.",
      },
      {
        q: "Hva gir en AI-revisjon?",
        a: "En AI-revisjon fra Helios Solutions viser hvor AI sparer tid eller penger, og hva som skal til. Du får en rapport med de beste bruksområdene, risikoene etter GDPR og EUs AI-forordning, og en plan med kostnader og tidsplan.",
      },
      {
        q: "Hvor raskt kan et team starte?",
        a: "Et team fra Helios Solutions kan starte innen 3 uker. Du møter ingeniørene på forhånd og velger selv hvem som blir med i teamet. Teamet jobber i dine verktøy og sprinter.",
      },
    ],
    regional: {
      title: "Helios nær deg",
      text: "I Norge eller resten av Norden? Nordic Helios hjelper deg.",
      links: [{ label: "nordichelios.com", href: "https://nordichelios.com/nb/" }],
    },
    englishNote: "Resten av nettstedet er på engelsk.",
    contact: {
      seo: {
        title: "Kontakt | Helios Solutions",
        description: "Kontakt Helios Solutions eller Nordic Helios. Ring, send e-post eller book en samtale om programvare, AI eller et eget utviklingsteam.",
      },
      h1: "Kontakt Helios",
      lead: "Fortell oss hva du vil bygge. Vi svarer innen én arbeidsdag.",
      formTitle: "Vil du heller bruke et skjema?",
      formText: "Kontaktskjemaet vårt er på engelsk. Du kan fylle det ut på norsk.",
      formButton: "Til kontaktskjemaet",
      contactsTitle: "Ring eller skriv til oss",
      contacts: [nordic("Nordic Helios (Norge, Sverige, Finland, Danmark)", ["Tammerfors, Finland"], "https://nordichelios.com/nb/"), hq("Helios Solutions, hovedkontor og utviklingssenter")],
      homeLabel: "Til forsiden",
    },
  },

  da: {
    code: "da",
    contactPath: "/da/kontakt/",
    seo: {
      title: "Helios Solutions | Softwareudvikling og AI fra Indien",
      description: "Software, AI og dedikerede udviklingsteams fra Indien, ledet af en teknisk ansvarlig i Norden. Europæiske kunder siden 2008. Teamet kan starte på 3 uger.",
    },
    h1: "Software og AI fra Indien, med nordisk ledelse",
    intro:
      "Helios Solutions bygger software, AI-løsninger og dedikerede udviklingsteams til virksomheder i Europa og Nordamerika. Virksomheden blev grundlagt i 2006 i Vadodara i Indien og har arbejdet for europæiske kunder siden 2008. En teknisk ansvarlig, der taler dit sprog, leder projektet. Vores over 200 ingeniører og specialister bygger.",
    cta: { primary: "Book en samtale", secondary: "Se vores projekter" },
    answer: {
      q: "Hvad laver Helios Solutions?",
      a: "Helios Solutions er en softwarevirksomhed grundlagt i 2006 i Vadodara i Indien. Over 200 ingeniører og specialister bygger skræddersyet software, dataløsninger og AI til virksomheder i Europa og Nordamerika: fra AI-rådgivning og AI-integration til offshore-udviklingsteams. I Norden møder kunderne Nordic Helios i Tampere.",
      facts: [
        { label: "Grundlagt", value: "2006, Vadodara, Indien" },
        { label: "Europæiske kunder", value: "Siden 2008" },
        { label: "Team", value: "Over 200 ingeniører og specialister" },
        { label: "Opstart", value: "På 3 uger" },
      ],
    },
    why: {
      title: "Hvorfor Helios",
      text: "Outsourcing går sjældent galt på grund af koden. Det går galt på kommunikation, kultur og ansvar. Derfor står der altid en lokal leder mellem dig og teamet. Du vælger selv ingeniørerne.",
    },
    services: {
      title: "Det gør vi",
      items: ["AI-udvikling og rådgivning", "Offshore-udviklingscenter", "Teamforstærkning", "Produktudvikling", "Cloud og DevOps", "Data og analyse", "Test og kvalitet"],
    },
    ai: {
      eyebrow: "AI-ydelser",
      title: "AI, der gør rigtigt arbejde i din virksomhed",
      intro: "Vores AI-konsulenter finder først ud af, hvor AI kan betale sig. Derefter kobler vi AI på dine eksisterende systemer eller bygger en løsning til dig.",
      items: [
        { title: "AI-audit", text: "Vi gennemgår processer, data, sikkerhed og de AI-værktøjer, du bruger i dag. Du får en liste med anvendelser, risici og omkostninger." },
        { title: "AI-integration", text: "Vi kobler AI på CRM, ERP, kundeservice og dokumenter, med de adgangsrettigheder, du allerede har." },
        { title: "AI i din eksisterende software", text: "Smart søgning, resuméer, udtræk af data fra dokumenter og en assistent i din app. Uden at bygge alt om." },
        { title: "Skræddersyede AI-løsninger", text: "Assistenter, der svarer ud fra dine egne dokumenter (RAG), maskinlæring og billedgenkendelse." },
        { title: "AI-agenter", text: "Agenter, der udfører opgaver med værktøjer, du godkender. Et menneske godkender vigtige handlinger." },
      ],
      link: "Mere om AI-rådgivning (på engelsk)",
    },
    faqTitle: "Ofte stillede spørgsmål",
    faqs: [
      {
        q: "Hvad er et offshore-udviklingscenter?",
        a: "Et offshore-udviklingscenter er et fast udviklingsteam i et andet land, der kun arbejder for din virksomhed. Hos Helios arbejder teamet i Vadodara i Indien. En teknisk ansvarlig i din region leder det, og du skriver kontrakt med et Helios-selskab tæt på dig.",
      },
      {
        q: "Hvad får vi ud af en AI-audit?",
        a: "En AI-audit fra Helios Solutions viser, hvor AI sparer tid eller penge, og hvad det kræver. Du får en rapport med de bedste anvendelser, risiciene efter GDPR og EU's AI-forordning og en plan med omkostninger og tidsplan.",
      },
      {
        q: "Hvor hurtigt kan et team starte?",
        a: "Et team fra Helios Solutions kan starte på 3 uger. Du møder ingeniørerne på forhånd og vælger selv, hvem der kommer på dit team. Teamet arbejder i dine værktøjer og sprints.",
      },
    ],
    regional: {
      title: "Helios tæt på dig",
      text: "I Danmark eller resten af Norden? Nordic Helios hjælper dig.",
      links: [{ label: "nordichelios.com", href: "https://nordichelios.com/da/" }],
    },
    englishNote: "Resten af hjemmesiden er på engelsk.",
    contact: {
      seo: {
        title: "Kontakt | Helios Solutions",
        description: "Kontakt Helios Solutions eller Nordic Helios. Ring, skriv eller book en samtale om software, AI eller et dedikeret udviklingsteam.",
      },
      h1: "Kontakt Helios",
      lead: "Fortæl os, hvad du vil bygge. Vi svarer inden for én arbejdsdag.",
      formTitle: "Hellere en formular?",
      formText: "Vores kontaktformular er på engelsk. Du kan udfylde den på dansk.",
      formButton: "Til kontaktformularen",
      contactsTitle: "Ring eller skriv til os",
      contacts: [nordic("Nordic Helios (Danmark, Sverige, Norge, Finland)", ["Tampere, Finland"], "https://nordichelios.com/da/"), hq("Helios Solutions, hovedkontor og udviklingscenter")],
      homeLabel: "Til forsiden",
    },
  },
};

export const localeCodes = Object.keys(localePages) as LocaleCode[];

/** hreflang alternates for the homepage (English root plus every language home). */
export const homeAlternates: Record<string, string> = {
  en: "/",
  ...Object.fromEntries(localeCodes.map((c) => [c, `/${c}/`])),
  "x-default": "/",
};

/** hreflang alternates for the contact page. */
export const contactAlternates: Record<string, string> = {
  en: "/connect-with-us/",
  ...Object.fromEntries(localeCodes.map((c) => [c, localePages[c].contactPath])),
  "x-default": "/connect-with-us/",
};

/** Where the language menu sends a visitor: the same page in the other language, else that language's home. */
export function languageHref(pathname: string, target: "en" | LocaleCode): string {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const isContact = path === "/connect-with-us/" || localeCodes.some((c) => localePages[c].contactPath === path);
  if (isContact) return target === "en" ? "/connect-with-us/" : localePages[target].contactPath;
  return target === "en" ? "/" : `/${target}/`;
}

/** The language of a path ("en" for everything outside the language folders). */
export function languageOf(pathname: string): "en" | LocaleCode {
  const first = pathname.split("/")[1] as LocaleCode;
  return localeCodes.includes(first) ? first : "en";
}
