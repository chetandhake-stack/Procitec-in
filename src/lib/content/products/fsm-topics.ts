import type { ImageMetadata } from "astro";
import commissioning from "@/assets/fsm/commissioning.jpg";
import contractors from "@/assets/fsm/service-contractors.jpg";
import fieldTechnician from "@/assets/fsm/field-technicians.jpg";
import serviceContracts from "@/assets/fsm/service-contracts.jpg";
import serviceManager from "@/assets/fsm/service-managers.jpg";
import switchgear from "@/assets/fsm/switchboard-manufacturing.jpg";
import transformer from "@/assets/fsm/transformer-inspection.jpg";
import { demoPhoto, mobilePhoto, pumpInspectionPhoto } from "./fsm-photos";
import type { ProductFaq } from "@/lib/types/app";

type Photo = { image: ImageMetadata; alt: string };
type Link = { label: string; href: string };

interface FsmTopicSection {
  id: string;
  label: string;
  title: string;
  text: string;
  details?: [label: string, value: string][];
  links?: Link[];
  photo?: Photo;
}

export interface FsmTopic {
  slug: string;
  label: string;
  title: string;
  introduction: string;
  card: string;
  hero: Photo;
  sections: FsmTopicSection[];
  faq: ProductFaq[];
  demo: string;
}

export const fsmOverviewPath = "/apps/fsm/";
export const fsmTopicPath = ({ slug }: Pick<FsmTopic, "slug">) => fsmOverviewPath + slug + "/";

export const switchboard = {
  tag: "SWG-01",
  customer: "Example manufacturing customer",
  site: "Pune plant",
  serial: "SB-240618",
  coverage: "AMC active through 31 March 2027",
  lastVisit: "18 November 2026 · Breakdown visit",
  nextVisit: "18 February 2027 · Planned inspection",
};

export const fsmTopics: FsmTopic[] = [
  {
    slug: "installed-base",
    label: "Installed Base",
    title: "Installed base management",
    introduction: "Find the equipment you supplied or service by customer and site. Keep its identity, technical documents and service history in one record.",
    card: "Find the right machine, its documents and the last service visit.",
    hero: { image: fieldTechnician, alt: "A field technician checks an equipment nameplate against a handheld device." },
    sections: [
      {
        id: "equipment-register", label: "Equipment register", title: "Find the right machine at the right site",
        text: "Organise the register as Customer → Site → Equipment. When a customer reports a problem, confirm the site and match the equipment tag or serial number before opening its service record. This matters when the same model is installed at several sites.",
      },
      {
        id: "equipment-identity", label: "Equipment identity & QR", title: "Match the record to the physical equipment",
        text: "Record the model, serial number, nameplate photograph and relevant specifications. At the equipment, an authorised technician can scan its QR tag, sign in and open the corresponding record. Available information follows the technician’s assigned access.",
      },
      {
        id: "documentation-handover", label: "Documents & handover", title: "Find the documents for the installed unit",
        text: "Keep drawings, manuals, test reports and commissioning records with the equipment. At handover, retain the documentation for the unit actually installed, so the next technician can identify the correct drawing or procedure before travelling.",
        photo: { image: commissioning, alt: "A commissioning engineer records a test beside a closed switchboard." },
      },
      {
        id: "service-history", label: "Service history", title: "See what happened before the latest call",
        text: "A dated history gives the next technician something to compare against. In this illustration, the earlier inspection provides a baseline for the breakdown visit.",
        details: [
          ["18 June 2024 · Commissioning", "The site test record and handover drawings were attached to the switchboard."],
          ["19 August 2026 · Inspection", "The technician recorded observations and retained the checklist for the next visit."],
          [switchboard.lastVisit, "The technician saved the findings and follow-up recommendation against the equipment."],
        ],
        links: [{ label: "See how the visit was closed", href: "/apps/fsm/service-operations/#example" }],
      },
      {
        id: "example", label: "Example equipment record", title: "Inside the SWG-01 service record",
        text: "This illustrative record brings together the installed unit, service visits and the equipment’s coverage. The provider checks the contract terms when deciding what an individual visit includes.",
        details: [
          ["Customer and site", switchboard.customer + " · " + switchboard.site],
          ["Serial number", switchboard.serial],
          ["Coverage", switchboard.coverage],
          ["Latest completed visit", switchboard.lastVisit],
          ["Next planned visit", switchboard.nextVisit],
        ],
        links: [{ label: "Review the AMC example", href: "/apps/fsm/warranty-amc/#example" }],
      },
    ],
    faq: [
      { question: "Can one site have several installed assets?", answer: "Yes. Each piece of equipment can have its own record, documents and service history within the same customer site." },
      { question: "What can a technician open from a QR tag?", answer: "After sign-in, the tag identifies the equipment record. The documents, procedures and service activity available depend on the user’s assigned permissions." },
    ],
    demo: "Bring one equipment record or nameplate. We’ll walk through how to identify it, attach its documents and find its last service visit.",
  },
  {
    slug: "service-operations",
    label: "Service Operations",
    title: "Field service operations",
    introduction: "Take a customer request from triage and technician assignment to on-site work, a completed service report and the next follow-up.",
    card: "Assign a visit, give technicians the equipment history and record the work.",
    hero: { image: serviceManager, alt: "A service manager coordinates field visits at a desk beside a planning board." },
    sections: [
      {
        id: "service-requests", label: "Requests & work orders", title: "Give the technician a clear job before dispatch",
        text: "Capture the customer, site, equipment and reported symptom. Review urgency, the service type and any relevant coverage before planning the visit. Put the task and the available evidence on the assigned work order so the technician knows what to check.",
        links: [{ label: "See how coverage is reviewed", href: "/apps/fsm/warranty-amc/#coverage-review" }],
      },
      {
        id: "planned-service", label: "Planned service & inspections", title: "Prepare recurring visits and inspection work",
        text: "Plan recurring visits against the equipment and its service commitments. Attach the relevant checklist or SOP so technicians can follow consistent checks, record observations and raise follow-up work. Coordinators can review which visits are pending, assigned, completed or overdue.",
      },
      {
        id: "mobile-service", label: "Mobile field service", title: "Open the job at the customer’s equipment",
        text: "Open the assigned job on a phone, scan the equipment QR tag and check the previous visit’s findings. Use the applicable procedure or checklist and record observations or photographs against the work.",
        photo: mobilePhoto,
      },
      {
        id: "service-reports", label: "Service reports & closure", title: "Leave a useful record for the next visit",
        text: "Record the reported issue, findings, work performed and recommended follow-up in the completed service report. Keep the report with the equipment history so it can inform the next technician’s visit.",
        details: [
          ["Findings", "What did the technician observe, and what earlier evidence was available?"],
          ["Work performed", "What was inspected or done during the visit?"],
          ["Follow-up", "What needs a new visit, approval or customer decision?"],
        ],
        links: [{ label: "See the equipment history", href: "/apps/fsm/installed-base/#service-history" }],
      },
      {
        id: "example", label: "Breakdown visit example", title: "A reported trip on switchboard SWG-01",
        text: "In this illustrative visit, the customer reports an intermittent trip. The coordinator matches the reported tag to the Pune site and assigns the visit with the previous inspection and the relevant drawing.",
        details: [
          ["On-site finding", "The technician records the trip indication and notes that the symptom was not reproduced during the visit."],
          ["Service report", "The report records the checks completed and recommends a follow-up review if the trip recurs."],
          ["Next visit", "The completed report remains available on SWG-01. The scheduled inspection stays on the visit plan."],
        ],
      },
    ],
    faq: [
      { question: "Can the same team manage planned work and breakdown calls?", answer: "Yes. Teams can schedule planned visits and record breakdown requests against the affected equipment, then follow each assignment to completion." },
      { question: "Can technicians use FSM on a phone?", answer: "Yes. The mobile interface supports equipment identification by QR, access to records and procedures, and recording field observations for the visit." },
    ],
    demo: "Bring a recent breakdown or planned inspection. We’ll walk through the request, the technician’s job and the completed service record.",
  },
  {
    slug: "warranty-amc",
    label: "Warranty & AMC",
    title: "Warranty & AMC management",
    introduction: "Review warranty and Annual Maintenance Contract (AMC) coverage, track promised visits and get ready for expiries and renewals.",
    card: "Check what is covered, which visits are due and when to discuss renewal.",
    hero: { image: serviceContracts, alt: "A service coordinator and customer supervisor review an agreement and visit calendar." },
    sections: [
      {
        id: "warranty", label: "Warranty records", title: "Check which warranty applies to the equipment",
        text: "Review the equipment, warranty period, terms and exclusions for the unit being serviced. Use the dated record and handover documents to confirm the agreement before making a commitment to the customer.",
      },
      {
        id: "amc-contracts", label: "AMC contracts & visits", title: "Keep track of the visits you owe the customer",
        text: "Record the customer, covered equipment, contract period and included services. Compare the planned visits with what has been completed and what is still due. Link the follow-up to the equipment when another visit is needed.",
        links: [{ label: "See how planned visits are carried out", href: "/apps/fsm/service-operations/#planned-service" }],
      },
      {
        id: "coverage-review", label: "Coverage review", title: "Decide what the agreement covers before dispatch",
        text: "A customer can raise a service request regardless of coverage. The service provider reviews the applicable terms to decide which work is included, which is chargeable and which needs further review. The request stays with the same equipment record.",
      },
      {
        id: "renewals", label: "Expiries & renewals", title: "Prepare the next conversation before coverage ends",
        text: "An expiring warranty marks the end of the agreed warranty period. An AMC coming up for renewal is an opportunity to review the visits performed, any work still due and what the next agreement should include.",
      },
      {
        id: "example", label: "Coverage example", title: "What SWG-01’s illustrative AMC covers",
        text: "The example contract includes a planned inspection on 18 February 2027. The provider checks the terms separately for the breakdown visit and any replacement parts.",
        details: [
          ["Current agreement", switchboard.coverage],
          ["Planned service", "The February inspection is included under the example agreement."],
          ["Costs that need review", "Replacement parts may be excluded. Confirm the terms before quoting or ordering parts."],
        ],
        links: [{ label: "Open the example equipment record", href: "/apps/fsm/installed-base/#example" }],
      },
    ],
    faq: [
      { question: "Can a customer raise a request without active coverage?", answer: "Yes. A request can be raised regardless of coverage. The service provider checks which work and costs the agreement covers." },
      { question: "Does an active AMC include every repair or replacement part?", answer: "The agreement defines what is included. Review the terms and exclusions for the requested work before confirming coverage." },
    ],
    demo: "Bring one warranty or AMC example. We’ll walk through its equipment, included visits, outstanding commitments and renewal date.",
  },
  {
    slug: "applications",
    label: "Use Cases",
    title: "Field service use cases",
    introduction: "See how industrial equipment manufacturers, integrators and service contractors use equipment records and planned visits to support customer sites.",
    card: "See how OEMs and service contractors handle common service scenarios.",
    hero: { image: switchgear, alt: "A technician checks copper busbars in a switchboard under assembly in a workshop." },
    sections: [
      {
        id: "switchgear", label: "Switchgear OEMs", title: "Trace a switchboard trip back to the installed unit",
        text: "A plant reports a trip on SWG-01. The manufacturer matches the tag to the Pune site and checks its commissioning documents, coverage and last inspection before dispatch. The completed report gives the next technician the history of that exact unit.",
        links: [{ label: "Follow the breakdown visit", href: "/apps/fsm/service-operations/#example" }],
      },
      {
        id: "transformers", label: "Transformers & power equipment", title: "Compare findings across visits to the same transformer",
        text: "A technician returning to a transformer needs the correct commissioning and inspection records. Open the site-specific equipment record before the visit and record the new findings against it. The next service team can compare observations for that transformer.",
        photo: { image: transformer, alt: "An inspector observes a transformer through a thermal camera from outside the enclosure." },
        links: [{ label: "See what belongs in the equipment history", href: "/apps/fsm/installed-base/#service-history" }],
      },
      {
        id: "pumps-compressors-hvac", label: "Pumps, compressors & HVAC", title: "Give a visiting technician the previous readings",
        text: "A service team maintains pumps, compressors or chillers across customer sites. Put the recurring visit and checklist against each unit, then check the previous findings before starting. The new visit adds an equipment-specific record for follow-up.",
        photo: pumpInspectionPhoto,
        links: [{ label: "Explore planned service and inspections", href: "/apps/fsm/service-operations/#planned-service" }],
      },
      {
        id: "integrators-epc", label: "Integrators & EPC teams", title: "Hand over a compressor with its digital record",
        text: "At handover, the integrator shows the customer’s engineer the commissioning report and warranty or AMC coverage for compressor COMP-01 on a tablet. If a support call comes in later, the service team can pull up the same report and coverage for that exact unit.",
        photo: demoPhoto,
        links: [{ label: "Explore equipment documents and handover", href: "/apps/fsm/installed-base/#documentation-handover" }],
      },
      {
        id: "service-contractors", label: "Service contractors", title: "See which customer visits are still due",
        text: "A contractor coordinates visits across several customers. Keep each agreement’s scope alongside its equipment and scheduled visits. A coordinator can review outstanding commitments before allocating the week’s work.",
        photo: { image: contractors, alt: "Two maintenance contractors prepare equipment beside their service van at an industrial site." },
        links: [{ label: "Explore AMC commitments", href: "/apps/fsm/warranty-amc/#amc-contracts" }],
      },
    ],
    faq: [
      { question: "Which product fits a company that operates equipment and services it for customers?", answer: "EAM supports maintenance of the equipment a company operates. FSM supports the equipment a manufacturer or contractor services at customer sites. Companies with both responsibilities can evaluate each workflow separately." },
      { question: "Can a service provider organise work across several customer sites?", answer: "Yes. Equipment is organised by customer and site. Each user sees the records available within their assigned scope." },
    ],
    demo: "Bring a customer site, equipment type and recurring service task. We’ll use those to walk through a service scenario for your team.",
  },
];
