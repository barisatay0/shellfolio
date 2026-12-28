import type { Job, School } from "./types";
import logo from "../assets/reneryo/logo.png";
import dashboards from "../assets/reneryo/2.webp";
import regression from "../assets/reneryo/3.webp";
import agents from "../assets/reneryo/4.webp";
import overview from "../assets/reneryo/1.webp";

export const jobs: Job[] = [
  {
    company: { en: "A Artı Engineering", tr: "A Artı Mühendislik" },
    role: { en: "Backend Developer", tr: "Backend Geliştirici" },
    period: { en: "Jul 2024 – present", tr: "Tem 2024 – günümüz" },
    kind: { en: "Full-time, hybrid", tr: "Tam zamanlı, hibrit" },
    points: [
      {
        en: "Design and build event-driven backend services with Node.js and Bun, and lightweight APIs with Hono.",
        tr: "Node.js ve Bun ile olay güdümlü (event-driven) backend servisleri, Hono ile hafif API'ler tasarlayıp geliştiriyorum.",
      },
      {
        en: "Connect microservices through RabbitMQ and Mosquitto.",
        tr: "Mikroservislerin RabbitMQ ve Mosquitto üzerinden haberleşmesini sağlıyorum.",
      },
      {
        en: "Optimize complex queries and indexes in PostgreSQL and TimescaleDB.",
        tr: "PostgreSQL ve TimescaleDB'de karmaşık sorguları ve indeksleri optimize ediyorum.",
      },
      {
        en: "Move CPU-heavy analysis into background workers written in Rust.",
        tr: "İşlemciyi yoran analizleri Rust ile yazılmış arka plan işçilerine (worker) taşıyorum.",
      },
      {
        en: "Work with Clean Architecture, Domain-Driven Design, test-first development and Docker-based CI/CD, and monitor production with Grafana, Loki and Tempo.",
        tr: "Clean Architecture, Domain-Driven Design, test öncelikli geliştirme ve Docker tabanlı CI/CD ile çalışıyorum. Üretim ortamını Grafana, Loki ve Tempo ile izliyorum.",
      },
    ],
    stack: [
      "Node.js",
      "Bun",
      "Rust",
      "Hono",
      "PostgreSQL",
      "TimescaleDB",
      "RabbitMQ",
      "Mosquitto",
      "Docker",
      "Grafana",
      "Loki",
      "Tempo",
    ],
    product: {
      name: "Reneryo",
      url: "https://reneryo.com",
      logo,
      text: {
        en: "A real-time energy management platform for industry. It tracks consumption and carbon footprint, and helps plants decide with predictive analysis and a digital assistant.",
        tr: "Endüstri için gerçek zamanlı enerji yönetim platformu. Tüketimi ve karbon ayak izini izler, tahmine dayalı analiz ve dijital asistanla tesislerin karar almasına yardımcı olur.",
      },
      screens: [
        {
          src: dashboards,
          alt: {
            en: "Reneryo dashboard with temperature, voltage and energy charts",
            tr: "Sıcaklık, voltaj ve enerji grafikleri olan Reneryo paneli",
          },
        },
        {
          src: regression,
          alt: {
            en: "Regression analysis comparing expected and observed consumption",
            tr: "Beklenen ve gözlenen tüketimi karşılaştıran regresyon analizi",
          },
        },
        {
          src: agents,
          alt: {
            en: "Form that maps an agent's outputs to energy metrics",
            tr: "Bir ajanın çıktılarını enerji ölçümleriyle eşleştiren form",
          },
        },
        {
          src: overview,
          alt: {
            en: "Several Reneryo screens side by side, with a correlation matrix and a map",
            tr: "Korelasyon matrisi ve haritayla yan yana birkaç Reneryo ekranı",
          },
        },
      ],
    },
  },
];

export const schools: School[] = [
  {
    name: { en: "Anadolu University", tr: "Anadolu Üniversitesi" },
    degree: {
      en: "Bachelor's degree, Management Information Systems",
      tr: "Lisans, Yönetim Bilişim Sistemleri",
    },
    period: { en: "2024 – present", tr: "2024 – günümüz" },
  },
  {
    name: {
      en: "Eskişehir Osmangazi University",
      tr: "Eskişehir Osmangazi Üniversitesi",
    },
    degree: {
      en: "Associate's degree, Computer Programming",
      tr: "Ön lisans, Bilgisayar Programcılığı",
    },
    period: { en: "2022 – 2024", tr: "2022 – 2024" },
  },
];
