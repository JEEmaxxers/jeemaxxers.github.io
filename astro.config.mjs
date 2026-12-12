import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://jeemaxxers.github.io",
  base: "/",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [
    sitemap({
      changefreq: "weekly",
      priority: 0.7,
      lastmod: new Date(),
      // The test runner is a room, not a page: it has no content of its own until a paper is drawn.
      filter: (page) => !/\/test-simulator\/run\//.test(page),
      serialize(item) {
        const u = new URL(item.url);
        // The pages that change as chapters go live deserve a higher priority than the long tail.
        if (u.pathname === "/") item.priority = 1.0;
        else if (/^\/(solved-pyq|test-simulator)\/?$/.test(u.pathname)) item.priority = 0.9;
        else if (/^\/[a-z-]+\/?$/.test(u.pathname)) item.priority = 0.9;
        else if (/\/solved-pyq\//.test(u.pathname)) item.priority = 0.8;
        else if (/\/(privacy|terms|copyright|contact)\//.test(u.pathname)) { item.priority = 0.3; item.changefreq = "yearly"; }
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
