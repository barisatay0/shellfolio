import type { Job, School } from "./types";

/** Newest first. The home page shows the first one. */
export const jobs: Job[] = [
  {
    company: { en: "Example Company", tr: "Örnek Şirket" },
    role: { en: "Software Engineer", tr: "Yazılım Mühendisi" },
    period: { en: "Jan 2024 – present", tr: "Oca 2024 – günümüz" },
    kind: { en: "Full-time, remote", tr: "Tam zamanlı, uzaktan" },
    points: [
      {
        en: "Say what you build, and with what.",
        tr: "Ne geliştirdiğinizi ve neyle geliştirdiğinizi yazın.",
      },
      {
        en: "One sentence per point is enough.",
        tr: "Her madde için bir cümle yeter.",
      },
    ],
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
  },
];

export const schools: School[] = [
  {
    name: { en: "Example University", tr: "Örnek Üniversitesi" },
    degree: {
      en: "Bachelor's degree, Computer Science",
      tr: "Lisans, Bilgisayar Bilimi",
    },
    period: { en: "2019 – 2023", tr: "2019 – 2023" },
  },
];
