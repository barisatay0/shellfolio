import type { SkillGroup } from "./types";

/** A skill links to every project and job whose `stack` contains the same word. */
export const skills: SkillGroup[] = [
  {
    title: { en: "Languages", tr: "Diller" },
    items: [
      "TypeScript",
      "JavaScript",
      "Rust",
      "Go",
      "SQL",
      "Python",
      "Lua",
      "GDScript",
    ],
  },
  {
    title: { en: "Backend", tr: "Backend" },
    items: [
      "Node.js",
      "Bun",
      "Hono",
      "Elysia",
      "Express",
      "Drizzle",
      "Prisma",
      "TypeORM",
      "Zod",
      "OpenAPI",
      "WebSocket",
    ],
  },
  {
    title: { en: "Data and messaging", tr: "Veri ve mesajlaşma" },
    items: [
      "PostgreSQL",
      "TimescaleDB",
      "MySQL",
      "SQLite",
      "MongoDB",
      "Redis",
      "Elasticsearch",
      "RabbitMQ",
      "Kafka",
      "Mosquitto",
    ],
  },
  {
    title: { en: "Frontend and desktop", tr: "Arayüz ve masaüstü" },
    items: [
      "React",
      "Svelte",
      "Astro",
      "Tailwind CSS",
      "Electron",
      "Tauri",
      "Godot",
    ],
  },
  {
    title: { en: "Cloud and delivery", tr: "Bulut ve dağıtım" },
    items: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "GitLab",
      "AWS",
      "Azure",
      "Cloudflare",
      "Vercel",
      "Railway",
      "Supabase",
      "Linux",
    ],
  },
  {
    title: {
      en: "Testing and observability",
      tr: "Test ve gözlemlenebilirlik",
    },
    items: ["Vitest", "Jest", "OpenTelemetry", "Grafana", "Loki", "Tempo"],
  },
  {
    title: { en: "AI tooling", tr: "Yapay zeka araçları" },
    items: ["AI agents", "MCP", "Claude", "Tree-sitter"],
  },
  {
    title: { en: "How I work", tr: "Çalışma biçimi" },
    items: [
      "Microservices",
      "Clean Architecture",
      "Domain-Driven Design",
      "Test-driven development",
      "Distributed systems",
      "Agile",
    ],
  },
];
