import { defineConfig } from "astro/config";
import { execFileSync } from "node:child_process";
import { fileURLToPath, URL } from "node:url";
import { shareCardIntegration } from "./scripts/share-cards.ts";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import legacyAppPaths from "./src/lib/content/legacy-app-paths.json" with { type: "json" };
import legacyGuideTopics from "./src/lib/content/legacy-guide-topics.json" with { type: "json" };
import { tools } from "./src/lib/content/tools.ts";

export default defineConfig({
  site: "https://procitec.in",
  trailingSlash: "always",
  output: "static",
  integrations: [
    mdx(),
    shareCardIntegration(),
    {
      name: "homepage-motion-demo",
      hooks: {
        "astro:config:setup": ({ command, injectRoute }) => {
          if (command === "dev") {
            injectRoute({
              pattern: "/demo/homepage-motion/",
              entrypoint: new URL("./src/previews/HomepageMotion.astro", import.meta.url),
            });
            injectRoute({
              pattern: "/demo/homepage-motion/signal-sweep/",
              entrypoint: new URL("./src/previews/HomepageMotion.astro", import.meta.url),
            });
            injectRoute({
              pattern: "/demo/homepage-motion/light-gallery/",
              entrypoint: new URL("./src/previews/HomepageMotion.astro", import.meta.url),
            });
          }
        },
      },
    },
    {
      name: "check-open-graph-titles",
      hooks: {
        "astro:build:done": ({ dir }) => {
          const checker = fileURLToPath(new URL("./scripts/check_routes.py", import.meta.url));
          execFileSync("python3", [checker, "--og-titles", fileURLToPath(dir)], { stdio: "inherit" });
        },
      },
    },
  ],
  experimental: { redirectPage: true },
  redirects: {
    ...legacyAppPaths,
    "/guides/[slug]": "/enghub/guides/[slug]",
    "/guides/categories/[...category]": "/enghub/guides/categories/[...category]",
    "/guides/tags/original/[tag]": "/enghub/guides/tags/original/[tag]",
    "/tools/": "/enghub/tools/",
    ...Object.fromEntries(tools.map(({ href }) => [href.slice("/enghub".length), href])),
    "/guides/topics/": "/enghub/guides/#categories-heading",
    ...Object.fromEntries(Object.entries(legacyGuideTopics).map(([slug, target]) => [`/guides/tags/${slug}/`, target])),
    "/knowledge/": "/enghub/guides/",
    "/knowledge/[slug]": "/enghub/guides/[slug]",
  },
  publicDir: "./static",
  build: { assets: "apps/_astro" },
  vite: {
    plugins: [tailwindcss()],
    server: { strictPort: true },
  },
});
