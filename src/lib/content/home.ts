export const rolePaths = [
  {
    title: "Plant Head",
    description:
      "See application pathways that improve reliability, visibility, and operational control across sites.",
    href: "/apps/#applications",
    ctaLabel: "View Applications",
  },
  {
    title: "Maintenance Manager",
    description:
      "Explore how EAM supports planned maintenance, work execution, and asset performance visibility.",
    href: "/apps/eam/",
    ctaLabel: "Explore EAM",
  },
  {
    title: "Energy Manager",
    description:
      "Review the EMS direction for monitoring consumption, identifying waste, and acting faster.",
    href: "/apps/ems/",
    ctaLabel: "View EMS",
  },
  {
    title: "System Integrator",
    description:
      "Understand how Procitec applications support structured rollout, integration clarity, and scalable deployment.",
    href: "/contact/",
    ctaLabel: "Discuss integration",
  },
] as const;

export const applicationWorkflows = [
  {
    slug: "eam",
    title: "EAM — Keep maintenance consistent.",
    description: "Scan an asset’s QR code to find the right SOP, inspection checklist, and maintenance history at the machine.",
  },
  {
    slug: "fsm",
    title: "FSM — Keep every service visit on track.",
    description: "Give field teams the job details they need and capture what was done before they leave the site.",
  },
  {
    slug: "ems",
    title: "EMS — Know when and where energy use changes.",
    description: "The planned EMS will show consumption and demand trends so teams can investigate unexpected spikes.",
  },
  {
    slug: "dashflow",
    title: "DashFlow — Make performance visible.",
    description: "Rotate selected charts or scroll through existing dashboards on one shared screen.",
  },
] as const;

export const problemSolutionItems = [
  {
    title: "Asset Reliability",
    problem: "Unplanned downtime reduces confidence in asset performance and slows response.",
    solution:
      "Procitec EAM centralizes maintenance visibility, work execution, and asset context in one system.",
    outcome: "Teams act earlier, schedule better, and reduce avoidable disruption.",
  },
  {
    title: "Maintenance Visibility",
    problem: "Operations teams often lack one clear view of maintenance priorities across sites.",
    solution:
      "Shared workflows, structured asset records, and application-level visibility keep teams aligned.",
    outcome: "Decision-makers gain consistent oversight without adding reporting clutter.",
  },
  {
    title: "Energy Intelligence",
    problem: "Energy performance is difficult to improve when monitoring is fragmented or delayed.",
    solution:
      "Procitec EMS is planned to bring structured monitoring and actionable energy intelligence into one platform.",
    outcome: "Energy teams can identify trends faster and focus effort where it matters.",
  },
] as const;

export const workflowSteps = [
  {
    title: "Connect operational context",
    description:
      "Organize assets, sites, and application data in a structure teams can understand quickly.",
  },
  {
    title: "Monitor what matters",
    description:
      "Surface the right maintenance and energy signals for busy teams without burying them in noise.",
  },
  {
    title: "Analyze priorities",
    description:
      "Turn visibility into practical decisions around reliability, planning, and efficiency.",
  },
  {
    title: "Take action",
    description:
      "Move from insight to execution with clearer workflows, stronger alignment, and better follow-through.",
  },
] as const;

export const credibilityItems = [
  "Built for industrial buyers, plant leadership, maintenance teams, and energy managers.",
  "Structured for secure multi-tenant product applications and multi-site operational use.",
  "Clear product separation between product information, live applications, and the corporate website.",
  "Designed for fast scanning, strong mobile usability, and SEO-friendly content structure.",
] as const;
