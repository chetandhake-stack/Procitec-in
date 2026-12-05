import { applicationEnquiryHref } from "@/lib/site";
import { fsmProduct } from "./products/fsm";
import type { ProductContent } from "@/lib/types/app";

export const products: ProductContent[] = [
  {
    slug: "eam",
    name: "EAM",
    eyebrow: "Enterprise Asset Manager",
    status: "Live",
    summary:
      "Live enterprise asset management for industrial teams that need asset records, maintenance execution, mobile access, and controlled operational visibility.",
    description:
      "Procitec EAM helps industrial teams manage assets, planned maintenance, work execution, documents, and operational visibility with a clear application-first workflow.",
    keyBenefit:
      "Improve asset reliability with structured maintenance control, field-ready access, and clearer asset history.",
    audience: [
      "Plant heads",
      "Maintenance managers",
      "Engineering teams",
      "Multi-site industrial operations",
    ],
    benefits: [
      "Clearer visibility into asset status and maintenance priorities",
      "Structured work execution for teams managing complex equipment",
      "Operational context that supports better planning and faster response",
      "Mobile-friendly access for repeat plant and field use",
      "Document and component context that keeps asset information easier to review",
    ],
    capabilities: [
      {
        title: "Asset hierarchy and records",
        description:
          "Organize plant, area, line, machine, component, document, and maintenance context in structured asset records.",
      },
      {
        title: "Preventive work and execution",
        description:
          "Support preventive maintenance, work orders, inspections, assigned tasks, and follow-through with consistent workflows.",
      },
      {
        title: "Field-ready mobile use",
        description:
          "Support mobile and PWA-oriented access so plant users can review asset information without staying at a desk.",
      },
      {
        title: "Operational review",
        description:
          "Keep stakeholders aligned with downtime, history, follow-up activity, and clearer status visibility across sites.",
      },
    ],
    industries: ["Manufacturing", "Process plants", "Infrastructure operations"],
    primaryCta: {
      label: "Open EAM",
      href: "https://eam.procitec.io/",
    },
    secondaryCta: {
      label: "Talk to Expert",
      href: applicationEnquiryHref,
    },
    seo: {
      title: "Enterprise Asset Management Software for Industrial Plants",
      description:
        "Explore Procitec EAM for industrial asset visibility, maintenance workflows, and reliability-focused operations.",
    },
    faq: [
      {
        question: "What is Procitec EAM used for?",
        answer:
          "Procitec EAM is used to manage industrial assets, maintenance visibility, and execution workflows in one structured application.",
      },
      {
        question: "Who should use Procitec EAM?",
        answer:
          "It is suited to plant heads, maintenance managers, and engineering teams responsible for asset performance and maintenance control.",
      },
    ],
  },
  {
    slug: "ems",
    name: "EMS",
    eyebrow: "Energy Management System",
    status: "Coming Soon",
    summary:
      "Energy monitoring and performance visibility designed for industrial environments that need practical insight.",
    description:
      "Procitec EMS is planned as the energy intelligence layer of the Procitec application platform, helping teams monitor performance and act on meaningful energy signals.",
    keyBenefit: "Improve energy visibility and focus action where efficiency gains are real.",
    audience: [
      "Energy managers",
      "Plant leadership",
      "Operational excellence teams",
      "Industrial sites tracking energy performance",
    ],
    benefits: [
      "Centralized energy visibility for industrial operations",
      "Structured monitoring that supports quicker identification of waste or variation",
      "A clearer path from energy data to action",
    ],
    capabilities: [
      {
        title: "Energy monitoring",
        description:
          "Track energy performance in a cleaner, more structured application experience.",
      },
      {
        title: "Operational insight",
        description:
          "Support teams with information that is easier to review, compare, and discuss.",
      },
      {
        title: "Scalable platform fit",
        description:
          "Extend the Procitec product platform with a dedicated application for energy intelligence.",
      },
    ],
    industries: ["Manufacturing", "Utilities", "Energy-intensive operations"],
    primaryCta: {
      label: "Book Demo",
      href: applicationEnquiryHref,
    },
    seo: {
      title: "Energy Management System for Industrial Operations",
      description:
        "Review the planned Procitec EMS direction for energy monitoring, operational visibility, and industrial efficiency improvement.",
    },
    faq: [
      {
        question: "What will Procitec EMS focus on?",
        answer:
          "Procitec EMS is planned to focus on industrial energy monitoring, performance visibility, and action-oriented energy intelligence.",
      },
      {
        question: "Who is Procitec EMS for?",
        answer:
          "It is intended for energy managers, plant leadership, and teams responsible for improving industrial energy performance.",
      },
    ],
  },
  fsmProduct,
  {
    slug: "dashflow",
    name: "DashFlow",
    eyebrow: "Dashboard Automation Display Tool",
    status: "Live",
    summary:
      "Automated fullscreen IoT dashboard rotation for TV displays, control rooms, and continuous plant visibility.",
    description:
      "Procitec DashFlow is a Chrome-based dashboard automation tool that turns IoT dashboards into fullscreen rotating displays, helping teams keep live plant, energy, utility, and operational KPIs visible without manual clicks.",
    keyBenefit:
      "Keep critical dashboards visible on shared screens with reliable fullscreen rotation, customer branding, and low-friction daily operation.",
    audience: [
      "Plant operations teams",
      "Energy managers",
      "Control room operators",
      "Production supervisors",
      "Management review teams",
    ],
    benefits: [
      "Automatically cycle selected dashboards and charts without manual navigation",
      "Keep plant, energy, and utility KPIs visible on TV displays and shared monitoring screens",
      "Support customer-branded display setups with logo upload for different sites or departments",
      "Resume rotation after browser refresh for more reliable long-running display operation",
      "Simplify wall-screen monitoring with configurable timing, spacing, and safe stop control across active tabs",
      "Improve visibility into missing or abnormal dashboards through built-in console diagnostics",
    ],
    capabilities: [
      {
        title: "Automated dashboard rotation",
        description:
          "Cycle selected IoT dashboards and charts automatically in a fullscreen TV-style display mode.",
      },
      {
        title: "Display control and timing",
        description:
          "Configure chart timing, layout spacing, and clean control sections for more practical day-to-day operation.",
      },
      {
        title: "Customer branding",
        description:
          "Upload customer-specific logos so display screens can align with plant, department, or client branding needs.",
      },
      {
        title: "License-key activation",
        description:
          "Support offline annual license activation today, with server-based activation available as a future control layer.",
      },
      {
        title: "Resilient shared-screen operation",
        description:
          "Auto-resume after refresh, show a running-state indicator, and safely stop active dashboard tabs when needed.",
      },
    ],
    industries: [
      "Manufacturing",
      "Energy monitoring",
      "Industrial IoT operations",
      "Utility and plant monitoring",
    ],
    primaryCta: {
      label: "Book Demo",
      href: applicationEnquiryHref,
    },
    seo: {
      title: "Automated IoT Dashboard TV Display Tool for Plants and Control Rooms",
      description:
        "Explore Procitec DashFlow for fullscreen IoT dashboard rotation, customer-branded display screens, license activation, and continuous KPI visibility.",
    },
    faq: [
      {
        question: "What is Procitec DashFlow used for?",
        answer:
          "Procitec DashFlow is used to turn IoT dashboards into automated fullscreen TV displays that rotate selected charts and widgets without manual navigation.",
      },
      {
        question: "Where is DashFlow useful?",
        answer:
          "It is suited to shopfloor displays, control rooms, energy monitoring screens, management dashboards, and customer-facing KPI displays where live visibility matters.",
      },
      {
        question: "Can DashFlow support customer branding?",
        answer:
          "Yes. DashFlow supports customer-specific PNG logo upload so plants, departments, or client installations can use a branded display experience.",
      },
      {
        question: "How does DashFlow handle licensing?",
        answer:
          "DashFlow supports offline license-key activation, with each license valid for one year from activation. Server-based activation can be added later for stricter centralized control.",
      },
    ],
  },
];

const reserved = new Set(["ibm", "platform", "support", "contact", "404"]);
for (const product of products) {
  if (!/^[a-z][a-z0-9-]*$/.test(product.slug) || reserved.has(product.slug)) {
    throw new Error(`Invalid, duplicate, or reserved product slug: ${product.slug}`);
  }
  reserved.add(product.slug);
}
