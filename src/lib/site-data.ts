import { AudioLines, Cloud, Code2, Layers3, Rocket } from "lucide-react";

export const taglines = [
  "Full Stack Developer",
  "Creative Builder",
  "Problem Solver",
  "UI Enthusiast",
];

export const profileSummary =
  "Nimesh U is an integrated MCA student from Kerala who gravitates toward experiences that feel immersive, polished, and distinctly modern. His public GitHub work points to a builder who likes experimenting across product ideas, voice-driven demos, front-end motion, and deployable web experiences rather than staying boxed into routine coursework patterns.";

export const skillGroups = [
  {
    title: "Frontend",
    caption: "Interfaces that move with intent",
    icon: Layers3,
    skills: [
      { name: "Next.js / React", level: 90 },
      { name: "TypeScript / JavaScript", level: 92 },
      { name: "HTML / CSS", level: 94 },
      { name: "Tailwind / Motion UI", level: 88 },
    ],
  },
  {
    title: "Backend & Logic",
    caption: "Product behavior and integrations",
    icon: Code2,
    skills: [
      { name: "APIs", level: 84 },
      { name: "Python Prototyping", level: 80 },
      { name: "Project Logic Design", level: 86 },
      { name: "Experiment-driven Builds", level: 89 },
    ],
  },
  {
    title: "Tools & Shipping",
    caption: "Workflow, deployment, iteration",
    icon: Cloud,
    skills: [
      { name: "GitHub", level: 93 },
      { name: "Vercel Deployment", level: 85 },
      { name: "VS Code", level: 95 },
      { name: "Product Polish", level: 87 },
    ],
  },
];

export const journeyMilestones = [
  {
    title: "Started shaping a computer-science foundation",
    description:
      "Built the academic grounding that made software feel less like syntax and more like systems, interaction, and problem solving.",
    icon: Code2,
  },
  {
    title: "Turned coursework energy into working builds",
    description:
      "Moved from theory toward practical products and dashboard-style ideas, developing confidence through real interfaces and functional prototypes.",
    icon: Layers3,
  },
  {
    title: "Learned to deploy and present projects publicly",
    description:
      "Public GitHub repositories and Vercel deployments show the shift from isolated local work to shipped, link-ready portfolio pieces.",
    icon: Rocket,
  },
  {
    title: "Explored voice and AI-adjacent experiments",
    description:
      "Started building demos with voice interaction and experimental interfaces, leaning into future-facing tooling and more ambitious product ideas.",
    icon: AudioLines,
  },
  {
    title: "Now aiming for larger product experiences",
    description:
      "The next chapter is clear: bigger systems, stronger storytelling, and software that feels memorable from the first interaction.",
    icon: Cloud,
  },
];
