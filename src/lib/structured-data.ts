import { site } from "../config/site";
import { jobs, schools } from "../content/experience";
import { projects } from "../content/projects";
import { skills } from "../content/skills";
import type { Project } from "../content/types";
import { useTranslations, type Lang } from "../i18n";
import {
  absolute,
  metaOf,
  ogPath,
  pathOf,
  projectPath,
  type Page,
} from "./routes";

const personId = absolute("/#person");
const websiteId = absolute("/#website");
const author = { "@id": personId };

/** People also search for the name without its Turkish letters. */
const latin = (text: string) =>
  text.replaceAll("ı", "i").normalize("NFD").replace(/\p{M}/gu, "");

function person(lang: Lang, photo: string) {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    alternateName: [...new Set([site.alias, latin(site.name)])],
    url: absolute("/"),
    image: absolute(photo),
    email: `mailto:${site.email}`,
    jobTitle: jobs[0]?.role[lang],
    description: site.bio[lang],
    // Tells the search engine which person of this name it is.
    disambiguatingDescription: `${site.role[lang]}, ${site.location[lang]}`,
    homeLocation: { "@type": "Place", name: site.location[lang] },
    knowsLanguage: ["tr", "en"],
    worksFor: { "@type": "Organization", name: site.employer[lang] },
    affiliation: schools.map((school) => ({
      "@type": "CollegeOrUniversity",
      name: school.name[lang],
    })),
    knowsAbout: skills.flatMap((group) => group.items),
    sameAs: Object.values(site.socials),
  };
}

function typeOf({ appCategory, links }: Project) {
  if (!appCategory) return "SoftwareSourceCode";
  if (appCategory === "GameApplication")
    return ["VideoGame", "SoftwareApplication"];
  return links.site ? "WebApplication" : "SoftwareApplication";
}

function software(project: Project, lang: Lang, page: Page) {
  const { links } = project;
  return {
    "@type": typeOf(project),
    "@id": `${absolute(projectPath(project, "en"))}#software`,
    name: project.name,
    description: project.summary[lang],
    url: links.site ?? links.docs ?? links.source,
    mainEntityOfPage: absolute(pathOf(page, lang)),
    image: absolute(ogPath(page, lang)),
    author,
    creativeWorkStatus: useTranslations(lang)(`status.${project.status}`),
    keywords: project.stack.join(", "),
    screenshot: project.screens?.map(({ src, alt }) => ({
      "@type": "ImageObject",
      contentUrl: absolute(src.src),
      caption: alt[lang],
    })),
    subjectOf: project.video && {
      "@type": "VideoObject",
      name: project.name,
      description: project.video.label[lang],
      thumbnailUrl: absolute(ogPath(page, lang)),
      contentUrl: absolute(project.video.src),
      uploadDate: `${project.video.date}T00:00:00Z`,
    },
    ...(project.free && {
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    }),
    ...(project.appCategory
      ? {
          applicationCategory: project.appCategory,
          operatingSystem: project.platforms?.[lang],
        }
      : {
          codeRepository: links.source,
          programmingLanguage: project.stack[0],
        }),
  };
}

/** The JSON-LD graph of a page. Only states what the page itself shows. */
export function structuredData(page: Page, lang: Lang, photo: string) {
  const url = absolute(pathOf(page, lang));
  const meta = metaOf(page, lang);
  const graph: object[] = [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: absolute("/"),
      name: site.name,
      inLanguage: ["en", "tr"],
      publisher: author,
    },
    person(lang, photo),
    {
      "@type":
        page.id === "home"
          ? "ProfilePage"
          : page.id === "projects"
            ? "CollectionPage"
            : "WebPage",
      "@id": url,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: lang,
      isPartOf: { "@id": websiteId },
      ...(page.id === "home" && { mainEntity: author }),
    },
  ];

  if (page.id === "projects") {
    graph.push({
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name,
        url: absolute(projectPath(project, lang)),
      })),
    });
  }
  if (page.id === "project") graph.push(software(page.project, lang, page));

  if (page.id !== "home") {
    const trail: Page[] = [
      { id: "home" },
      ...(page.id === "project" ? [{ id: "projects" as const }] : []),
      page,
    ];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((step, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: metaOf(step, lang).name,
        item: absolute(pathOf(step, lang)),
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
