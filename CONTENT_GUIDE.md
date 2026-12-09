# Content Guide

## Writing Style
- Clear
- Direct
- Trustworthy
- Engineering-led
- Business-friendly

## Avoid
- Buzzwords
- Over-promising
- Vague language
- Startup hype tone

## Emphasize
- Reliability
- Efficiency
- Visibility
- Asset intelligence
- Energy intelligence
- Industrial operations

## Tone Examples

### Good
"Improve asset reliability and reduce downtime."

### Bad
"Revolutionize your digital transformation journey."

## CTA Style
- Book Demo
- Talk to Expert
- Explore Application

## Engineering Guides

Copy the [article template](docs/guides/article-template.md) into
[`src/content/knowledge/`](src/content/knowledge/). Use a unique, lowercase,
hyphenated filename such as `meter-reading-checklist.md`, which becomes
`/enghub/guides/meter-reading-checklist/`. Use `.mdx` if the article needs an Astro
component. Both formats use the same frontmatter.

The shared article layout places an optional image block after the title block with its Category, summary and any Tags, followed by the article body. Keep captions with their images and put technical examples beside the relevant definition or table. The [Editorial Review workflow](docs/editorial-pilot/README.md#engineering-article-editions) describes how to prepare an archive-preserving proposal and promote the reviewed article to the published directory using the same source.

Reviewed guides normally use their archived title and summary for search and link previews. If two guides would have indistinguishable metadata, set `metaTitle` or `metaDescription` in the corresponding integrated Markdown frontmatter. The visible article retains its reviewed title and lead. The route check verifies unique document titles and meta descriptions across the root sitemap.

The public [EngHub editorial policy](https://procitec.in/enghub/editorial-policy/) explains source selection, assumptions, archive review and corrections. Published guide pages link to it. Guide publication and revision dates stay in the internal archive. Public guide HTML and article metadata omit these dates. Place the editorial policy link outside the reviewed article. EngHub does not publish contributor details.

### Article classifications

| Classification | Source and purpose | Where readers see it |
| --- | --- | --- |
| **Category** | Each guide has one parent category in `category`, optionally followed by a subcategory, as in `Switchgear · Insulation coordination`. | Shown above the article title. Guides home lists each parent Category with its article count. On result cards, the parent links to its article list. A subcategory links to its list or directly to its sole article. |
| **Tags** | Original WordPress labels from `source.tags` on imported posts. Locally authored guides may supply a `tags` array of Tag labels. | All assigned Tags appear in the article header when available. Guides home shows the [46 selected Tags](src/lib/content/guide-home-tags.json) alphabetically with article counts. |

Category and Tag results use the same article-card layout below the link back to Guides. Every guide is reachable through its parent Category. The [original article tag register](docs/guides/original-article-tags.md) preserves the original Tags and historical Topic assignments.

### Publishing checklist

- Replace all placeholders. Keep the title task-specific and the description to one sentence.
- Choose the existing parent Category that best describes the article. Add a subcategory after a middle dot when useful. For optional Tags, use the established label spelling.
- Start body headings at `##`. The article layout supplies the `H1` from the title.
- Check every link, including the related action. Use a site-relative path starting with `/` for `related.href`.
- Run `npm run build` and `npm run check:routes`. After the build completes, refresh the [local Guides index](http://127.0.0.1:4322/enghub/guides/) to see the new article. The preview can stay running through the rebuild.
- Select the parent Category on Guides home and confirm the new article appears once. Open the article and follow each assigned Tag to check its listing.
