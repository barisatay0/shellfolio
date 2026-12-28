import { projects } from "../content/projects";
import type { Project } from "../content/types";
import { defaultLang, langs, useTranslations, type Lang } from "../i18n";
import { site } from "../config/site";

/**
 * The one list of pages. The router, menu, sitemap, language links, preview
 * images, search and llms.txt all come from it.
 */
export type Page =
  | { id: "home" | "projects" | "experience" | "skills" }
  | { id: "project"; project: Project };

export const menu = ["home", "projects", "experience", "skills"] as const;

export const pages: Page[] = [
  ...menu.map((id) => ({ id })),
  ...projects.map((project) => ({ id: "project" as const, project })),
];

function slugOf(page: Page): string {
  if (page.id === "home") return "";
  if (page.id === "project") return `projects/${page.project.slug}`;
  return page.id;
}

/** The address of a page without a trailing slash: `/`, `/projects`, `/tr/projects/vellroom`. */
export function pathOf(page: Page, lang: Lang): string {
  const parts = [lang === defaultLang ? "" : lang, slugOf(page)];
  return `/${parts.filter(Boolean).join("/")}`;
}

export const projectPath = (project: Project, lang: Lang) =>
  pathOf({ id: "project", project }, lang);

export function absolute(path: string): string {
  const base = (import.meta.env.SITE ?? site.url).replace(/\/$/, "");
  return path === "/" ? `${base}/` : base + path;
}

/** The address of the 1200 × 630 preview image of a page. */
export const ogPath = (page: Page, lang: Lang) =>
  `/og/${lang}/${page.id === "project" ? page.project.slug : page.id}.png`;

/** Every page in every language, for `getStaticPaths` and the endpoints. */
export const localizedPages = langs.flatMap((lang) =>
  pages.map((page) => ({ page, lang })),
);

export interface Meta {
  /** Heading of the page, also used in menus and breadcrumbs. */
  name: string;
  title: string;
  description: string;
}

export function metaOf(page: Page, lang: Lang): Meta {
  const t = useTranslations(lang);
  const { name } = site;
  switch (page.id) {
    case "home":
      return {
        name: t("nav.home"),
        title: `${name} | ${site.search.homeTitle[lang]}`,
        description: `${name}, ${site.role[lang]}. ${site.headline[lang]}`,
      };
    case "project":
      return {
        name: page.project.name,
        title: `${page.project.name}: ${page.project.tagline[lang]} | ${name}`,
        description: page.project.summary[lang],
      };
    default:
      return {
        name: t(`${page.id}.title`),
        title: `${t(`${page.id}.title`)} | ${name}`,
        description: site.search[page.id][lang],
      };
  }
}
