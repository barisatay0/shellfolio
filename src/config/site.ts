import type { Localized } from "../i18n";

/**
 * Everything the site knows about its owner.
 * This file has no asset imports, because astro.config.ts reads it too.
 */
export const site = {
  /** Production address, no trailing slash. SITE_URL overrides it. */
  url: "https://shellfolio-theme.vercel.app",
  name: "Alex Developer",
  alias: "alexdev",
  host: "laptop",
  email: "hello@example.com",
  location: { en: "Lisbon, Portugal", tr: "Lizbon, Portekiz" },
  role: { en: "Software Engineer", tr: "Yazılım Mühendisi" },
  employer: { en: "Example Company", tr: "Örnek Şirket" },
  headline: {
    en: "I build web products that stay fast and simple as they grow.",
    tr: "Büyüdükçe hızlı ve sade kalan web ürünleri geliştiriyorum.",
  },
  bio: {
    en: "This is example content. Say in two or three sentences what you do, what you care about and what you are working on now.",
    tr: "Bu örnek bir içerik. İki üç cümleyle ne yaptığınızı, neye önem verdiğinizi ve şu sıralar ne üzerinde çalıştığınızı anlatın.",
  },
  /** What search engines show. Each page's title ends with the name above. */
  search: {
    homeTitle: {
      en: "Software Engineer: TypeScript & React",
      tr: "Yazılım Mühendisi: TypeScript ve React",
    },
    projects: {
      en: "A shop dashboard, a command-line tool and more: example projects of the Shellfolio template.",
      tr: "Bir mağaza paneli, bir komut satırı aracı ve fazlası: Shellfolio şablonunun örnek projeleri.",
    },
    experience: {
      en: "Where Alex Developer works and studied: example jobs and schools of the Shellfolio template.",
      tr: "Alex Developer nerede çalıştı, ne okudu: Shellfolio şablonunun örnek iş ve okul bilgileri.",
    },
    skills: {
      en: "Languages, frameworks and tools Alex Developer works with, linked to the projects that use them.",
      tr: "Alex Developer tarafından kullanılan diller ve araçlar, kullanıldıkları projelere bağlantılarla.",
    },
  },
  /** A file in public/, or undefined to hide the button. */
  resume: undefined as string | undefined,
  socials: {
    github: "https://github.com/alexdev",
    linkedin: "https://www.linkedin.com/in/alexdev",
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
