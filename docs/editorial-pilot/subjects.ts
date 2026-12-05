import { articleSources } from './article-sources';
import { catalogue } from './catalogue';
import Eam from './content/Eam.astro';
import eamSource from './content/Eam.astro?raw';
import { Content as EamOriginal, frontmatter as eamArchive } from './content/eam-before.md';

const sources = import.meta.glob<string>('./content/integrated/*.md', { query: '?raw', import: 'default', eager: true });

export const pages = catalogue.map(entry => {
  if (entry.slug === 'eam') {
    return {
      ...entry, component: Eam, source: eamSource,
      title: 'Procitec EAM for plant maintenance',
      lead: 'See which work belongs to an asset, who has it, and where it stands at shift change. Follow one cooling-water pump from its equipment record to an assigned work order.',
      version: { current: eamArchive.title, original: EamOriginal },
    };
  }

  const { archive, proposal: draft } = articleSources(entry.file);
  const path = './content/integrated/' + entry.file;
  const metadata = archive.frontmatter;
  return {
    ...entry, component: draft.Content, source: sources[path], figures: draft.frontmatter.figures,
    title: metadata.title, lead: metadata.description, scopeNote: draft.frontmatter.scopeNote,
    version: { current: metadata.title, original: archive.Content, metadata },
  };
});
