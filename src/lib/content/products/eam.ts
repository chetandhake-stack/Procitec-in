import { siteConfig } from "@/lib/site";
import { eamTopics, eamTopicPath } from "./eam-topics";
import mechanicalHierarchy from "@/assets/eam/details/mechanical-hierarchy.png";
import servicePlanning from "@/assets/eam/details/cnc-01-tablet-planned-maintenance.webp";
import motorInspection from "@/assets/eam/details/motor-inspection.jpg";

const demo = {
  label: "Request an EAM demo",
  href: "mailto:sales@procitec.in?subject=Procitec%20EAM%20Demo%20Request",
};

export const eamPageContent = {
  hero: {
    eyebrow: "Procitec EAM · Enterprise Asset Management",
    headline: "Every Asset. Every Activity. One Connected Platform.",
    description: "Digitise your assets, standardise maintenance, simplify inspections and transform equipment data into actionable intelligence.",
    supportingLine: [
      "Scan the machine tag to see what’s due and what was done.",
      "Know Your Assets. Control Your Maintenance.",
      "Connected Assets. Standardised Work. Reliable Operations.",
      "Make Asset Management Second Nature.",
      "From Equipment Identity to Operational Intelligence.",
    ] as const,
    demoHref: demo.href,
    features: [
      { title: "Digital Asset Identity", icon: "qr-code" },
      { title: "Planned Maintenance", icon: "calendar-check" },
      { title: "Standardised Inspections", icon: "clipboard-check" },
      { title: "Asset Intelligence", icon: "analytics" },
    ] as const,
  },
  atAGlance: [
    {
      id: "asset-records", title: "Digital Asset Passport", icon: "qr-code",
      description: "One digital identity for every physical asset.",
      href: `${eamTopicPath(eamTopics.assets)}#identity`,
    },
    {
      id: "relationships", title: "Connected Equipment", icon: "network",
      description: "Power, utility, control and equipment dependencies.",
      href: `${eamTopicPath(eamTopics.assets)}#relationships`,
    },
    {
      id: "maintenance", title: "Digital Maintenance", icon: "wrench",
      description: "Structured requests, work orders and task execution.",
      href: `${eamTopicPath(eamTopics.maintenance)}#work`,
    },
    {
      id: "preventive-maintenance", title: "Preventive Maintenance", icon: "calendar-check",
      description: "Recurring maintenance plans and due-date visibility.",
      href: `${eamTopicPath(eamTopics.maintenance)}#planning`,
    },
    {
      id: "inspections", title: "Digital Inspections", icon: "clipboard-check",
      description: "Standardised checks, observations and evidence.",
      href: `${eamTopicPath(eamTopics.maintenance)}#inspections`,
    },
    {
      id: "sop", title: "Digital SOP Library", icon: "book-open",
      description: "Reusable, approved equipment procedures.",
      href: `${eamTopicPath(eamTopics.maintenance)}#sop-management`,
    },
    {
      id: "readings", title: "Manual Meter Readings", icon: "gauge",
      description: "Operating parameters, consumption and condition trends.",
      href: `${eamTopicPath(eamTopics.readings)}#parameters`,
    },
    {
      id: "bom-spares", title: "BOM & Spares", icon: "boxes",
      description: "Equipment-linked components and spare parts.",
      href: `${eamTopicPath(eamTopics.maintenance)}#spares-preparation`,
    },
    {
      id: "signatures", title: "Digital Signatures", icon: "signature",
      description: "Completion acknowledgement with recorded sign-off time.",
      href: `${eamTopicPath(eamTopics.maintenance)}#work-order-sign-off`,
    },
    {
      id: "analytics", title: "Analytics & Reports", icon: "analytics",
      description: "Turn recorded activities into management insights.",
      href: `${eamTopicPath(eamTopics.readings)}#reports`,
    },
    {
      id: "mobile-access", title: "Mobile-First Access", icon: "phone",
      description: "Access equipment information at the point of work.",
      href: `${eamTopicPath(eamTopics.assets)}#qr`,
    },
    {
      id: "role-access", title: "Role-Based Access", icon: "shield-check",
      description: "Controlled access across sites and responsibilities.",
      href: `${eamTopicPath(eamTopics.applications)}#teams`,
    },
  ],
  philosophy: {
    title: "Structured. Standardised. Routine. Effortless.",
    items: [
      {
        title: "Structured", icon: "network",
        description: "Keep each asset’s technical records, maintenance activities and responsibilities together.",
      },
      {
        title: "Standardised", icon: "clipboard-check",
        description: "Give teams consistent inspection templates and approved procedures, with equipment-specific instructions where needed.",
      },
      {
        title: "Routine", icon: "calendar-check",
        description: "Build preventive maintenance, inspections and meter readings into everyday operations.",
      },
      {
        title: "Effortless", icon: "qr-code",
        description: "Scan the machine tag, see the assigned work and record the outcome at the equipment.",
      },
    ],
  },
  businessBenefits: [
    { icon: "downtime", title: "Reduce Unplanned Downtime", description: "Identify abnormalities early and improve maintenance preparedness." },
    { icon: "reliability", title: "Improve Asset Reliability", description: "Establish consistent preventive maintenance and inspection practices." },
    { icon: "costs", title: "Optimize Maintenance Costs", description: "Reduce avoidable breakdowns and improve resource utilization." },
    { icon: "lifespan", title: "Extend Asset Lifespan", description: "Maintain equipment proactively throughout its operational lifecycle." },
    { icon: "workforce", title: "Improve Workforce Productivity", description: "Provide instant access to asset information, procedures and assigned tasks." },
    { icon: "visibility", title: "Enhance Operational Visibility", description: "Gain centralized visibility across equipment, departments and locations." },
    { icon: "safety", title: "Improve Operational Safety", description: "Support standardized procedures and timely identification of abnormalities." },
    { icon: "audit", title: "Strengthen Audit Readiness", description: "Maintain traceable inspection, maintenance and operational records." },
    { icon: "knowledge", title: "Preserve Organizational Knowledge", description: "Retain technical information and maintenance history beyond individual employees." },
    { icon: "decisions", title: "Enable Data-Driven Decisions", description: "Use operational records and historical trends to prioritize improvements." },
    { icon: "paperless", title: "Enable Paperless Operations", description: "Replace physical registers, checklists and fragmented spreadsheets." },
    { icon: "accountability", title: "Improve Accountability", description: "Establish clear responsibilities and track activity completion." },
  ],
  intendedCustomers: [
    { title: "Industrial Enterprises", description: "Organizations managing manufacturing plants and production assets." },
    { title: "Small & Medium Enterprises", description: "Businesses looking to digitize and streamline maintenance operations." },
    { title: "Multi-Site Enterprises", description: "Organizations requiring centralized asset visibility across locations." },
    { title: "Maintenance Organizations", description: "Teams responsible for equipment reliability and maintenance execution." },
    { title: "Facility Management Organizations", description: "Organizations managing commercial, institutional and industrial infrastructure." },
    { title: "Utility & Infrastructure Operators", description: "Organizations managing critical electrical and utility assets." },
  ],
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
          alt: "A planner reviews CNC-01’s spindle inspection due 10 December on a tablet beside a caliper and spare bearing.",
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
    title: "Common questions about EAM",
    items: [
      { id: "what-is-eam", question: "What is enterprise asset management?", answer: "Enterprise asset management connects equipment identity, technical records, maintenance and operating history across the working life of a physical asset." },
      { id: "cmms", question: "How does EAM differ from a CMMS?", answer: "A computerised maintenance management system centres on maintenance planning and work orders. Procitec EAM also connects those activities to the equipment hierarchy, component records, dependencies, readings and site history." },
      { id: "eam-fsm", question: "Should we use Procitec EAM or FSM?", answer: "Use EAM to manage equipment your organisation owns or operates. Use Procitec FSM when your team services equipment supplied to customers and manages field visits, warranties or maintenance contracts." },
      { id: "use-cases", question: "Which assets can we manage?", answer: "Teams can organize electrical panels, transformers, CNC machines, production lines and utility equipment by site and location." },
      { id: "preventive-maintenance", question: "How do we plan preventive maintenance?", answer: "Create a recurring maintenance plan for the asset. The planner can review due work and the technician can record the work performed against the same equipment." },
      { id: "mobile-access", question: "Can a technician access records on the shop floor?", answer: "Yes. A technician can use a phone or tablet to scan an asset’s QR tag and open its record. Access depends on their signed-in role." },
      { id: "platform-architecture", question: "Who can see and change maintenance records?", answer: "Each tenant has its own workspace. User roles and site access determine which assets and maintenance activities a team member can view or update." },
      {
        id: "multi-site",
        question: "Can we start with one site and add more later?",
        answer: "Yes. Start with one site and a group of assets. As you add sites to the workspace, assign users to the locations they need and give them the appropriate roles.",
        related: { label: "See teams and site access", href: `${eamTopicPath(eamTopics.applications)}#teams` },
      },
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
