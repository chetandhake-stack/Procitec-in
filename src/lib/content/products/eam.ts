import { siteConfig } from "@/lib/site";
import mechanicalHierarchy from "@/assets/eam/details/mechanical-hierarchy.png";
import servicePlanning from "@/assets/eam/details/cnc-service-planning.jpg";
import motorInspection from "@/assets/eam/details/motor-inspection.jpg";

const demo = {
  label: "Request an EAM demo",
  href: "mailto:sales@procitec.in?subject=Procitec%20EAM%20Demo%20Request",
};

export const eamPageContent = {
  seo: {
    title: "Enterprise Asset Management Software for Industrial Maintenance | Procitec EAM",
    description: "Organize plant assets, plan preventive maintenance and track work from the first request to the completed job. Explore Procitec EAM or request a demo.",
    socialTitle: "Enterprise Asset Management for Plant Maintenance Teams",
    socialDescription: "Scan asset tags, plan preventive maintenance and track each work order.",
  },
  hero: {
    eyebrow: "Procitec EAM · Enterprise Asset Management",
    headline: "Plan maintenance and track work for every asset.",
    description: "Give plant and maintenance teams one record for each asset, from its manuals and equipment connections to inspections, meter readings and completed work.",
    supportingLine: "Scan the machine tag to see what’s due and what was done.",
    demoHref: demo.href,
    highlights: [
      ["Asset records", "Find manuals and drawings by machine."],
      ["Maintenance planning", "See which jobs are due."],
      ["Inspections", "Record findings against the asset."],
      ["Work history", "Review past repairs and downtime."],
    ] as const,
  },
  modules: {
    title: "What your maintenance team can manage",
    items: [
      {
        id: "asset-foundation", title: "Asset records", icon: "inventory_2",
        visual: {
          image: mechanicalHierarchy,
          alt: "Mechanical category with a CNC machine, hydraulic press, air compressor and conveyor.",
          caption: "Find the CNC machine within the plant’s equipment hierarchy.",
        },
        description: "Organize machines and components by location. Keep manuals, drawings and warranty details with the equipment they belong to.",
        question: "Which component was serviced?",
        answer: "If a technician worked on CNC-01’s spindle motor, open that component’s history to find its work orders and inspections. Use the machine record to find the operator manual or review work that affected the whole mill.",
      },
      {
        id: "maintenance-planning", title: "Maintenance planning", icon: "event_repeat",
        visual: {
          image: servicePlanning,
          alt: "A planner reviews the CNC-01 job sheet beside a dial indicator, caliper and spare bearing.",
          caption: "Prepare tools and spares for CNC-01’s 10 December spindle inspection.",
        },
        description: "Set preventive maintenance schedules, see what is due and identify the spare parts needed for the job.",
        question: "Can we prepare this job before the shutdown?",
        answer: "Compare the estimated hours for the spindle inspection with the time production can release CNC-01. Check the quantity of each required spare before confirming the job.",
      },
      {
        id: "inspection-sop", title: "Field work and inspections", icon: "checklist",
        visual: {
          image: motorInspection,
          alt: "A technician holds an inspection checklist beside a blue industrial motor.",
          caption: "A technician checks the motor and records bearing noise for follow-up.",
        },
        description: "Assign work orders, follow approved procedures and record inspection findings for follow-up.",
        question: "What happens to an inspection finding?",
        answer: "The inspector marks the bearing-noise observation as Needs Attention and notes a rattle at the drive end. At the end of the inspection, the inspector records a conclusion and selects a next action, such as reinspection.",
      },
      {
        id: "history-reporting", title: "History and reporting", icon: "history",
        visual: {
          asset: "CNC-01",
          events: ["Guard rattle reported", "Guard secured", "Job closed"],
          caption: "The next shift can see what happened and what work was completed.",
        },
        description: "Review completed jobs, downtime, meter readings and alerts together. Use the asset’s work and audit history to investigate recurring problems.",
        question: "What changed at this site today?",
        answer: "Select a day in the site activity calendar to see which records were updated. Open a work order from that list to review its status and the work recorded against the asset.",
        example: {
          title: "When a machine stops again",
          text: "Suppose CNC-01 stops during the afternoon shift. The supervisor records when the stoppage began, when the machine returned to service, the reported reason and its impact. If the same symptom returns, the team can compare the two events with recent work on the machine before deciding what to inspect next.",
        },
      },
    ],
  },
  faq: {
    title: "Questions about Procitec EAM",
    items: [
      { id: "what-is-eam", question: "What is enterprise asset management?", answer: "Enterprise asset management connects equipment identity, technical records, maintenance and operating history across the working life of a physical asset." },
      { id: "cmms", question: "How does EAM differ from a CMMS?", answer: "A computerised maintenance management system centres on maintenance planning and work orders. Procitec EAM also connects those activities to the equipment hierarchy, component records, dependencies, readings and site history." },
      { id: "eam-fsm", question: "Should we use Procitec EAM or FSM?", answer: "Use EAM to manage equipment your organisation owns or operates. Use Procitec FSM when your team services equipment supplied to customers and manages field visits, warranties or maintenance contracts." },
      { id: "use-cases", question: "Which assets can we manage?", answer: "Teams can organize electrical panels, transformers, CNC machines, production lines and utility equipment by site and location." },
      { id: "preventive-maintenance", question: "How do we plan preventive maintenance?", answer: "Create a recurring maintenance plan for the asset. The planner can review due work and the technician can record the work performed against the same equipment." },
      { id: "mobile-access", question: "Can a technician access records on the shop floor?", answer: "Yes. A technician can use a phone or tablet to scan an asset’s QR tag and open its record. Access depends on their signed-in role." },
      { id: "platform-architecture", question: "Who can see and change maintenance records?", answer: "Each tenant has its own workspace. User roles and site access determine which assets and maintenance activities a team member can view or update." },
      { id: "demo", question: "What can we cover in a demo?", answer: "Choose a machine or maintenance routine from your plant. The walkthrough can cover asset setup, planned work, inspections and the history available to the next shift." },
    ],
  },
  cta: {
    title: "Walk through one of your maintenance routines",
    description: "Bring an asset tag, a recurring task and an example of a recent fault. In the demo, follow that equipment from its record to planned work, an inspection finding and the history your supervisor can review.",
    primaryCta: demo,
    tertiaryCta: siteConfig.primaryCta,
  },
};

export type EamPageContent = typeof eamPageContent;
