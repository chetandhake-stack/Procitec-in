import type { APIRoute } from "astro";
import { getPublishedGuides, groupGuidesByCategory, groupGuidesByOriginalTag, guideCategoryPath } from "@/lib/content/guides";
import { originalTagPath } from "@/lib/content/guide-tags";
import { appPaths, corporatePages, engHub } from "@/lib/navigation";
import { tools } from "@/lib/content/tools";
import { sitemap } from "@/lib/sitemap";

export const GET: APIRoute = async ({ site }) => {
  const articles = await getPublishedGuides();
  return sitemap([
    ...corporatePages.map(({ href }) => href), engHub.href, "/enghub/editorial-policy/", ...engHub.children.map(({ href }) => href),
    ...tools.map(({ href }) => href),
    ...groupGuidesByOriginalTag(articles).map(({ label }) => originalTagPath(label)),
    ...groupGuidesByCategory(articles).map(({ slug }) => guideCategoryPath(slug)),
    ...articles.map(({ id }) => `/enghub/guides/${id}/`), ...appPaths,
  ], site);
};
