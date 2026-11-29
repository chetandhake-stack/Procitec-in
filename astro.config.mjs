import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://procitec.in",
  base: "/apps",
  trailingSlash: "always",
  output: "static",
  publicDir: "./static",
  vite: {
    plugins: [tailwindcss()],
    server: { strictPort: true },
  },
});
