import { existsSync, readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import { editorialReview } from "./docs/editorial-pilot/portal/server.mjs";
import legacyAppPaths from "./src/lib/content/legacy-app-paths.json" with { type: "json" };
import { legacyGuidesDestination, legacyGuidesPath } from "./src/lib/content/legacy-guide-links.ts";

const appTargets = new Map(Object.entries(legacyAppPaths));

// Serve the static artifact with the same directory URLs and 404 response as Nginx.
export default defineConfig({
  appType: "custom",
  preview: { host: "127.0.0.1", port: 4322, strictPort: true },
  plugins: [
    {
      name: "portal-preview",
      configurePreviewServer(server) {
        const dist = fileURLToPath(new URL("./dist", import.meta.url));
        server.middlewares.use(editorialReview(fileURLToPath(new URL("./", import.meta.url))));
        server.middlewares.use((req, res, next) => {
          const url = URL.parse(req.url, "http://localhost");
          if (!url || url.pathname.startsWith("//") || !["GET", "HEAD"].includes(req.method)) return next();
          let directory;
          try {
            directory = resolve(dist, "." + decodeURIComponent(url.pathname));
          } catch {
            return next();
          }
          if (directory !== dist && !directory.startsWith(dist + sep)) return next();
          const index = resolve(directory, "index.html");
          if (!existsSync(index)) return next();

          let path = url.pathname;
          let search = url.search;
          let fragment = "";
          const directoryUrl = path.endsWith("/") ? path : path + "/";
          const appTarget = appTargets.get(directoryUrl);
          if (appTarget) {
            path = appTarget;
          } else if (/^\/(guides|knowledge|tools)(\/|$)/.test(path)) {
            const redirect = /<meta http-equiv="refresh" content="0;url=(\/enghub\/[^"]*)">/.exec(readFileSync(index, "utf8"));
            if (redirect) {
              const destination = redirect[1] === legacyGuidesPath
                ? legacyGuidesDestination(url)
                : new URL(redirect[1], url);
              path = destination.pathname;
              fragment = destination.hash;
              if (redirect[1] === legacyGuidesPath) search = destination.search;
            }
          } else if (/^\/enghub\/+(guides|tools)(\/|$)/.test(path)) {
            path = path.replace(/\/{2,}/g, "/");
          }
          if (!path.endsWith("/")) path += "/";
          if (path !== url.pathname) {
            res.writeHead(301, { Location: path + search + fragment });
            res.end();
            return;
          }
          req.url = url.pathname + "index.html" + url.search;
          next();
        });
        return () =>
          server.middlewares.use((req, res) => {
            const errorPage = req.url?.startsWith("/apps/") ? "apps/404.html" : "404.html";
            const html = readFileSync(resolve(dist, errorPage));
            res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
            res.end(html);
          });
      },
    },
  ],
});
