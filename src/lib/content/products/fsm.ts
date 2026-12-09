import { enquiryHref } from "@/lib/site";
import type { ProductContent } from "@/lib/types/app";

export const heroHighlights = [
  ["Customer equipment", "Find installed assets by customer and site."],
  ["Field assignments", "Assign a technician to each visit."],
  ["Warranty and AMC", "Check coverage before a visit."],
  ["Service reports", "Keep visit findings with the equipment."],
] as const;

export const features = [
  {
    title: "Service Request Management",
    description: "Capture, prioritise, assign and track customer service requests from initiation to closure.",
  },
  {
    title: "Field Team Management",
    description: "Assign service activities, monitor technician workloads and track service execution.",
  },
  {
    title: "Installed Base Management",
    description: "Maintain a digital register of customer equipment across multiple customers and sites.",
  },
  {
    title: "Digital Work Orders",
    description: "Create, assign, execute and close service work orders with complete activity records.",
  },
  {
    title: "Preventive Maintenance",
    description: "Schedule recurring maintenance activities and track upcoming, completed and overdue services.",
  },
  {
    title: "Digital Inspections",
    description: "Standardise equipment inspections using predefined checklists, observations and photographic evidence.",
  },
  {
    title: "Standard Operating Procedures",
    description: "Provide technicians with equipment-specific service procedures and maintenance guidelines.",
  },
  {
    title: "Warranty & AMC Management",
    description: "Manage warranty coverage, maintenance contracts, service entitlements and renewal opportunities.",
  },
  {
    title: "QR-Enabled Equipment",
    description: "Instantly access equipment information, service history and support through QR codes.",
  },
  {
    title: "Digital Service Reports",
    description: "Record observations, photographs and work completed during the visit. Ask Procitec to confirm on-device customer signature capture for your workflow.",
  },
  {
    title: "Equipment Service History",
    description: "Maintain a centralised record of breakdowns, inspections, maintenance and service interventions.",
  },
  {
    title: "Dashboards & Analytics",
    description: "Monitor service performance, pending activities, response times and operational efficiency.",
  },
  {
    title: "Mobile Field Service",
    description: "Enable technicians to access equipment information and execute service activities directly from mobile devices.",
  },
  {
    title: "Notifications & Reminders",
    description: "Stay informed about service assignments, upcoming maintenance, pending activities and contract expirations.",
  },
  {
    title: "Customer & Site Management",
    description: "Manage multiple customers, locations, installed equipment and associated service activities.",
  },
  {
    title: "Equipment Documentation",
    description: "Centralise equipment manuals, drawings, test reports, photographs and technical documents.",
  },
];

export const benefits = [
  {
    title: "Faster Service Response",
    description: "Reduce delays in service coordination and technician assignment.",
  },
  {
    title: "Improved Team Productivity",
    description: "Reduce administrative work and enable technicians to focus on service execution.",
  },
  {
    title: "Paperless Service Operations",
    description: "Replace manual registers, paper checklists and disconnected spreadsheets with digital records.",
  },
  {
    title: "Complete Service Visibility",
    description: "Know what is pending, assigned, completed or overdue across your service operations.",
  },
  {
    title: "Enhanced Customer Satisfaction",
    description: "Deliver consistent, transparent and professional service experiences.",
  },
  {
    title: "Recurring Revenue Opportunities",
    description: "Identify AMC renewals, warranty expirations and potential service business.",
  },
  {
    title: "Centralised Equipment Intelligence",
    description: "Retain equipment knowledge and service history beyond individual technicians.",
  },
  {
    title: "Improved Accountability",
    description: "Establish traceability of service activities, responsibilities and customer commitments.",
  },
  {
    title: "Consistent Service Quality",
    description: "Standardise service delivery through SOPs, inspection templates and maintenance procedures.",
  },
  {
    title: "Data-Driven Decisions",
    description: "Identify recurring equipment issues, service trends and operational bottlenecks.",
  },
];

export const highlights = [
  {
    title: "Cloud-Based",
    description: "Access from anywhere",
  },
  {
    title: "Mobile-First",
    description: "Built for field teams",
  },
  {
    title: "Role-Based Access",
    description: "Controlled information access",
  },
  {
    title: "Multi-Customer",
    description: "Manage multiple customer sites",
  },
  {
    title: "QR-Enabled",
    description: "Instant equipment access",
  },
  {
    title: "Scalable",
    description: "Grow with your service business",
  },
];

export const serviceComparison: [string, string][] = [
  ["Telephone and WhatsApp requests", "Centralised service requests"],
  ["Excel-based equipment registers", "Digital installed base"],
  ["Manual technician coordination", "Structured work assignments"],
  ["Paper-based service reports", "Digital service reports"],
  ["Printed maintenance checklists", "Digital inspections and SOPs"],
  ["Scattered equipment documents", "Centralised documentation"],
  ["Manual AMC tracking", "Contract and renewal tracking"],
  ["Individual technician knowledge", "Shared equipment service history"],
  ["Limited management visibility", "Service dashboards and analytics"],
  ["Reactive service operations", "Planned and proactive service"],
];

export const fsmProduct = {
  slug: "fsm",
  name: "FSM",
  eyebrow: "Field Service Management",
  status: "Live",
  summary: "OEMs and service providers coordinate after-sales visits, warranty and annual maintenance contracts for equipment installed at customer sites.",
  access: "Sign in to your assigned FSM workspace. Customer, site and role permissions determine which equipment and service records are available.",
  description: "Manage service requests, field teams, installed equipment and customer relationships through one connected digital platform.",
  keyBenefit: "Keep the service history, warranty and maintenance commitments for each piece of equipment together.",
  audience: ["OEMs and equipment manufacturers", "Service providers", "Maintenance contractors"],
  benefits: benefits.map(({ title }) => title),
  capabilities: features,
  industries: ["Industrial equipment", "Energy and utilities", "Building services"],
  primaryCta: { label: "Request a Demo", href: enquiryHref("fsm") },
  secondaryCta: { label: "Explore Features", href: "#features" },
  seo: {
    title: "Field Service Management Software for OEMs",
    description: "Track equipment at customer sites, check warranty and annual maintenance contract coverage, assign technicians and record each visit in a service report.",
  },
  faq: [
    {
      question: "What is Procitec FSM?",
      answer: "Procitec FSM is a digital field service management platform designed to help equipment manufacturers and service providers manage customer equipment, field teams and service operations.",
    },
    {
      question: "Who can use Procitec FSM?",
      answer: "OEMs, equipment manufacturers, system integrators, service providers and maintenance contractors can use FSM to coordinate after-sales service.",
    },
    {
      question: "Can I manage equipment across multiple customers?",
      answer: "Yes. Each installed asset belongs to a customer and site. Service managers can follow equipment across accounts, while customer and site users see the records within their assigned scope.",
    },
    {
      question: "Can technicians use FSM on mobile devices?",
      answer: "Yes. Technicians can use the mobile interface to identify equipment by QR code, consult its documents and service procedures, and review service activity in the field.",
    },
    {
      question: "Can I manage preventive maintenance and breakdown services?",
      answer: "Yes. Teams can schedule service visits and record breakdown requests against the affected equipment, then follow assignments, findings and completion.",
    },
    {
      question: "Can I manage warranty and AMC contracts?",
      answer: "Yes. Track warranty periods, annual maintenance contracts and renewals by customer, site and equipment. A request can be raised regardless of coverage. The service provider checks which work and costs the agreement covers.",
    },
    {
      question: "What is the difference between EAM and FSM?",
      answer: "Procitec EAM helps asset owners maintain the equipment they operate. Procitec FSM helps manufacturers and service providers support equipment they supply or service at customer sites.",
    },
  ],
} satisfies ProductContent;
