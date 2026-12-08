import { getCollection, render } from "astro:content";
import { guideLabelSlug } from "./guide-tags";
import { articleSources } from "../../../docs/editorial-pilot/article-sources";
import { publishedGuideEntries } from "../../../docs/editorial-pilot/catalogue";

export const reviewedGuides = publishedGuideEntries.map(({ slug, file, category }) => {
  const { archive, proposal } = articleSources(file);
  const { title, description, source } = archive.frontmatter;
  return {
    id: slug, data: { title, description, category, related: undefined },
    metaTitle: proposal.frontmatter.metaTitle ?? title,
    metaDescription: proposal.frontmatter.metaDescription ?? description,
    sourceTags: source.tags,
    reviewed: true, figures: proposal.frontmatter.figures, scopeNote: proposal.frontmatter.scopeNote,
    content: () => ({ Content: proposal.Content }),
  };
});

export async function getPublishedGuides() {
  const guides = (await getCollection("knowledge")).map(entry => ({
    id: entry.id, data: entry.data, metaTitle: entry.data.title, metaDescription: entry.data.description,
    reviewed: false, figures: [], scopeNote: undefined,
    sourceTags: entry.data.tags, content: () => render(entry),
  }));
  const articles = [...guides, ...reviewedGuides];
  if (articles.some(article => article.id === "topics")) {
    throw new Error("The guide slug 'topics' is reserved for a legacy redirect");
  }
  if (new Set(articles.map(article => article.id)).size !== articles.length) {
    throw new Error("Published guides must have unique URL slugs");
  }
  const categoryKey = (article: (typeof articles)[number]) => article.data.category.trim().replace(/\s*·\s*/g, " · ");
  const byCategory = Map.groupBy(articles, categoryKey);
  return articles.map(article => {
    const category = categoryKey(article);
    const labels = category.split(" · ");
    const slugs = labels.map(guideLabelSlug);
    if (slugs.length > 2 || slugs.some(slug => !slug)) throw new Error(`Invalid guide category: ${category}`);
    const categoryLinks = labels.map((label, index) => ({
      label,
      listingSlug: index === 1 && byCategory.get(category)?.length === 1 ? null : slugs.slice(0, index + 1).join("/"),
    }));
    return { ...article, categoryLinks };
  });
}

export function guideCategoryPath(slug: string) {
  return `/enghub/guides/categories/${slug}/`;
}

export function groupGuidesByCategory(guides: Awaited<ReturnType<typeof getPublishedGuides>>) {
  const groups = new Map<string, { label: string; slug: string; articles: typeof guides }>();
  for (const guide of guides) {
    for (const [index, link] of guide.categoryLinks.entries()) {
      const slug = link.listingSlug;
      if (!slug) continue;
      const label = guide.categoryLinks.slice(0, index + 1).map(part => part.label).join(" · ");
      let group = groups.get(slug);
      if (!group) {
        group = { label, slug, articles: [] };
        groups.set(slug, group);
      } else if (group.label !== label) {
        throw new Error(`Guide categories "${group.label}" and "${label}" share the URL ${slug}`);
      }
      group.articles.push(guide);
    }
  }
  for (const group of groups.values()) group.articles.sort((a, b) => a.data.title.localeCompare(b.data.title));
  return [...groups.values()];
}

export function groupGuidesByOriginalTag(guides: Awaited<ReturnType<typeof getPublishedGuides>>) {
  const labels = [...new Set(guides.flatMap(guide => guide.sourceTags ?? []))];
  const groups = labels.sort((a, b) => a.localeCompare(b, "en")).map(label => ({
    label, slug: guideLabelSlug(label),
    articles: guides.filter(guide => guide.sourceTags?.includes(label))
      .sort((a, b) => a.data.title.localeCompare(b.data.title)),
  }));
  if (groups.some(group => !group.slug) || new Set(groups.map(group => group.slug)).size !== groups.length) {
    throw new Error("Original article tags must have distinct, nonempty URL slugs");
  }
  return groups;
}
