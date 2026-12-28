// Checks the built site in dist/: what search engines read, and every link.
//   node scripts/check-dist.mjs             internal checks only
//   node scripts/check-dist.mjs --external  also opens every external link
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const files = readdirSync(dist, { recursive: true }).map((file) =>
  file.replaceAll("\\", "/"),
);
const problems = [];
const external = new Map();

const decode = (text) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code))
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&");
const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)]
      .slice(1)
      .map(([, name, value = ""]) => [name, decode(value)]),
  );
const tags = (html, name) =>
  (html.match(new RegExp(`<${name}\\b[^>]*>`, "g")) ?? []).map(attributes);

const pages = new Map(
  files
    .filter((file) => file.endsWith(".html"))
    .map((file) => [
      `/${file.replace(/(^|\/)index\.html$|\.html$/, "")}`,
      readFileSync(join(dist, file), "utf8"),
    ]),
);
const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
const listed = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(([, url]) => url);
const origin = new URL(listed[0]).origin;
const localPath = (url) => decodeURI(new URL(url, origin).pathname);
const exists = (path) =>
  pages.has(path) || (path !== "/" && existsSync(join(dist, path)));

const seen = { title: new Map(), description: new Map() };

for (const [path, html] of pages) {
  const fail = (message) => problems.push(`${path}: ${message}`);
  // Links inside the structured data and scripts aren't tags.
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/g, "");
  const meta = Object.fromEntries(
    tags(markup, "meta").map((tag) => [tag.name ?? tag.property, tag.content]),
  );
  const links = tags(markup, "link");

  if (tags(markup, "h1").length !== 1) fail("needs exactly one h1");
  let level = 0;
  for (const [, digit] of markup.matchAll(/<h([1-6])\b/g)) {
    if (Number(digit) > level + 1) fail(`h${digit} follows h${level}`);
    level = Number(digit);
  }
  for (const image of tags(markup, "img"))
    if (image.alt === undefined) fail(`no alt text: ${image.src}`);
  const ids = tags(markup, "[a-z][a-z0-9]*").flatMap((tag) => tag.id ?? []);
  if (new Set(ids).size !== ids.length) fail("an id is used twice");

  for (const { href } of [...tags(markup, "a"), ...links]) {
    if (!href || href.startsWith("mailto:")) continue;
    if (href.startsWith("#")) {
      if (!ids.includes(href.slice(1))) fail(`broken link ${href}`);
    } else if (/^https?:/.test(href) && !href.startsWith(origin)) {
      external.set(href, path);
    } else if (!exists(localPath(href))) fail(`broken link ${href}`);
  }

  if (meta.robots?.includes("noindex")) continue;

  const title = decode(html.match(/<title>([^<]*)/)?.[1] ?? "");
  if (title.length < 10 || title.length > 65)
    fail(`title has ${title.length} characters`);
  const description = meta.description ?? "";
  if (description.length < 50 || description.length > 170)
    fail(`description has ${description.length} characters`);
  for (const [kind, text] of Object.entries({ title, description })) {
    if (seen[kind].has(text)) fail(`same ${kind} as ${seen[kind].get(text)}`);
    seen[kind].set(text, path);
  }

  const canonical = links.find((link) => link.rel === "canonical")?.href;
  if (!canonical || localPath(canonical) !== path) fail("wrong canonical");
  if (!listed.includes(canonical)) fail("not in the sitemap");
  if (!exists(localPath(meta["og:image"] ?? "/missing")))
    fail("no preview image");

  const alternates = links.filter((link) => link.hreflang);
  if (!alternates.some((link) => link.hreflang === "x-default"))
    fail("no x-default language link");
  for (const { href, hreflang } of alternates) {
    const other = pages.get(localPath(href)) ?? "";
    if (!other.includes(`href="${canonical}"`))
      fail(`${hreflang} version doesn't link back`);
  }

  try {
    const data = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    const graph = JSON.parse(data[1])["@graph"];
    if (!graph.every((item) => item["@type"]))
      fail("structured data has no type");
  } catch {
    fail("structured data can't be read");
  }
}

for (const url of listed)
  if (!pages.has(localPath(url)))
    problems.push(`sitemap: ${url} doesn't exist`);
for (const [, url] of sitemap.matchAll(/<image:loc>([^<]+)/g))
  if (!exists(localPath(url)))
    problems.push(`sitemap: image ${url} doesn't exist`);
if (
  !readFileSync(join(dist, "robots.txt"), "utf8").includes(
    `${origin}/sitemap.xml`,
  )
)
  problems.push("robots.txt: no link to the sitemap");

if (process.argv.includes("--external")) {
  await Promise.all(
    [...external].map(async ([url, path]) => {
      try {
        const { status } = await fetch(url, {
          signal: AbortSignal.timeout(15_000),
          headers: { "User-Agent": "Mozilla/5.0 (link check)" },
        });
        // LinkedIn answers 999 to every program.
        if (status >= 400 && status !== 999)
          problems.push(`${path}: ${url} answers ${status}`);
        if (status === 999) console.log(`Open by hand: ${url}`);
      } catch (error) {
        problems.push(`${path}: ${url} can't be reached (${error.message})`);
      }
    }),
  );
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `${pages.size} pages, ${listed.length} in the sitemap, ${external.size} external links: all good.`,
);
