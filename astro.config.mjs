// @ts-check
import cloudflare from "@astrojs/cloudflare";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { remarkReadingTime } from "./plugins/remark.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://blog.kamilo.dev",
  integrations: [mdx(), sitemap(), react()],

  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },

    imageService: "passthrough",
  }),

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: { remarkPlugins: [remarkReadingTime] },

  // i18n: {
  //   locales: ["es"],
  //   defaultLocale: "es",
  //   routing: {
  //     prefixDefaultLocale: false,
  //   },
  // },
});
