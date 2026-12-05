export const engHubCollections = [
  {
    slug: "insights",
    label: "Insights",
    icon: "lightbulb",
    description: "Industry trends, technology comparisons and case studies.",
    intro: "Compare shift energy use, prioritize compressed air repairs and weigh the trade-offs of a plant microgrid.",
    guideIds: ["shift-energy", "compressed-air-leak-cost", "microgrid-feasibility"],
  },
  {
    slug: "resources",
    label: "Resources",
    icon: "folder_open",
    description: "SOPs, checklists, templates, technical references and specifications.",
    intro: "Find a meter-reading checklist, a maintenance handover guide and a reference for protection relay device numbers.",
    guideIds: ["meter-reading-checklist", "maintenance-handover", "ansi-device-numbers"],
  },
].map(section => ({ ...section, href: `/enghub/${section.slug}/` }));
