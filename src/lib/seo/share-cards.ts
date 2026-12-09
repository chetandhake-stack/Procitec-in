export interface ShareCard {
  label: string;
  headline: string[];
  photo: string;
  description: string;
  photoRegions?: { left: number; top: number; width: number; height: number }[];
}

const fsmPhoto = "src/assets/fsm/relay-switchgear.jpg";
const fsmDescription = "A field engineer and site supervisor review a tablet beside switchgear.";

export const shareCards: Record<string, ShareCard> = {
  "/": {
    label: "Procitec", headline: ["Industrial software", "& connected equipment"],
    photo: "src/assets/eam/shopfloow raw img.png", description: "A technician inspects a production machine with a tablet.",
  },
  "/apps/": {
    label: "Procitec", headline: ["Make the Right Way", "to Work Second Nature."],
    photo: "src/assets/smart-factory-workflows.png",
    // Keep each scene, excluding the title and labels printed on the directory hero.
    photoRegions: [78, 425, 799, 1330].map(left => ({ left, top: 222, width: 282, height: 592 })),
    description: "Four industrial scenes represent EAM, FSM, EMS and DashFlow.",
  },
  "/apps/eam/": {
    label: "Procitec EAM", headline: ["See what’s due."],
    photo: "src/assets/eam/details/cnc-spindle-inspection-landscape.webp",
    description: "Beside CNC-01, a technician’s tablet shows a spindle inspection marked Due in an illustrative asset record.",
  },
  "/apps/ems/": {
    label: "Procitec", headline: ["Industrial Energy", "Management System"],
    photo: "src/assets/ems/library/hero-desktop.webp",
    description: "An illustrative energy dashboard overlooks a production line.",
  },
  "/apps/fsm/": {
    label: "Procitec FSM", headline: ["Follow each field", "service visit."],
    photo: fsmPhoto, description: fsmDescription,
  },
  "/apps/dashflow/": {
    label: "Procitec DashFlow", headline: ["Rotate dashboards", "on your plant TV."],
    photo: "src/assets/dashflow/library/df-01-factory-floor.webp",
    description: "An engineer views an industrial dashboard on a factory-floor display.",
  },
  "/apps/eam/asset-management/": {
    label: "Procitec EAM", headline: ["Trace your asset", "connections."],
    photo: "src/assets/eam/details/cnc-01-production-cell.webp", description: "An illustrated production cell shows the CNC machine and nearby equipment.",
  },
  "/apps/eam/maintenance-inspections/": {
    label: "Procitec EAM", headline: ["Plan the job.", "Record the inspection."],
    photo: "src/assets/eam/details/cnc-01-tablet-planned-maintenance.webp",
    description: "A planner’s tablet shows CNC-01’s upcoming spindle inspection beside a caliper and spare bearing.",
  },
  "/apps/eam/readings-reporting/": {
    label: "Procitec EAM", headline: ["Compare readings", "across shifts."],
    photo: "src/assets/eam/brief/manual-meter.webp", description: "An illustration shows a technician recording instrument readings.",
  },
  "/apps/eam/applications/": {
    label: "Procitec EAM", headline: ["How could your", "plant use EAM?"],
    photo: "src/assets/eam/brief/multiple-sites.webp", description: "A collage shows several industrial sites.",
  },
  "/apps/eam/pricing/": {
    label: "Procitec EAM", headline: ["What does EAM", "cost per asset?"],
    photo: "src/assets/eam/details/cnc-qr-landscape.webp", description: "A technician scans the QR tag on CNC-01.",
  },
  "/apps/fsm/installed-base/": {
    label: "Procitec FSM", headline: ["Find the right", "equipment record."],
    photo: "src/assets/fsm/field-technicians.jpg",
    description: "A field technician checks an equipment nameplate against a handheld device.",
  },
  "/apps/fsm/service-operations/": {
    label: "Procitec FSM", headline: ["From request", "to service report."],
    photo: "src/assets/fsm/service-managers.jpg",
    description: "A service manager coordinates field visits beside a planning board.",
  },
  "/apps/fsm/warranty-amc/": {
    label: "Procitec FSM", headline: ["Know what", "the visit covers."],
    photo: "src/assets/fsm/service-contracts.jpg",
    description: "A service coordinator and customer supervisor review an agreement and visit calendar.",
  },
  "/apps/fsm/applications/": {
    label: "Procitec FSM", headline: ["Field service for", "industrial equipment."],
    photo: "src/assets/fsm/switchboard-manufacturing.jpg",
    description: "A technician checks copper busbars in a switchboard under assembly.",
  },
  "/apps/fsm/pricing/": {
    label: "Procitec FSM", headline: ["What does FSM", "cost per asset?"],
    photo: fsmPhoto, description: fsmDescription,
  },
};

export function shareCardName(path: string) {
  return "share-" + (path.split("/").filter(Boolean).join("-") || "home");
}
