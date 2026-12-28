import type { APIRoute, InferGetStaticPropsType } from "astro";
import { ogImage } from "../../../lib/og-image";
import { localizedPages } from "../../../lib/routes";

export const getStaticPaths = () =>
  localizedPages.map(({ page, lang }) => ({
    params: { lang, name: page.id === "project" ? page.project.slug : page.id },
    props: { page, lang },
  }));

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props }) =>
  new Response(new Uint8Array(await ogImage(props.page, props.lang)), {
    headers: { "Content-Type": "image/png" },
  });
