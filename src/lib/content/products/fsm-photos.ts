import relaySwitchgear from "@/assets/fsm/relay-switchgear.jpg";
import commissioning from "@/assets/fsm/commissioning.jpg";
import correctiveMaintenance from "@/assets/fsm/corrective-maintenance.jpg";
import preventiveMaintenance from "@/assets/fsm/pump-vibration-inspection.webp";
import transformerInspection from "@/assets/fsm/transformer-inspection.jpg";
import serviceContracts from "@/assets/fsm/service-contracts.jpg";
import retrofitModernisation from "@/assets/fsm/retrofit-modernisation.jpg";
import projectHandover from "@/assets/fsm/project-handover.jpg";
import oemManufacturing from "@/assets/fsm/oem-manufacturing.jpg";
import switchboardManufacturing from "@/assets/fsm/switchboard-manufacturing.jpg";
import transformerManufacturing from "@/assets/fsm/transformer-manufacturing.jpg";
import automationIntegration from "@/assets/fsm/automation-integration.jpg";
import hvacRefrigeration from "@/assets/fsm/hvac-refrigeration.jpg";
import solarEnergy from "@/assets/fsm/solar-energy.jpg";
import motorsPumps from "@/assets/fsm/motors-pumps.jpg";
import serviceContractors from "@/assets/fsm/service-contractors.jpg";
import facilityManagement from "@/assets/fsm/facility-management.jpg";
import epcEngineering from "@/assets/fsm/epc-engineering.jpg";
import criticalInfrastructure from "@/assets/fsm/critical-infrastructure.jpg";
import fireSafety from "@/assets/fsm/fire-safety.jpg";
import businessOwners from "@/assets/fsm/business-owners.jpg";
import serviceManagers from "@/assets/fsm/service-managers.jpg";
import fieldTechnicians from "@/assets/fsm/field-technicians.jpg";
import customerPortal from "@/assets/fsm/customers.jpg";
import mobileService from "@/assets/fsm/p-02-pump-inspection-tablet.webp";
import digitalHandover from "@/assets/fsm/comp-01-digital-handover.webp";

export interface PhotoItem {
  title: string;
  description: string;
  image: ImageMetadata;
  alt: string;
}

export const heroPhoto = { image: relaySwitchgear, alt: "A field engineer and site supervisor review a tablet beside closed switchgear panels." };
export const mobilePhoto = { image: mobileService, alt: "A supervisor briefs a technician beside pump P-02 using an FSM tablet showing the inspection and its bearing vibration check." };
export const demoPhoto = {
  image: digitalHandover,
  alt: "Two engineers review the COMP-01 compressor handover on an FSM tablet showing the commissioning report and Warranty & AMC coverage.",
};
export const pumpInspectionPhoto = {
  image: preventiveMaintenance,
  alt: "A technician holds a vibration meter and presses its probe against the blue pump’s bearing housing.",
};

export const applications: PhotoItem[] = [
  {
    title: "Installation & Commissioning",
    description: "Manage equipment installation, commissioning checklists, observations, testing and handover documentation.",
    image: commissioning,
    alt: "An engineer records a commissioning test on a laptop while a colleague observes a row of closed switchgear panels.",
  },
  {
    title: "Breakdown & Corrective Maintenance",
    description: "Respond to equipment failures, assign technicians, document faults and record corrective actions.",
    image: correctiveMaintenance,
    alt: "Two technicians compare a damaged pump coupling and its replacement on a workshop bench.",
  },
  {
    title: "Preventive Maintenance",
    description: "Plan and execute scheduled maintenance based on equipment requirements and customer commitments.",
    ...pumpInspectionPhoto,
  },
  {
    title: "Equipment Inspection & Health Assessment",
    description: "Conduct structured inspections, record equipment condition and recommend corrective actions.",
    image: transformerInspection,
    alt: "An inspector views a transformer through a handheld thermal camera from outside the enclosure.",
  },
  {
    title: "Warranty & Annual Maintenance Contracts",
    description: "Track contractual obligations, covered equipment, scheduled visits and service entitlements.",
    image: serviceContracts,
    alt: "A service coordinator and a site supervisor review maintenance paperwork together.",
  },
  {
    title: "Equipment Retrofit & Modernisation",
    description: "Identify ageing equipment, document upgrade requirements and maintain records of modifications.",
    image: retrofitModernisation,
    alt: "An engineer compares an older motor drive and a replacement module at a workshop bench.",
  },
  {
    title: "Project Handover & Takeover",
    description: "Digitally transfer equipment information, technical documentation and service responsibilities.",
    image: projectHandover,
    alt: "Two engineers exchange an equipment documentation binder beside a newly installed compressor.",
  },
];

export const customers: PhotoItem[] = [
  {
    title: "OEMs & Equipment Manufacturers",
    description: "Manage installed equipment and after-sales service.",
    image: oemManufacturing,
    alt: "An assembler checks a machine frame on an equipment manufacturing line.",
  },
  {
    title: "Switchboard & Switchgear Manufacturers",
    description: "Manage commissioning, warranty and field support.",
    image: switchboardManufacturing,
    alt: "A technician checks copper busbars in a switchboard being assembled in a workshop.",
  },
  {
    title: "Transformer Manufacturers",
    description: "Track equipment, testing and lifecycle service.",
    image: transformerManufacturing,
    alt: "A worker inspects a copper winding and laminated transformer core in a manufacturing hall.",
  },
  {
    title: "Automation & System Integrators",
    description: "Manage installation, troubleshooting and technical support.",
    image: automationIntegration,
    alt: "A controls integrator works on a laptop beside an industrial controller test rack.",
  },
  {
    title: "HVAC & Refrigeration Companies",
    description: "Manage scheduled maintenance and breakdown services.",
    image: hvacRefrigeration,
    alt: "A technician stands beside a water-cooled chiller and insulated pipework in a mechanical plant room.",
  },
  {
    title: "Solar & Renewable Energy Companies",
    description: "Manage distributed equipment and O&M activities.",
    image: solarEnergy,
    alt: "A solar technician inspects a ground-mounted photovoltaic panel at a solar plant.",
  },
  {
    title: "Pump, Motor & Compressor Suppliers",
    description: "Manage equipment servicing and installed base.",
    image: motorsPumps,
    alt: "A blue centrifugal pump and electric motor share a base with a guarded coupling.",
  },
  {
    title: "Service & Maintenance Contractors",
    description: "Coordinate field teams and customer service commitments.",
    image: serviceContractors,
    alt: "Two maintenance contractors prepare a tool case beside their service van at an industrial site.",
  },
  {
    title: "Facility Management Companies",
    description: "Manage multi-site technical maintenance services.",
    image: facilityManagement,
    alt: "A building-services engineer checks a pressure gauge on chilled-water pipework.",
  },
  {
    title: "EPC & Engineering Companies",
    description: "Manage commissioning, handover and post-project support.",
    image: epcEngineering,
    alt: "Two project engineers review a drawing beside an industrial pipe rack.",
  },
  {
    title: "Critical Infrastructure Service Providers",
    description: "Manage UPS, power distribution and data centre equipment services.",
    image: criticalInfrastructure,
    alt: "An electrical specialist inspects closed UPS cabinets in a data-centre electrical room.",
  },
  {
    title: "Fire & Safety Equipment Companies",
    description: "Manage periodic inspections, testing and maintenance.",
    image: fireSafety,
    alt: "A service engineer checks a pressure gauge beside a red fire pump.",
  },
];

export const roles: PhotoItem[] = [
  {
    title: "Business Owners & Management",
    description: "Complete visibility of service operations, installed equipment, customer commitments and recurring revenue opportunities.",
    image: businessOwners,
    alt: "Two manufacturing leaders review service records in an office overlooking their workshop.",
  },
  {
    title: "Service Managers",
    description: "Plan service activities, allocate resources, monitor workloads and track service completion.",
    image: serviceManagers,
    alt: "A service manager coordinates field visits at a desk beside a planning board.",
  },
  {
    title: "Field Engineers & Technicians",
    description: "Access equipment details, assigned tasks, SOPs, checklists and service history from mobile devices.",
    image: fieldTechnicians,
    alt: "A technician checks an equipment nameplate against a handheld device.",
  },
  {
    title: "Customers",
    description: "Raise service requests, access equipment information, track service progress and receive digital service records.",
    image: customerPortal,
    alt: "A customer-site coordinator and colleague review equipment information at a workstation.",
  },
];
