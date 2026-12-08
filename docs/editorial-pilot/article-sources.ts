import type { MarkdownInstance } from 'astro';

interface Archive {
  title: string;
  description: string;
  category: string;
  source: { tags: string[] };
}

export interface ArticleFigure {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

interface ProposedArticle {
  figures: ArticleFigure[];
  scopeNote?: string;
  metaTitle?: string;
  metaDescription?: string;
}

const archives = import.meta.glob<MarkdownInstance<Archive>>('../blog-archive/*.md', { eager: true });
const proposals = import.meta.glob<MarkdownInstance<ProposedArticle>>('./content/integrated/*.md', { eager: true });

export function articleSources(file: string) {
  const archive = archives['../blog-archive/' + file];
  const proposal = proposals['./content/integrated/' + file];
  if (!archive || !proposal?.frontmatter.figures?.length) {
    throw new Error('Missing archived article, proposal or figure for ' + file);
  }
  return { archive, proposal };
}
