import { eamTopics, eamTopicPath } from "./content/products/eam-topics";
import { features as emsFeatures } from "./content/products/ems-features";
import { products } from "./content/catalogue";
import { engHubCollections } from "./content/enghub";
import { sections } from "./content/portal";

export const productNavigation = products.map((product) => ({
  label: product.name,
  href: `/apps/${product.slug}/`,
  description: product.slug === "dashflow" ? "Dashboard rotation for plant displays" : product.eyebrow,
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
  ...sections.map(({ slug, label }) => ({ label, href: `/${slug}/` })),
  { label: "Contact", href: "/contact/" },
];

export const engHubLinks = [
  { label: "Engineering tools", href: toolsDirectory.href },
  { label: "Engineering Guides", href: guidesDirectory.href },
  ...engHubCollections,
];

export const eamPricing = { label: "View EAM pricing", href: "/apps/eam/pricing/" };
export const fsmOverviewPath = "/apps/fsm/";
export const fsmPricing = { label: "FSM Pricing", href: fsmOverviewPath + "pricing/" };

export interface ProductMenuItem {
  label: string;
  href: string;
  sections: [id: string, label: string][];
}

export const eamNavigation = [
  {
    label: "EAM", href: "/apps/eam/",
    sections: [
      ["field-workflow", "Field workflow"], ["core-modules", "Explore EAM features"],
      ["asset-record", "CNC-01 example record"], ["asset-lifecycle", "Asset lifecycle"], ["faq", "FAQs"],
    ],
  },
  ...Object.values(eamTopics).map(topic => ({
    label: topic.menuLabel, href: eamTopicPath(topic), sections: topic.sections,
  })),
  { label: "EAM Pricing", href: eamPricing.href, sections: [] },
] satisfies ProductMenuItem[];

export const fsmNavigation: ProductMenuItem[] = [
  { label: "FSM overview", href: "#overview", sections: [] },
  {
    label: "Features", href: "#features",
    sections: [["benefits", "Business benefits"], ["service-comparison", "Traditional vs digital service"], ["platform-highlights", "Platform highlights"]],
  },
  { label: "Service lifecycle", href: "#lifecycle", sections: [["mobile-service", "Mobile field service"]] },
  { label: "Applications", href: "#applications", sections: [["customers", "Industries"], ["roles", "Service roles"]] },
  { label: "Installed base", href: "#installed-base", sections: [] },
  { label: "FAQ", href: "#faq", sections: [] },
  { ...fsmPricing, sections: [] },
];

export const emsOverviewPath = "/apps/ems/";
export const emsNavigation: ProductMenuItem[] = [
  { label: "EMS overview", href: "#overview", sections: [["introduction", "What is Procitec EMS?"]] },
  { label: "Features", href: "#features", sections: emsFeatures.map(f => ["feature-" + f.id, f.title]) },
  { label: "Benefits & uses", href: "#benefits", sections: [
    ["applications", "Energy applications"], ["customers", "Intended customers"], ["stakeholders", "Stakeholders"],
  ] },
  { label: "How EMS works", href: "#workflow", sections: [
    ["connectivity", "AIoT connectivity"], ["standards", "Energy management & standards"], ["eam-integration", "EAM integration"],
  ] },
  { label: "Why EMS?", href: "#why-ems", sections: [["faq", "Common questions"], ["enquiry", "Request a demo"]] },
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

export const appPaths = [
  "/apps/",
  ...products.map(({ slug }) => `/apps/${slug}/`),
  ...Object.values(eamTopics).map(eamTopicPath),
  eamPricing.href,
  fsmPricing.href,
];
