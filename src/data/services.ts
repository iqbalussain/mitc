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
