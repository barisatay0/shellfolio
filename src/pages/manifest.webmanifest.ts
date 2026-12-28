import type { APIRoute } from "astro";
import { site } from "../config/site";

export const GET: APIRoute = () =>
  Response.json({
    name: site.name,
    short_name: site.name,
    start_url: "/",
    display: "browser",
    background_color: "#0a0f0c",
    theme_color: "#0a0f0c",
    icons: [192, 512].map((size) => ({
      src: `/icon-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
  });
