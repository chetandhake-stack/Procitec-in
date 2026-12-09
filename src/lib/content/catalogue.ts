import { features as emsFeatures } from "./products/ems-features";
import { enquiryHref } from "@/lib/site";
import { faq as dashflowFaq, seo as dashflowSeo } from "./products/dashflow";
import { fsmProduct } from "./products/fsm";
import type { ProductContent } from "@/lib/types/app";

export const products: ProductContent[] = [
  {
    slug: "eam",
    name: "EAM",
    eyebrow: "Enterprise Asset Manager",
    status: "Live",
    summary:
      "Plant owners and maintenance teams manage equipment records, preventive maintenance, inspections and work history.",
    access: "Sign in to the EAM workspace. Your role and assigned sites determine which asset records and actions you can use.",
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
      href: enquiryHref("eam"),
    },
    seo: {
      title: "Enterprise Asset Management Software",
      description:
        "Scan an asset’s QR tag to find its manuals and work history. Plan preventive maintenance, record inspections and track work orders for each machine.",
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
    status: "Live",
    summary: "Plant and energy teams use connected meter readings to monitor consumption, electrical demand and equipment-level energy performance.",
    access: "Discuss site coverage, existing meters and connection requirements with Procitec.",
    description: "Procitec EMS connects industrial equipment readings with the plant teams responsible for energy management.",
    keyBenefit: "Identify which equipment uses energy and when demand rises.",
    audience: ["Energy managers", "Plant and facility teams", "Electrical engineers"],
    benefits: ["Understand energy consumption", "Review electrical demand", "Assess equipment-level energy performance"],
    capabilities: emsFeatures.map(({ title, description }) => ({ title, description })),
    industries: ["Manufacturing", "Utilities", "Energy-intensive operations"],
    primaryCta: {
      label: "Contact us",
      href: enquiryHref("ems"),
    },
    seo: {
      title: "Industrial Energy Management System",
      description:
        "Monitor industrial energy consumption, electrical demand and equipment-level performance with Procitec EMS. Contact us about the meters and equipment at your site.",
    },
    faq: [
      {
        question: "What does Procitec EMS monitor?",
        answer:
          "Procitec EMS uses connected readings to monitor industrial energy consumption, electrical demand and equipment-level energy performance.",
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
    eyebrow: "Industrial Dashboard Display Automation",
    status: "Live",
    summary:
      "A Chrome extension that rotates supported dashboards and selected charts on plant televisions and control-room screens.",
    access: "Install the licensed extension in Google Chrome on a display computer. The current extension supports dashboards on iot.theiox.com.",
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
      "Adjust display timing and spacing, and stop playback from the extension",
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
          "Resume playback after refresh, check the running indicator, and stop the display from the browser.",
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
      href: enquiryHref("dashflow"),
    },
    seo: dashflowSeo,
    faq: dashflowFaq,
  },
];

const reserved = new Set(["ibm", "platform", "support", "contact", "404"]);
for (const product of products) {
  if (!/^[a-z][a-z0-9-]*$/.test(product.slug) || reserved.has(product.slug)) {
    throw new Error(`Invalid, duplicate, or reserved product slug: ${product.slug}`);
  }
  reserved.add(product.slug);
}
