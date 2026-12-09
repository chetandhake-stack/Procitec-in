import plant from "@/assets/fsm/oem-manufacturing.jpg";
import motor from "@/assets/fsm/motors-pumps.jpg";
import facility from "@/assets/fsm/facility-management.jpg";
import thermal from "@/assets/fsm/transformer-inspection.jpg";
import safety from "@/assets/fsm/fire-safety.jpg";
import production from "@/assets/eam/details/cnc-01-tablet-planned-maintenance.webp";
import reading from "@/assets/eam/brief/manual-meter.webp";
import owner from "@/assets/fsm/business-owners.jpg";
import manager from "@/assets/fsm/service-managers.jpg";
import engineer from "@/assets/eam/brief/field-engineer.webp";
import team from "@/assets/fsm/field-technicians.jpg";
import user from "@/assets/eam/brief/role-access.webp";

const images = import.meta.glob<{ default: ImageMetadata }>("/src/assets/eam/brief/{category,industry}-*.webp", { eager: true });
function image(name: string) {
  const file = images[`/src/assets/eam/brief/${name}.webp`];
  if (!file) throw new Error("Missing EAM illustration: " + name);
  return file.default;
}

export const categories = [
  ["electrical","Electrical equipment","Transformers, HT/LT switchboards, gas-insulated switchgear, protective relays, motor and power control centres (MCCs and PCCs), UPS systems, batteries, generator sets and capacitor banks."],
  ["mechanical","Mechanical equipment","Pumps, motors, compressors, bearings, fans, blowers and gearboxes."],
  ["production","Production equipment","CNC machines, presses, moulding machines, robots, assembly and packaging lines."],
  ["utilities","Utilities & facilities","Chillers, HVAC, boilers, cooling towers, water treatment and fire protection."],
  ["controls","Instrumentation & control","PLCs, HMIs, meters, sensors, transmitters, process analysers and control panels."],
  ["handling","Material handling","EOT cranes, hoists, conveyors, forklifts and lifts."],
  ["infrastructure","Infrastructure & civil","Buildings, structures, foundations, roads, drainage and site services."],
  ["tools","Tools & miscellaneous equipment","Portable test instruments, workshop tools and maintenance equipment."],
].map(([key,title,description]) => ({ title, description, image:image("category-"+key) }));

export const scenarios = [
  {title:"Electrical distribution",text:"Trace a switchboard’s recorded power supply, consult the transformer specification and compare inspection observations before planning an outage.",image:thermal,alt:"An inspector uses thermal imaging to examine a transformer."},
  {title:"Production equipment",text:"Prepare a spindle inspection for a CNC machine, record a breakdown and hand the completed job back to the production supervisor.",image:production,alt:"A tablet shows the planned spindle inspection for CNC-01 beside a caliper and spare bearing."},
  {title:"Plant utilities",text:"Log pressure at a compressor, schedule its service and check which production assets depend on the compressed-air supply.",image:motor,alt:"An industrial pump and motor on a common base."},
  {title:"Facility maintenance",text:"Keep chiller manuals and pump service records together. Coordinate access with building operations and pass unresolved work to the next shift.",image:facility,alt:"A facility engineer checks a gauge on a chilled-water riser."},
  {title:"Safety and inspection rounds",text:"Use a site-approved checklist for a fire pump inspection. Attach a photograph of a defect, record the finding and trace the follow-up.",image:safety,alt:"An engineer inspects a fire pump discharge gauge."},
  {title:"Energy and operating readings",text:"Record kWh, water use or operating hours consistently. Compare periods and investigate unexpected changes with the relevant utility team.",image:reading,alt:"A technician records readings beside panel instruments."},
];

export const sectors = [
  {title:"Manufacturing and engineering",text:"Plan work on machine tools and line utilities around production release windows. Textile plants can apply the same routine to drives and air systems.",image:plant,alt:"Industrial machinery on a manufacturing shop floor."},
  ...[
    ["automotive","Automotive & components","Use robot-cell and test equipment histories to prepare planned line stops.","Robots on an automotive assembly line."],
    ["pharma","Pharmaceuticals","Keep process equipment and cleanroom HVAC inspections traceable.","Stainless process equipment in a clean production area."],
    ["food","Food & beverage","Coordinate packaging-line, refrigeration and utility maintenance.","Bottles moving through a beverage packaging line."],
    ["chemical","Chemical & process plants","Review pump, compressor and instrument inspection evidence before corrective work.","Process vessels and pipework at a chemical plant."],
    ["steel","Steel & heavy engineering","Trace recurring rolling-mill faults and organise crane inspections.","A steel rolling mill handling hot material."],
    ["cement","Cement & building materials","Plan crusher, mill and conveyor maintenance around plant shutdowns.","Crusher and conveyor equipment at a cement works."],
    ["semiconductor","Electronics & semiconductor","Maintain precision machines and the facilities that support cleanroom operations.","Equipment in a semiconductor cleanroom."],
    ["data-centre","Data centres","Review UPS, switchgear and cooling-system service records before a maintenance window.","A data-centre aisle and standby power equipment."],
    ["renewable","Renewable energy","Organise inverter, transformer and wind or solar balance-of-plant records by site.","Solar modules and wind turbines."],
    ["substation","Power & utilities","Review substation assets, feeder dependencies and inspection findings.","An outdoor electrical substation."],
    ["commercial","Commercial buildings","Schedule HVAC, lifts, fire protection and standby power work across facility locations.","Commercial building with roof-mounted cooling equipment."],
    ["healthcare","Hospitals & healthcare","Coordinate facility maintenance around critical power and building services.","Hospital buildings and backup power equipment."],
    ["warehouse","Warehousing & logistics","Track conveyor, hoist and forklift maintenance by operating location.","Warehouse conveyors and a forklift."],
    ["transport","Infrastructure & transportation","Organise inspections of station, airport and public infrastructure equipment.","A metro train at a passenger station."],
    ["water","Water & wastewater","Compare pump operating hours with service and treatment-plant inspection records.","Water treatment tanks and service walkways."],
    ["campus","Hospitality & educational institutions","Hotels can coordinate guest-area maintenance windows. Campus teams can schedule utility and building rounds by location.","A campus with buildings and landscaped grounds."],
  ].map(([key,title,text,alt]) => ({ title,text,alt,image:image("industry-"+key) })),
];

export const roles = [
  {title:"Owners, directors and plant heads",text:"Review equipment availability, overdue work, recurring stoppages and the use of maintenance resources across authorised sites.",image:owner,alt:"Plant leaders reviewing records overlooking a workshop."},
  {title:"Maintenance heads and production managers",text:"Agree outage windows, prioritise jobs, assign responsibilities and check progress before releasing equipment to production.",image:manager,alt:"A manager coordinating scheduled work."},
  {title:"Electrical, mechanical and reliability engineers",text:"Trace electrical dependencies, review component defects and compare failures with readings and past interventions.",image:engineer,alt:"An engineer reviews equipment information beside an industrial motor."},
  {title:"Technicians and equipment operators",text:"Scan a tag, report a symptom, collect readings, follow the assigned task and leave a completion record for the next shift.",image:team,alt:"A technician checks a nameplate against a mobile record."},
  {title:"Facility, energy and utility managers",text:"Review building services, utility equipment, consumption and operating records. Coordinate maintenance across departments and locations.",image:facility,alt:"A building-services engineer in a plant room."},
  {title:"EHS, quality and audit teams",text:"Review dated inspection findings, evidence and the procedure used. Trace an observation to its follow-up during an internal review.",image:safety,alt:"A field inspection of a fire protection system."},
  {title:"IT and tenant administrators",text:"Manage users, site assignments and role permissions. Keep each organisation’s workspace separate while giving colleagues appropriate access.",image:user,alt:"A list of example access roles with checkboxes.",caption:"Role list illustration"},
];
