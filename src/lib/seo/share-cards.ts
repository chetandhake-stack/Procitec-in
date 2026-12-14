type PosterItem = { icon: string; text: string };

export interface ShareCard {
  label: string;
  headline: string[];
  photo: string;
  description: string;
  portraitPoster?: {
    shareSummary: string;
    heading: string;
    benefits: [PosterItem, PosterItem, PosterItem, PosterItem];
  } & ({ steps: [PosterItem, PosterItem, PosterItem] } | { message: string });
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
  "/apps/eam/applications/landing-pages/": {
    label: "Procitec EAM", headline: ["Landing Pages"],
    photo: "src/assets/eam/details/cnc-qr-landscape.webp", description: "A technician scans the QR tag on CNC-01.",
  },
  "/apps/eam/pricing/": {
    label: "Procitec EAM", headline: ["What does EAM", "cost per asset?"],
    photo: "src/assets/eam/details/cnc-qr-landscape.webp", description: "A technician scans the QR tag on CNC-01.",
  },
  "/apps/eam/qr-access/": {
    label: "Procitec EAM", headline: ["Scan the QR Code.", "Know Your Asset."],
    photo: "src/assets/eam/details/qr-access-square.webp",
    portraitPoster: {
      shareSummary: "View asset history and work orders.",
      heading: "QR Code in Action",
      steps: [
        { icon: "scan-qr", text: "Scan" },
        { icon: "file-search", text: "Access" },
        { icon: "list-checks", text: "Act" },
      ],
      benefits: [
        { icon: "history", text: "Faster\nAccess" },
        { icon: "shield-check", text: "Improved\nReliability" },
        { icon: "clipboard-check", text: "Reduced\nDowntime" },
        { icon: "analytics", text: "Better\nPerformance" },
      ],
    },
    description: "A technician views the asset record for QR-tagged switchboard LV-SWB-01 on a tablet.",
  },
  "/apps/eam/preventive-maintenance/": {
    label: "Procitec EAM", headline: ["What’s Due", "This Week?"],
    photo: "src/assets/eam/details/preventive-maintenance-square.webp",
    portraitPoster: {
      shareSummary: "See which machines need service this week and which jobs are overdue.",
      heading: "Preventive Maintenance",
      steps: [
        { icon: "list-checks", text: "Plan" },
        { icon: "calendar-check", text: "Schedule" },
        { icon: "wrench", text: "Maintain" },
      ],
      benefits: [
        { icon: "calendar-check", text: "Scheduled\nService" },
        { icon: "clock", text: "Due\nVisibility" },
        { icon: "clipboard-check", text: "Better\nPlanning" },
        { icon: "shield-check", text: "Fewer\nSurprises" },
      ],
    },
    description: "A planner reviews the spindle inspection due on CNC-01 this Friday.",
  },
  "/apps/eam/breakdown-management/": {
    label: "Procitec EAM", headline: ["Machine Down.", "What Next?"],
    photo: "src/assets/eam/details/breakdown-management-square.webp",
    portraitPoster: {
      shareSummary: "Report a fault with a photo, assign the repair and track it to closure.",
      heading: "Breakdown Management",
      steps: [
        { icon: "phone", text: "Report" },
        { icon: "user-check", text: "Assign" },
        { icon: "wrench", text: "Resolve" },
      ],
      benefits: [
        { icon: "bolt", text: "Faster\nReporting" },
        { icon: "user-check", text: "Clear\nOwnership" },
        { icon: "list-checks", text: "Status\nTracking" },
        { icon: "history", text: "Repair\nHistory" },
      ],
    },
    description: "An operator reports a water leak at pump P-02 on a phone.",
  },
  "/apps/eam/digital-inspections/": {
    label: "Procitec EAM", headline: ["What Did the", "Last Shift Find?"],
    photo: "src/assets/eam/details/digital-inspections-square.webp",
    portraitPoster: {
      shareSummary: "Review the last shift’s inspection checklist, photos and findings before the next round.",
      heading: "Digital Inspections",
      steps: [
        { icon: "clipboard-check", text: "Inspect" },
        { icon: "camera", text: "Record" },
        { icon: "file-search", text: "Review" },
      ],
      benefits: [
        { icon: "list-checks", text: "Consistent\nChecks" },
        { icon: "camera", text: "Photo\nEvidence" },
        { icon: "book-open", text: "Recorded\nFindings" },
        { icon: "calendar-check", text: "Better\nFollow-up" },
      ],
    },
    description: "A technician reviews a digital checklist beside motor M-04.",
  },
  "/apps/eam/condition-monitoring/": {
    label: "Procitec EAM", headline: ["Is Your Equipment", "Running Hotter?"],
    photo: "src/assets/eam/details/condition-monitoring-square.webp",
    portraitPoster: {
      shareSummary: "Record bearing temperatures and compare them with past readings and warning limits.",
      heading: "Condition Monitoring",
      steps: [
        { icon: "thermometer", text: "Record" },
        { icon: "analytics", text: "Compare" },
        { icon: "file-search", text: "Investigate" },
      ],
      benefits: [
        { icon: "history", text: "Reading\nHistory" },
        { icon: "warning", text: "Warning\nLimits" },
        { icon: "analytics", text: "Trend\nVisibility" },
        { icon: "file-search", text: "Early\nInvestigation" },
      ],
    },
    description: "A technician compares a thermal camera reading with a bearing temperature chart.",
  },
  "/apps/eam/spare-parts-management/": {
    label: "Procitec EAM", headline: ["Is the Right Spare", "Available?"],
    photo: "src/assets/eam/details/spare-parts-management-square.webp",
    portraitPoster: {
      shareSummary: "Find the spare for the machine and check stock before the shutdown.",
      heading: "Spare Parts Management",
      steps: [
        { icon: "file-search", text: "Identify" },
        { icon: "list-checks", text: "Check" },
        { icon: "wrench", text: "Prepare" },
      ],
      benefits: [
        { icon: "network", text: "Linked\nSpares" },
        { icon: "boxes", text: "Stock\nVisibility" },
        { icon: "stock-level", text: "Reorder\nLevels" },
        { icon: "clipboard-check", text: "Job\nReadiness" },
      ],
    },
    description: "An engineer checks the stock record for a replacement bearing in the parts store.",
  },
  "/apps/eam/asset-history/": {
    label: "Procitec EAM", headline: ["What Happened", "to This Machine?"],
    photo: "src/assets/eam/details/asset-history-square.webp",
    portraitPoster: {
      shareSummary: "Look back at inspections, repairs and downtime before planning the next job.",
      heading: "Asset History",
      steps: [
        { icon: "file-search", text: "Find" },
        { icon: "history", text: "Review" },
        { icon: "compare", text: "Compare" },
      ],
      benefits: [
        { icon: "calendar-check", text: "Service\nDates" },
        { icon: "wrench", text: "Repair\nNotes" },
        { icon: "clipboard-check", text: "Past\nChecks" },
        { icon: "clock", text: "Downtime\nLog" },
      ],
    },
    description: "An engineer views a timeline of inspections and repairs for robot cell RB-07.",
  },
  "/apps/eam/digital-sops/": {
    label: "Procitec EAM", headline: ["The Right Procedure.", "At the Machine."],
    photo: "src/assets/eam/details/digital-sops-square.webp",
    portraitPoster: {
      shareSummary: "Open the approved procedure for the machine and check the revision before starting work.",
      heading: "Digital SOPs",
      steps: [
        { icon: "file-pen", text: "Draft" },
        { icon: "shield-check", text: "Approve" },
        { icon: "book-open", text: "Use" },
      ],
      benefits: [
        { icon: "book-open", text: "SOP\nLibrary" },
        { icon: "history", text: "Revision\nHistory" },
        { icon: "link", text: "Machine\nLinks" },
        { icon: "list-checks", text: "Consistent\nChecks" },
      ],
    },
    description: "A technician checks the approved labeller procedure on a tablet beside LB-02.",
  },
  "/apps/eam/work-orders/": {
    label: "Procitec EAM", headline: ["Who Is", "Doing What?"],
    photo: "src/assets/eam/details/work-orders-square.webp",
    portraitPoster: {
      shareSummary: "See who owns each job, follow its progress and check what the technician completed.",
      heading: "Work Orders",
      steps: [
        { icon: "user-check", text: "Assign" },
        { icon: "list-checks", text: "Track" },
        { icon: "clipboard-check", text: "Close" },
      ],
      benefits: [
        { icon: "flag", text: "Clear\nPriorities" },
        { icon: "user-check", text: "Assigned\nTechnician" },
        { icon: "list-checks", text: "Task\nResults" },
        { icon: "signature", text: "Optional\nSign-off" },
      ],
    },
    description: "A supervisor and technician review the filter check assigned for compressor AC-03.",
  },
  "/apps/eam/asset-relationships/": {
    label: "Procitec EAM", headline: ["What Else Depends", "on This Machine?"],
    photo: "src/assets/eam/details/asset-relationships-square.webp",
    portraitPoster: {
      shareSummary: "Trace the recorded connections to see which lines rely on a compressor before a shutdown.",
      heading: "Asset Relationships",
      steps: [
        { icon: "link", text: "Link" },
        { icon: "network", text: "Trace" },
        { icon: "calendar-check", text: "Plan" },
      ],
      benefits: [
        { icon: "bolt", text: "Power\nFeeds" },
        { icon: "air", text: "Air\nSupply" },
        { icon: "network", text: "Control\nLinks" },
        { icon: "calendar-check", text: "Shutdown\nPlanning" },
      ],
    },
    description: "A tablet diagram connects compressor AC-01 to the two lines it supplies.",
  },
  "/apps/eam/downtime-analysis/": {
    label: "Procitec EAM", headline: ["Why Does This Machine", "Keep Stopping?"],
    photo: "src/assets/eam/details/downtime-analysis-square.webp",
    portraitPoster: {
      shareSummary: "Compare repeated stoppages with recent repairs to decide what to investigate next.",
      heading: "Downtime Analysis",
      steps: [
        { icon: "clock", text: "Log" },
        { icon: "compare", text: "Compare" },
        { icon: "wrench", text: "Act" },
      ],
      benefits: [
        { icon: "history", text: "Stop\nTimes" },
        { icon: "clock", text: "Time\nLost" },
        { icon: "warning", text: "Repeat\nFaults" },
        { icon: "wrench", text: "Repair\nHistory" },
      ],
    },
    description: "A supervisor reviews three recorded stops for conveyor CV-02.",
  },
  "/apps/eam/maintenance-reports/": {
    label: "Procitec EAM", headline: ["See Your Plant’s", "Maintenance Status."],
    photo: "src/assets/eam/details/maintenance-reports-square.webp",
    portraitPoster: {
      shareSummary: "Check open jobs, overdue service and inspection status before your maintenance meeting.",
      heading: "Maintenance Reports",
      steps: [
        { icon: "file-search", text: "Review" },
        { icon: "analytics", text: "Compare" },
        { icon: "clipboard-check", text: "Decide" },
      ],
      benefits: [
        { icon: "list-checks", text: "Open\nJobs" },
        { icon: "calendar-check", text: "Service\nDates" },
        { icon: "clipboard-check", text: "Inspection\nStatus" },
        { icon: "analytics", text: "Completion\nTrends" },
      ],
    },
    description: "A plant manager reviews a chart of open, ongoing and completed jobs.",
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
