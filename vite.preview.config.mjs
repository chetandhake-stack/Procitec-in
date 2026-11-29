import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { defineConfig } from "vite";
import { mainNavigation } from "./src/lib/navigation.ts";
import { products } from "./src/lib/content/catalogue.ts";

const paths = new Set([
  ...mainNavigation.map(({ href }) => href),
  ...products.map(({ slug }) => `/apps/${slug}/`),
]);

// Serve the static artifact with the same directory URLs and 404 response as Nginx.
export default defineConfig({
  base: "/apps/",
  appType: "custom",
  preview: { host: "127.0.0.1", port: 3000, strictPort: true },
  plugins: [
    {
      name: "product-preview",
      configurePreviewServer(server) {
        const notFound = readFileSync(
          new URL("./dist/404.html", import.meta.url),
        );
        server.middlewares.use((req, res, next) => {
          const url = URL.parse(req.url, "http://localhost");
          if (!url || !["GET", "HEAD"].includes(req.method)) return next();
          const target = url.pathname === "/" ? "/apps/" : url.pathname + "/";
          if (paths.has(target)) {
            res.writeHead(301, { Location: target + url.search });
            res.end();
            return;
          }
          if (paths.has(url.pathname))
            req.url = url.pathname + "index.html" + url.search;
          next();
        });
        return () =>
          server.middlewares.use((_req, res) => {
            res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
            res.end(notFound);
          });
      },
    },
  ],
});
