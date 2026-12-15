// Company facts taken from the wireframe set. Every figure here is flagged [verify] in the
// wireframes and must be checked against the group facts sheet before launch.

export type Person = { name: string; title?: string; location: string; team: string };

export const people: Person[] = [
  { name: "Jigar Shah", title: "Founder & partner", location: "India", team: "Founders & partners" },
  { name: "Erwin Peter", title: "Founder & partner", location: "Zurich, Switzerland", team: "Founders & partners" },
  { name: "Julio Salgado", title: "Founder & partner", location: "Lausanne, Switzerland", team: "Founders & partners" },
  { name: "Jose Estrella", title: "Founder & partner", location: "Seattle, United States", team: "Founders & partners" },
  { name: "Ben van Hooff", title: "Founder & partner", location: "South Holland, Netherlands", team: "Founders & partners" },
  { name: "Supriya Naidu", location: "India", team: "Growth engine" },
  { name: "Rishi Mehta", location: "India", team: "Client success and delivery" },
  { name: "Zaver Vaghasiya", location: "India", team: "Client success and delivery" },
  { name: "Hemal Patel", location: "India", team: "Client success and delivery" },
  { name: "Ankit Patel", location: "India", team: "Client success and delivery" },
  { name: "Khushboo Dalal", location: "India", team: "Client success and delivery" },
  { name: "Kavya Rupera", location: "India", team: "Employee success" },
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

export const milestones = [
  { year: "2006", text: "Jigar Shah founds Helios Solutions in Vadodara, India, as an IT consulting and outsourcing company." },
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
  { value: "400+", label: "client success stories" },
];
