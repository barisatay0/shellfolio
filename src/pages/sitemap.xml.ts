import type { APIRoute } from "astro";
import { defaultLang, langs } from "../i18n";
import { absolute, localizedPages, pathOf } from "../lib/routes";

export const GET: APIRoute = () => {
  const urls = localizedPages.map(({ page, lang }) => {
    const alternates = [...langs, "x-default" as const].map((code) => {
      const href = absolute(
        pathOf(page, code === "x-default" ? defaultLang : code),
      );
      return `<xhtml:link rel="alternate" hreflang="${code}" href="${href}"/>`;
    });
    return `<url><loc>${absolute(pathOf(page, lang))}</loc>${alternates.join("")}</url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
