import type { Localized } from "../i18n";

/**
 * Everything the site knows about its owner.
 * This file has no asset imports, because astro.config.ts reads it too.
 */
export const site = {
  /** Production address, no trailing slash. SITE_URL overrides it. */
  url: "https://www.barisatay.com",
  name: "Barış Atay",
  alias: "barisatay0",
  host: "arch",
  email: "barisatay0@hotmail.com",
  location: { en: "Mersin, Türkiye", tr: "Mersin, Türkiye" },
  role: { en: "Software Developer", tr: "Yazılım Geliştirici" },
  employer: { en: "A Artı Engineering", tr: "A Artı Mühendislik" },
  headline: {
    en: "I build type-safe, high-performance backends, and the products that run on them.",
    tr: "Tip güvenli, yüksek performanslı backend'ler ve üzerlerinde çalışan ürünler geliştiriyorum.",
  },
  bio: {
    en: "By day I work on event-driven services for an industrial energy platform with Node.js, Bun and Rust. The rest of the time I ship my own things, from a live music app to open-source developer tools.",
    tr: "Gündüzleri Node.js, Bun ve Rust ile endüstriyel bir enerji platformunun olay güdümlü servislerini geliştiriyorum. Kalan zamanda kendi projelerimi yapıyorum: yayındaki bir müzik uygulamasından açık kaynak geliştirici araçlarına kadar.",
  },
  /** What search engines show. Each page's title ends with the name above. */
  search: {
    homeTitle: {
      en: "Software Developer: Backend, TypeScript & Rust",
      tr: "Yazılım Geliştirici: Backend, TypeScript ve Rust",
    },
    projects: {
      en: "Vellroom, Mersin Courier, Bedest, Hearth and more: live products, games and open-source developer tools by Barış Atay.",
      tr: "Vellroom, Mersin Courier, Bedest, Hearth ve diğerleri: Barış Atay'ın geliştirdiği yayındaki ürünler, oyunlar ve açık kaynak araçlar.",
    },
    experience: {
      en: "Barış Atay is a backend developer at A Artı Engineering, working on the Reneryo energy management platform with Node.js, Bun, Rust and TimescaleDB.",
      tr: "Barış Atay, A Artı Mühendislik'te backend geliştirici. Reneryo enerji yönetim platformunda Node.js, Bun, Rust ve TimescaleDB ile çalışıyor.",
    },
    skills: {
      en: "Languages, frameworks, databases and infrastructure Barış Atay works with, linked to the projects and jobs where they were used.",
      tr: "Barış Atay'ın kullandığı diller, framework'ler, veritabanları ve altyapı araçları; kullanıldıkları proje ve işlere bağlantılarla.",
    },
  },
  /** A file in public/, or undefined to hide the button. */
  resume: "/baris-atay-resume.pdf" as string | undefined,
  socials: {
    github: "https://github.com/barisatay0",
    linkedin: "https://www.linkedin.com/in/barış-atay",
  },
  /** Source link in the footer, or undefined to hide it. */
  source: "https://github.com/barisatay0/shellfolio" as string | undefined,
  /**
   * Codes from the "HTML tag" method of Google Search Console and Bing
   * Webmaster Tools: only the value of `content`, not the whole tag.
   */
  verification: { google: "", bing: "" },
} satisfies SiteConfig;

interface SiteConfig {
  url: string;
  name: string;
  alias: string;
  host: string;
  email: string;
  location: Localized;
  role: Localized;
  employer: Localized;
  headline: Localized;
  bio: Localized;
  search: Record<"homeTitle" | "projects" | "experience" | "skills", Localized>;
  resume?: string;
  socials: { github: string; linkedin: string };
  source?: string;
  verification: { google: string; bing: string };
}
