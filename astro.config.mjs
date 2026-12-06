import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// CI (GitHub Pages) passes SITE_URL and BASE_PATH; local builds fall back to the placeholder domain at the root.
export default defineConfig({
  site: process.env.SITE_URL || "https://puxin.me",
  base: process.env.BASE_PATH || "/",
  devToolbar: { enabled: false },
  integrations: [react(), sitemap()],
  markdown: {
    shikiConfig: {
      theme: "github-light",
      wrap: true,
    },
  },
});
