import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { site } from "./src/config/site";

export default defineConfig({
  site: process.env.SITE_URL || site.url,
  trailingSlash: "never",
  // One small stylesheet inside each page is faster than a second request.
  build: { inlineStylesheets: "always" },
  vite: { plugins: [tailwindcss()] },
});
