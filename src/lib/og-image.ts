import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import satori from "satori";
import sharp from "sharp";
import { site } from "../config/site";
import type { Lang } from "../i18n";
import { metaOf, type Page } from "./routes";

const require = createRequire(import.meta.url);
const font = (subset: string, weight: 500 | 700) =>
  readFile(
    require.resolve(
      `@fontsource/jetbrains-mono/files/jetbrains-mono-${subset}-${weight}-normal.woff`,
    ),
  );

// Satori takes no unicode-range, so each subset is a family of its own.
const fonts = Promise.all(
  (["latin", "latin-ext"] as const).flatMap((subset) =>
    ([500, 700] as const).map(async (weight) => ({
      name: subset,
      weight,
      style: "normal" as const,
      data: await font(subset, weight),
    })),
  ),
);

type Node = { type: string; props: Record<string, unknown> };
const box = (style: object, children: unknown, type = "div"): Node => ({
  type,
  props: { style: { display: "flex", ...style }, children },
});

async function logoOf(page: Page) {
  // `fsPath` is where Astro keeps the original file during a build.
  const file = page.id === "project" && page.project.logo;
  if (!file) return undefined;
  const { fsPath } = file as typeof file & { fsPath: string };
  const png = await sharp(fsPath)
    .resize(150, 150, { fit: "contain", background: "#0000" })
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

/** Draws the 1200 × 630 image that chat apps and social networks show for a link. */
export async function ogImage(page: Page, lang: Lang): Promise<Buffer> {
  const meta = metaOf(page, lang);
  const isHome = page.id === "home";
  const logo = await logoOf(page);
  const heading = isHome ? site.name : meta.name;
  const text = isHome ? site.headline[lang] : meta.description;

  const svg = await satori(
    box(
      {
        width: 1200,
        height: 630,
        boxSizing: "border-box",
        padding: 72,
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0a0f0c",
        color: "#e8efea",
        fontFamily: "latin, latin-ext",
      },
      [
        box(
          { color: "#4ade80", fontSize: 28 },
          `${site.alias}@${site.host}:~$`,
        ),
        box({ alignItems: "center", gap: 40 }, [
          ...(logo
            ? [
                box(
                  { background: "#eef3ef", borderRadius: 32, padding: 20 },
                  {
                    type: "img",
                    props: { src: logo, width: 150, height: 150 },
                  },
                ),
              ]
            : []),
          box({ flexDirection: "column", flex: 1, gap: 22 }, [
            box(
              {
                fontSize: heading.length > 14 ? 64 : 92,
                fontWeight: 700,
                letterSpacing: -3,
              },
              heading,
            ),
            box({ fontSize: 30, lineHeight: 1.45, color: "#a9b8ae" }, text),
          ]),
        ]),
        box(
          { justifyContent: "space-between", fontSize: 26, color: "#a9b8ae" },
          [
            box({}, isHome ? site.role[lang] : site.name),
            box(
              {},
              new URL(import.meta.env.SITE ?? site.url).host.replace(
                /^www\./,
                "",
              ),
            ),
          ],
        ),
      ],
    ) as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts: await fonts },
  );
  return sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
}
