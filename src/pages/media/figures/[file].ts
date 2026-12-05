import type { APIRoute } from "astro";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { reviewedGuides } from "@/lib/content/guides";

export function getStaticPaths() {
  const sources = new Set(reviewedGuides.flatMap(guide => guide.figures.map(figure => figure.src)));
  return [...sources].map(src => {
    const file = /^\/figures\/([\w-]+\.(?:jpg|png|svg|webp))$/.exec(src)?.[1];
    if (!file) throw new Error("Invalid published guide figure: " + src);
    return { params: { file }, props: { file } };
  });
}

export const GET: APIRoute = async ({ props }) => {
  const bytes = await readFile(resolve("docs/editorial-pilot/public/figures", props.file));
  return new Response(new Uint8Array(bytes));
};
