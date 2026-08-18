import { Scissors, Sparkles, Flame, Baby, Layers } from "lucide-react";
import type { Service } from "../types";

export const SERVICES: Service[] = [
  {
    id: "fade-cut",
    name: "Fade Cut",
    description: "Precision skin, mid or low fade tailored to your style.",
    duration: "45 min",
    price: "35 BGN",
    icon: Scissors,
  },
  {
    id: "beard-trim",
    name: "Beard Trim",
    description: "Sharp lineup and shape-up with straight razor detailing.",
    duration: "20 min",
    price: "20 BGN",
    icon: Sparkles,
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    description: "Classic hot towel treatment with a clean straight razor finish.",
    duration: "30 min",
    price: "30 BGN",
    icon: Flame,
  },
  {
    id: "kids-cut",
    name: "Kids Cut",
    description: "Patient, friendly cuts for the next generation of fresh fades.",
    duration: "30 min",
    price: "25 BGN",
    icon: Baby,
  },
  {
    id: "hair-beard-combo",
    name: "Hair + Beard Combo",
    description: "Full fade and beard sculpt combo for the complete refresh.",
    duration: "60 min",
    price: "50 BGN",
    icon: Layers,
  },
];
