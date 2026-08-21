export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url: string | null;
}

// "Things I've Built" — personal projects, not client work.
// Add real projects here as you build them.
export const projects: Project[] = [
  {
    id: "bmw-m4-experience",
    name: "BMW M4 Experience",
    description:
      "An immersive automotive website concept focused on visual design, motion, and interactive elements.",
    technologies: ["React", "Framer Motion", "Three.js"],
    url: null,
  },
  {
    id: "dimension-spark",
    name: "Dimension Spark",
    description:
      "A modern technology website concept with a futuristic visual style and layered depth.",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    url: null,
  },
];
