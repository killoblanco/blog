// @ts-check
import cloudflare from "@astrojs/cloudflare";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { remarkMermaid } from "./plugins/remark-mermaid.mjs";
import { remarkReadingTime } from "./plugins/remark.mjs";
import mermaid from "astro-mermaid";

// https://astro.build/config
export default defineConfig({
  site: "https://blog.kamilo.dev",
  integrations: [
    mermaid({ theme: "default", autoTheme: true }),
    mdx({ extendMarkdownConfig: true }),
    sitemap(),
    react(),
  ],

  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },

    imageService: "passthrough",
  }),

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    syntaxHighlight: {
      type: "shiki",
    },
    // remarkPlugins: [remarkReadingTime],
  },

  // i18n: {
  //   locales: ["es"],
  //   defaultLocale: "es",
  //   routing: {
  //     prefixDefaultLocale: false,
  //   },
  // },
});
