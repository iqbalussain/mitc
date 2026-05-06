import { Building2, HardHat, Truck, Wrench, type LucideIcon } from "lucide-react";

export type Service = { icon: LucideIcon; title: string; desc: string; points: string[] };

export const services: Service[] = [
  {
    icon: Building2,
    title: "Construction Services",
    desc: "End-to-end construction across residential, commercial, and infrastructure projects with uncompromising quality.",
    points: ["Civil & structural works", "Finishing & MEP coordination", "Project management", "Health & safety compliance"],
  },
  {
    icon: HardHat,
    title: "Labour Supply",
    desc: "Skilled and unskilled workforce supplied on demand — from individual specialists to full project crews.",
    points: ["Skilled tradesmen", "General laborers", "Long-term & short-term", "Visa & accommodation handled"],
  },
  {
    icon: Truck,
    title: "Equipment Support",
    desc: "Reliable construction machinery and operators for any project size, scheduled to your timeline.",
    points: ["Heavy machinery", "Certified operators", "Maintenance included", "Flexible rental terms"],
  },
  {
    icon: Wrench,
    title: "Maintenance Services",
    desc: "Preventive and reactive maintenance to keep your facilities running efficiently and safely.",
    points: ["Facility maintenance", "Electrical & plumbing", "HVAC servicing", "Annual contracts"],
  },
];

export const projects = [
  { title: "Al Mouj Residential Tower", type: "Residential", location: "Muscat", year: "2024" },
  { title: "Sohar Industrial Warehouse", type: "Commercial", location: "Sohar", year: "2024" },
  { title: "Highway Bridge Expansion", type: "Infrastructure", location: "Nizwa", year: "2023" },
  { title: "Luxury Villa Compound", type: "Residential", location: "Muscat", year: "2023" },
  { title: "Retail Plaza Fit-Out", type: "Commercial", location: "Salalah", year: "2023" },
  { title: "Water Treatment Facility", type: "Infrastructure", location: "Sur", year: "2022" },
  { title: "Hotel Renovation Project", type: "Commercial", location: "Muscat", year: "2022" },
  { title: "Affordable Housing Phase II", type: "Residential", location: "Barka", year: "2022" },
  { title: "Logistics Hub Construction", type: "Commercial", location: "Sohar", year: "2021" },
];
