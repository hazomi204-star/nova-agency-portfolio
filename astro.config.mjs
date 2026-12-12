// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

// GitHub Pages hosts this project under /nova-agency-portfolio/
export default defineConfig({
  site: "https://hazomi204-star.github.io",
  base: "/nova-agency-portfolio",
  trailingSlash: "always",
  integrations: [tailwind(), react()],
  vite: {
    resolve: {
      alias: {
        "@": "/src",
        "@components": "/src/components",
      },
    },
  },
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
  server: {
    host: true,
    port: 4321,
  },
});
