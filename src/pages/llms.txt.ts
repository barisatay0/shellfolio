import type { APIRoute } from "astro";
import { site } from "../config/site";
import { defaultLang } from "../i18n";
import { absolute, metaOf, pages, pathOf } from "../lib/routes";

/** A plain summary for AI assistants, see https://llmstxt.org */
export const GET: APIRoute = () => {
  const line = (page: (typeof pages)[number]) => {
    const { name, description } = metaOf(page, defaultLang);
    return `- [${name}](${absolute(pathOf(page, defaultLang))}): ${description}`;
  };
  const list = (isProject: boolean) =>
    pages
      .filter((page) => (page.id === "project") === isProject)
      .map(line)
      .join("\n");
  return new Response(
    `# ${site.name}\n\n> ${site.role.en} in ${site.location.en}. ${site.headline.en}\n\n${site.bio.en}\n\n## Pages\n\n${list(false)}\n\n## Projects\n\n${list(true)}\n\n## Contact\n\n- Email: ${site.email}\n- GitHub: ${site.socials.github}\n- LinkedIn: ${site.socials.linkedin}\n`,
  );
};
