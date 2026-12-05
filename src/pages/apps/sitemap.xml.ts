import type { APIRoute } from "astro";
import { appPaths } from "@/lib/navigation";
import { sitemap } from "@/lib/sitemap";

export const GET: APIRoute = ({ site }) => sitemap(appPaths, site);
