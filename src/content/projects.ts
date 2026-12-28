import type { Project } from "./types";
import shopCover from "../assets/shop/cover.png";

/** In the order they are shown: the first one is featured on the home page. */
export const projects: Project[] = [
  {
    slug: "shop-dashboard",
    name: "Shop Dashboard",
    tagline: {
      en: "sales and stock in one place",
      tr: "satış ve stok tek yerde",
    },
    summary: {
      en: "An example project: sales, stock and reports for small online shops, on one screen.",
      tr: "Örnek bir proje: küçük internet mağazaları için satış, stok ve raporlar tek ekranda.",
    },
    story: [
      {
        en: "Tell what the project is, who it is for and why you made it. One or two short paragraphs are enough.",
        tr: "Projenin ne olduğunu, kimin için olduğunu ve neden yaptığınızı anlatın. Bir iki kısa paragraf yeter.",
      },
    ],
    highlights: [
      {
        title: { en: "One strong point", tr: "Güçlü bir yön" },
        text: {
          en: "Name something it does well, and say how.",
          tr: "İyi yaptığı bir şeyi ve bunu nasıl yaptığını yazın.",
        },
      },
      {
        title: { en: "Another one", tr: "Bir başkası" },
        text: {
          en: "Two to five of these read best.",
          tr: "Bunlardan iki ile beş tanesi en iyi okunur.",
        },
      },
    ],
    stack: ["TypeScript", "React", "PostgreSQL", "Docker"],
    status: "live",
    source: "open",
    free: true,
    since: 2026,
    license: "MIT",
    platforms: { en: "Web", tr: "Web" },
    appCategory: "BusinessApplication",
    links: {
      site: "https://example.com",
      source: "https://github.com/barisatay0/shellfolio",
    },
    cover: {
      src: shopCover,
      alt: {
        en: "Drawing of a dashboard with a bar chart",
        tr: "Çubuk grafikli bir panel çizimi",
      },
    },
  },
  {
    slug: "log-tail",
    name: "log-tail",
    tagline: {
      en: "readable logs in the terminal",
      tr: "terminalde okunabilir loglar",
    },
    summary: {
      en: "An example without a picture or a logo: a command-line tool that makes server logs readable.",
      tr: "Resmi ve logosu olmayan bir örnek: sunucu loglarını okunabilir yapan bir komut satırı aracı.",
    },
    story: [
      {
        en: "Only the fields in src/content/types.ts without a question mark are required.",
        tr: "Yalnızca src/content/types.ts içinde soru işareti olmayan alanlar zorunludur.",
      },
    ],
    highlights: [
      {
        title: { en: "Small", tr: "Küçük" },
        text: {
          en: "A single binary, no setup.",
          tr: "Tek bir dosya, kurulum yok.",
        },
      },
    ],
    stack: ["Rust"],
    status: "live",
    source: "open",
    free: true,
    updates: "occasional",
    since: 2025,
    license: "MIT",
    links: { source: "https://github.com/barisatay0/shellfolio" },
  },
];
