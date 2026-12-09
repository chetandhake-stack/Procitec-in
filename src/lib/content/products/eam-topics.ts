import identity from "@/assets/eam/brief/digital-identity.webp";
import pumpWorkOrder from "@/assets/eam/details/p-02-tablet-work-order.webp";
import meter from "@/assets/eam/brief/manual-meter.webp";
import sites from "@/assets/eam/brief/multiple-sites.webp";
import type { ProductFaq } from "@/lib/types/app";

interface EamTopic {
  slug: string;
  title: string;
  menuLabel: string;
  sections: [id: string, label: string][];
  action: string;
  introduction: string;
  hero: ImageMetadata;
  alt: string;
  faq: ProductFaq[];
}

export const eamTopics = {
  assets: {
    slug: "asset-management", title: "Asset records & relationships", action: "Explore asset records",
    menuLabel: "Assets",
    sections: [
      ["identity", "Digital identity"], ["hierarchy", "Equipment hierarchy"],
      ["relationships", "Connections & diagrams"], ["qr", "QR at the machine"],
    ],
    introduction: "Find a machine, identify its components and see which equipment supplies or controls it. Keep the drawings and service history with the equipment they describe.",
    hero: identity, alt: "An industrial motor carries a nameplate and an equipment QR tag.",
    faq: [
      { question: "What does an equipment QR code open?", answer: "It identifies the tagged equipment. After sign-in, the user can open its record and use the actions permitted for their role and site." },
      { question: "Can we store our equipment documents?", answer: "Yes. Link equipment manuals, drawings, specifications and supporting records to the asset so an authorised colleague can find the relevant document at the machine." },
      { question: "How do we see which assets depend on one another?", answer: "Record the relationship and its direction. The relationship view can show power, compressed air, control, monitoring and other dependencies. The single-line view follows recorded electrical power and feeder connections." },
    ],
  },
  maintenance: {
    slug: "maintenance-inspections", title: "Maintenance & inspections", action: "Follow maintenance work",
    menuLabel: "Maintenance & Inspections",
    sections: [
      ["work", "Requests & work orders"], ["planning", "Preventive maintenance"],
      ["inspections", "Inspections & SOPs"], ["example", "CNC-01 inspection example"],
    ],
    introduction: "Follow a fault from the operator’s first observation to the technician’s work and the supervisor’s review. Plan recurring service, prepare spares and keep inspection evidence with the asset.",
    hero: pumpWorkOrder, alt: "A plant maintenance supervisor shows a technician the EAM work order for pump P-02, including a bearing vibration check.",
    faq: [
      { question: "Can we manage preventive maintenance and breakdowns?", answer: "Yes. Use a recurring plan for scheduled work. For a breakdown, record the fault, prioritise the response and document the cause and completed work on the work order." },
      { question: "Can we use our own SOPs and inspection checklists?", answer: "Yes. Equipment-specific procedures can draw on the SOP library. Inspection templates define what to check, the expected result and the observations to record." },
      { question: "How does the team acknowledge a completed job?", answer: "A work-order template can require an end-user signature. The job record keeps the signature with its sign-off details and the work performed." },
    ],
  },
  readings: {
    slug: "readings-reporting", title: "Equipment readings & reporting", action: "Explore readings and reports",
    menuLabel: "Analytics",
    sections: [
      ["parameters", "Manual readings"], ["trend", "Temperature trend"],
      ["dashboard", "Site dashboard"], ["reports", "Reports & follow-up"],
    ],
    introduction: "Record a component reading with its unit and time. Compare it with earlier entries, inspect a change in operating condition and read the work history before assigning follow-up.",
    hero: meter, alt: "A technician records readings from panel-mounted instruments on a tablet.",
    faq: [
      { question: "Can we record our own operating parameters?", answer: "Yes. Define numeric parameters and units in a meter definition, assign it to the component, then enter readings. Examples include kWh, operating hours, temperature, pressure and flow." },
      { question: "How do warning and alert limits work?", answer: "The meter definition can specify lower and upper warning and alert values for a parameter. Use limits appropriate to the equipment and operating conditions." },
      { question: "Can we review earlier maintenance and readings together?", answer: "Start from the asset, examine dated readings for its components and compare them with inspections, downtime and completed jobs. Site analytics provide a wider view of activity." },
    ],
  },
  applications: {
    slug: "applications", title: "Applications, industries & teams", action: "Find your application",
    menuLabel: "Use Cases",
    sections: [
      ["scenarios", "Use cases"], ["categories", "Asset categories"], ["industries", "Industries"],
      ["teams", "Teams & access"], ["comparison", "Paper to digital"],
    ],
    introduction: "See how maintenance teams use EAM for production machinery, electrical distribution, utilities and facilities, from a single workshop to sites across an enterprise.",
    hero: sites, alt: "Illustrated industrial sites in different locations, each marked on a regional map.",
    faq: [
      { question: "Can a small plant use EAM?", answer: "A plant can start with one location and a group of machines, attach the manuals and use one recurring maintenance routine. The same equipment structure can be used in additional locations." },
      { question: "How does access work across sites?", answer: "Each organisation has a tenant workspace. A person’s assigned sites and permissions determine which records and actions they can access." },
      { question: "Which devices do teams use?", answer: "Planners can review schedules on a desktop, supervisors can carry a tablet on rounds and operators can scan a tag from a smartphone. The web application also provides an installable PWA on supported devices." },
    ],
  },
} satisfies Record<string, EamTopic>;

export type EamTopicKey = keyof typeof eamTopics;
export const eamTopicPath = (topic: EamTopic) => `/apps/eam/${topic.slug}/`;
