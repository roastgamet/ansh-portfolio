export type DemoCategory =
  | "Automotive"
  | "Sports"
  | "Restaurant"
  | "Technology";

export interface Demo {
  id: string;
  name: string;
  category: DemoCategory;
  description: string;
  technologies: string[];
  url: string;
  featured?: boolean;
}

export const demos: Demo[] = [
  {
    id: "bmw-m4-experience",
    name: "BMW M4 Experience",
    category: "Automotive",
    description:
      "An immersive automotive concept built around bold visuals, scroll-triggered animation, and an interactive spec configurator.",
    technologies: ["React", "Framer Motion", "Three.js"],
    url: "/demos/bmw-m4",
    featured: true,
  },
  {
    id: "modern-restaurant",
    name: "Modern Restaurant",
    category: "Restaurant",
    description:
      "A restaurant site built around the menu, atmosphere, and a simple booking flow — designed to feel as good as the food.",
    technologies: ["React", "Tailwind"],
    url: "/demos/restaurant",
  },
  {
    id: "fitness-academy",
    name: "Fitness Academy",
    category: "Sports",
    description:
      "A high-energy landing page for a fitness or sports academy, built to convert visitors into sign-ups.",
    technologies: ["React", "Tailwind", "Framer Motion"],
    url: "/demos/fitness",
  },
  {
    id: "saas-startup",
    name: "SaaS Startup",
    category: "Technology",
    description:
      "A clean SaaS landing page focused on explaining a product clearly and getting visitors to try it.",
    technologies: ["React", "TypeScript", "Tailwind"],
    url: "/demos/saas",
  },
];

export const demoCategories: (DemoCategory | "All")[] = [
  "All",
  "Automotive",
  "Sports",
  "Restaurant",
  "Technology",
];
