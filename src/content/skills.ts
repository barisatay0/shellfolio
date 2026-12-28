import type { SkillGroup } from "./types";

/** A skill links to every project and job whose `stack` contains the same word. */
export const skills: SkillGroup[] = [
  {
    title: { en: "Languages", tr: "Diller" },
    items: ["TypeScript", "JavaScript", "Rust", "SQL"],
  },
  {
    title: { en: "Frameworks", tr: "Framework'ler" },
    items: ["React", "Node.js", "Astro"],
  },
  {
    title: { en: "Tools", tr: "Araçlar" },
    items: ["PostgreSQL", "Docker", "GitHub Actions"],
  },
];
