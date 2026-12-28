import { site } from "../config/site";
import { jobs, schools } from "../content/experience";
import { projects } from "../content/projects";
import { skills } from "../content/skills";
import type { Project } from "../content/types";
import type { Lang } from "../i18n";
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

function person(lang: Lang, photo: string) {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    alternateName: site.alias,
    url: absolute("/"),
    image: absolute(photo),
    email: `mailto:${site.email}`,
    jobTitle: jobs[0]?.role[lang],
    description: site.bio[lang],
    worksFor: { "@type": "Organization", name: site.employer[lang] },
    affiliation: schools.map((school) => ({
      "@type": "CollegeOrUniversity",
      name: school.name[lang],
    })),
    knowsAbout: skills.flatMap((group) => group.items),
    sameAs: Object.values(site.socials),
  };
}

function software(project: Project, lang: Lang, page: Page) {
  const { links } = project;
  return {
    "@type": !project.appCategory
      ? "SoftwareSourceCode"
      : links.site
        ? "WebApplication"
        : "SoftwareApplication",
    "@id": `${absolute(projectPath(project, "en"))}#software`,
    name: project.name,
    description: project.summary[lang],
    url: links.site ?? links.docs ?? links.source,
    mainEntityOfPage: absolute(pathOf(page, lang)),
    image: absolute(ogPath(page, lang)),
    author,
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
