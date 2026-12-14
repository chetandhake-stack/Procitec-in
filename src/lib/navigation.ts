import { eamTopics, eamTopicPath } from "./content/products/eam-topics";
import { fsmOverviewPath, fsmTopics, fsmTopicPath } from "./content/products/fsm-topics";
import { features as emsFeatures } from "./content/products/ems-features";
import { enquiryHref } from "./site";
import { products } from "./content/catalogue";
import { engHubCollections } from "./content/enghub";
import { shareCards } from "./seo/share-cards";

export const productNavigation = products.map((product) => ({
  label: product.name,
  href: `/apps/${product.slug}/`,
  description: product.slug === "dashflow" ? "Dashboard rotation for plant displays"
    : product.eyebrow,
}));

export const guidesDirectory = {
  label: "Guides", href: "/enghub/guides/",
  description: "Browse engineering articles on switchgear, electrical safety, energy management, and power quality.",
};
export const toolsDirectory = {
  label: "Tools", href: "/enghub/tools/",
  description: "Calculate energy use, electricity costs, and peak demand, or compare energy use across shifts.",
};
export const engHub = {
  label: "EngHub", href: "/enghub/" as const,
  children: [
    { label: guidesDirectory.label, href: guidesDirectory.href, icon: "menu_book", description: "Technical articles, tutorials and implementation guides." },
    { label: toolsDirectory.label, href: toolsDirectory.href, icon: "calculate", description: "Engineering calculators, interactive utilities and converters." },
    ...engHubCollections,
  ],
};

export const mainNavigation = [
  { label: "Applications", href: "/apps/", children: productNavigation },
  engHub,
] as const;

export const corporatePages = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const engHubLinks = [
  { label: "Engineering tools", href: toolsDirectory.href },
  { label: "Engineering Guides", href: guidesDirectory.href },
  ...engHubCollections,
];

export const eamOverviewPath = "/apps/eam/";
export const eamLandingPagesPath = eamTopicPath(eamTopics.applications) + "landing-pages/";
export const eamCampaigns = Object.entries(shareCards).flatMap(([path, card]) =>
  path.startsWith(eamOverviewPath) && card.portraitPoster
    ? [{ path, title: card.headline.join(" "), summary: card.portraitPoster.shareSummary }]
    : [],
);
export const eamPricing = { label: "View EAM pricing", href: eamOverviewPath + "pricing/" };
export { fsmOverviewPath };
const fsmPricing = { label: "FSM Pricing", href: fsmOverviewPath + "pricing/" };

export interface ProductMenuItem {
  label: string;
  href: string;
  sectionId?: string;
  sections: [id: string, label: string][];
}

export const eamOverviewSections = {
  "switchboard-workflow": "Illustrative EAM workflow",
  "at-a-glance": "EAM at a glance",
  "why-procitec-eam": "Why Procitec EAM?",
  "field-workflow": "Field workflow",
  "core-modules": "Explore EAM features",
  "asset-record": "CNC-01 example record",
  "asset-lifecycle": "Asset lifecycle",
  "business-benefits": "Business benefits",
  "equipment-relationships": "Equipment relationships",
  "eam-teams": "Intended customers",
  faq: "FAQs",
  enquiry: "Request a demo",
};

export const eamNavigation = [
  {
    label: "EAM", href: eamOverviewPath, sectionId: "overview",
    sections: [
      ["at-a-glance", eamOverviewSections["at-a-glance"]],
      ["field-workflow", "Features & workflow"],
      ["asset-record", "Asset records & lifecycle"],
      ["business-benefits", "Benefits & fit"],
    ],
  },
  ...Object.values(eamTopics).map(topic => ({
    label: topic.menuLabel, href: eamTopicPath(topic), sections: topic.sections,
  })),
  { label: "EAM Pricing", href: eamPricing.href, sections: [] },
] satisfies ProductMenuItem[];

export const fsmOverviewSections = {
  lifecycle: "Service lifecycle",
  features: "Explore FSM",
  "installed-base": "Installed base",
  benefits: "Benefits & fit",
  faq: "FAQs",
};

export const fsmNavigation = [
  {
    label: "FSM Overview", href: fsmOverviewPath, sectionId: "overview",
    sections: [
      ["lifecycle", fsmOverviewSections.lifecycle],
      ["features", fsmOverviewSections.features],
      ["installed-base", fsmOverviewSections["installed-base"]],
      ["benefits", fsmOverviewSections.benefits],
      ["faq", fsmOverviewSections.faq],
    ],
  },
  ...fsmTopics.map(topic => ({
    label: topic.label, href: fsmTopicPath(topic),
    sections: topic.sections.map(({ id, label }): [string, string] => [id, label]),
  })),
  { ...fsmPricing, sections: [] },
] satisfies ProductMenuItem[];

export const emsOverviewPath = "/apps/ems/";
export const emsNavigation: ProductMenuItem[] = [
  { label: "EMS overview", href: "#overview", sections: [["introduction", "What is Procitec EMS?"]] },
  { label: "Features", href: "#features", sections: emsFeatures.map(f => ["feature-" + f.id, f.title]) },
  { label: "Benefits & uses", href: "#benefits", sections: [
    ["applications", "Energy applications"], ["customers", "Intended customers"], ["stakeholders", "Stakeholders"],
  ] },
  { label: "How EMS works", href: "#workflow", sections: [
    ["connectivity", "Site requirements"], ["standards", "Energy management & standards"], ["eam-integration", "Maintenance follow-up"],
  ] },
  { label: "Why EMS?", href: "#why-ems", sections: [["faq", "Common questions"]] },
  { label: "Contact us", href: enquiryHref("ems"), sectionId: "enquiry", sections: [] },
];

export const dashflowOverviewPath = "/apps/dashflow/";
export const dashflowNavigation: ProductMenuItem[] = [
  { label: "DashFlow overview", href: "#overview", sections: [["introduction", "What is DashFlow?"]] },
  { label: "Features", href: "#features", sections: [] },
  { label: "Benefits & uses", href: "#benefits", sections: [
    ["applications", "Applications"], ["customers", "Intended customers"], ["roles", "Operational roles"],
  ] },
  { label: "How DashFlow works", href: "#workflow", sections: [
    ["architecture", "Deployment architecture"], ["visualizations", "Dashboard visualizations"],
  ] },
  { label: "Comparison", href: "#comparison", sections: [["ecosystem", "Procitec ecosystem"]] },
  { label: "FAQ", href: "#faq", sections: [["enquiry", "Book a demo"]] },
];

function overviewSectionLabels(items: ProductMenuItem[]): Record<string, string> {
  const labels = new Map<string, string>();
  for (const { href, label, sections } of items) {
    if (href.startsWith("#")) labels.set(href.slice(1), label);
    for (const [id, sectionLabel] of sections) labels.set(id, sectionLabel);
  }
  return Object.fromEntries(labels);
}

export const emsOverviewSections = overviewSectionLabels(emsNavigation);
export const dashflowOverviewSections = overviewSectionLabels(dashflowNavigation);

export const appPaths = [
  "/apps/",
  ...products.map(({ slug }) => `/apps/${slug}/`),
  ...Object.values(eamTopics).map(eamTopicPath),
  eamPricing.href,
  eamLandingPagesPath,
  ...eamCampaigns.map(({ path }) => path),
  ...fsmTopics.map(fsmTopicPath),
  fsmPricing.href,
];
