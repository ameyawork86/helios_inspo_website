import type { GlobeTestimonial } from "@/components/ui/testimonial-globe";

// Company facts taken from the wireframe set. Every figure here is flagged [verify] in the
// wireframes and must be checked against the group facts sheet before launch.

/**
 * Management team. People, teams, portraits (public/team/) and LinkedIn profiles follow the live
 * heliossolutions.co/management-team/ page (December 2026). The live page has no titles; the
 * founders keep "Founder & partner" from the wireframe (to confirm, README).
 */
export type Person = { id: string; name: string; title?: string; location: string; team: string; image: string; linkedin: string };

export const people: Person[] = [
  { id: "jigar-shah", name: "Jigar Shah", title: "Founder & partner", location: "India", team: "Founders & partners", image: "/team/jigar-shah.jpg", linkedin: "https://in.linkedin.com/in/jigar-shah-4899834" },
  { id: "erwin-peter", name: "Erwin Peter", title: "Founder & partner", location: "Zurich, Switzerland", team: "Founders & partners", image: "/team/erwin-peter.jpg", linkedin: "https://www.linkedin.com/in/erwin-peter/" },
  { id: "julio-salgado", name: "Julio Salgado", title: "Founder & partner", location: "Lausanne, Switzerland", team: "Founders & partners", image: "/team/julio-salgado.jpg", linkedin: "https://www.linkedin.com/in/juliocsalgado/" },
  { id: "jose-estrella", name: "Jose Estrella", title: "Founder & partner", location: "Seattle, United States", team: "Founders & partners", image: "/team/jose-estrella.jpg", linkedin: "https://www.linkedin.com/in/jose-estrella-a89a9854/" },
  { id: "ben-van-hooff", name: "Ben van Hooff", title: "Founder & partner", location: "South Holland, Netherlands", team: "Founders & partners", image: "/team/ben-van-hooff.png", linkedin: "https://www.linkedin.com/in/ben-van-hooff/" },
  { id: "jashit-kandhari", name: "Jashit Kandhari", location: "India", team: "Growth engine", image: "/team/jashit-kandhari.jpg", linkedin: "https://www.linkedin.com/in/jashitkandhari/" },
  { id: "rahil-solanki", name: "Rahil Solanki", location: "India", team: "Growth engine", image: "/team/rahil-solanki.jpg", linkedin: "https://www.linkedin.com/in/raahil-s-2a7294144/" },
  { id: "rishi-mehta", name: "Rishi Mehta", location: "India", team: "Client success and delivery", image: "/team/rishi-mehta.jpg", linkedin: "https://www.linkedin.com/in/rishimmehta/" },
  { id: "zaver-vaghasiya", name: "Zaver Vaghasiya", location: "India", team: "Client success and delivery", image: "/team/zaver-vaghasiya.jpg", linkedin: "https://www.linkedin.com/in/vzaver/" },
  { id: "hemal-patel", name: "Hemal Patel", location: "India", team: "Client success and delivery", image: "/team/hemal-patel.jpg", linkedin: "https://www.linkedin.com/in/hemalhpatel0110/" },
  { id: "khushboo-dalal", name: "Khushboo Dalal", location: "India", team: "Client success and delivery", image: "/team/khushboo-dalal.jpg", linkedin: "https://www.linkedin.com/in/khushbu-dalal-00b93b1b/" },
  { id: "kavya-rupera", name: "Kavya Rupera", location: "India", team: "Employee success", image: "/team/kavya-rupera.jpg", linkedin: "https://www.linkedin.com/in/kavya-rupera/" },
];

export const teams = ["Founders & partners", "Growth engine", "Client success and delivery", "Employee success"] as const;

export const initials = (name: string) =>
  name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export type Office = { country: string; label?: string; lines: string[]; phones: string[]; email?: string; tz: string; mapQuery?: string };

export const offices: Office[] = [
  { country: "Switzerland", lines: ["Route du Village 4", "1066 Epalinges"], phones: ["+41 21 652 5956", "+41 56 640 11 05"], tz: "Europe/Zurich", mapQuery: "Route du Village 4, 1066 Epalinges" },
  { country: "Sweden", label: "Nordic team", lines: [], phones: ["+46 101 388 857"], email: "sweden@heliossolutions.co", tz: "Europe/Stockholm" },
  { country: "India", label: "Delivery centre", lines: ["802 Iscon Atria 2, Gotri Road", "Vadodara 390021, Gujarat"], phones: ["+91 98797 17763"], email: "info@heliossolutions.co", tz: "Asia/Kolkata", mapQuery: "Iscon Atria 2, Gotri Road, Vadodara" },
  { country: "Netherlands", label: "Helios Benelux", lines: [], phones: ["+31 65 180 8713"], email: "info@heliosbenelux.nl", tz: "Europe/Amsterdam" },
];



/**
 * Where the group works from, for the office globe on the home page. Ordered east to west
 * so autoplay turns the globe the way it spins. Cities follow the group facts sheet
 * (December 2026): Tampere for Nordic Helios, Nieuwegein for Helios Benelux.
 */
export const groupOffices: GlobeTestimonial[] = [
  {
    id: "vadodara",
    name: "Helios Solutions",
    role: "Headquarters and delivery centre",
    quote: "Where the group started in 2006. Engineering teams here design, build and run software, data and AI work for every brand.",
    city: "Vadodara",
    country: "IN",
    lat: 22.31,
    lng: 73.18,
    image: "/brand/marks/helios.png",
    imageFit: "logo",
    tone: 1,
  },
  {
    id: "sweden",
    name: "Nordic Helios",
    role: "Nordic office",
    quote: "Dedicated remote teams, AI and tech consulting for companies in Finland, Sweden, Norway and Denmark, with a Nordic contact in Sweden.",
    city: "Tampere",
    country: "FI",
    lat: 61.5,
    lng: 23.76,
    image: "/brand/marks/nordic.png",
    imageFit: "logo",
    tone: 2,
  },
  {
    id: "epalinges",
    name: "Swiss Helios",
    role: "Swiss office",
    quote: "Client leads for Swiss companies, and home of SwissHelios: websites, online booking, CRM and AI integration for SMEs.",
    city: "Épalinges",
    country: "CH",
    lat: 46.55,
    lng: 6.68,
    image: "/brand/marks/swisshelios.png",
    imageFit: "logo",
    tone: 3,
  },
  {
    id: "netherlands",
    name: "Helios Benelux",
    role: "Joint venture, since 2022",
    quote: "Hybrid IT teams for the Netherlands, Belgium and Luxembourg: a local lead in the Netherlands and a dedicated team in India. Dutch, English, French and German.",
    city: "Nieuwegein",
    country: "NL",
    lat: 52.03,
    lng: 5.09,
    image: "/brand/marks/benelux.png",
    imageFit: "logo",
    tone: 4,
  },
  {
    id: "seattle",
    name: "Marici",
    role: "Endorsed sister brand",
    quote: "Remote-first software development and product studio for US and global buyers, working from Seattle.",
    city: "Seattle",
    country: "US",
    lat: 47.61,
    lng: -122.33,
    image: "/brand/marks/marici.png",
    imageFit: "logo",
    tone: 5,
  },
];

export const milestones = [
  { year: "2006", text: "Jigar Shah founds Helios Solutions in Vadodara, India, as an IT consulting and outsourcing company." },
  { year: "2008", text: "First European clients, in the Netherlands." },
  { year: "2010–11", text: "A strong front-end and UX team; first clients in Switzerland and Germany; 50+ people." },
  { year: "2014", text: "The team grows past 100 people." },
  { year: "2016", text: "Partnership with Marici in Seattle." },
  { year: "2018", text: "First products launched; 200+ people." },
  { year: "2022", text: "Helios Benelux set up in the Netherlands as a joint venture with a local partner." },
  { year: "Today", text: "Nordic Helios, SOL BI and an AI-first focus across the group." },
];

export const companyStats = [
  { value: "2006", label: "founded in Vadodara" },
  { value: "200+", label: "people across the group" },
  { value: "12", label: "countries served" },
  { value: "400+", label: "projects delivered" },
];
