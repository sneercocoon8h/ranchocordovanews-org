import { defineConfig } from "astro/config";
import { site } from "./site.config.mjs";

export default defineConfig({
  site: site.origin,
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  vite: {
    envPrefix: "PUBLIC_",
  },
});
