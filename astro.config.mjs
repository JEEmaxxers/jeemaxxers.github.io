import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://jeemaxxers.github.io",
  base: "/",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [sitemap({ changefreq: "monthly", priority: 0.7 })],
  vite: { plugins: [tailwindcss()] },
});
