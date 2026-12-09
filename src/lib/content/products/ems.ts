import heroImage from "@/assets/ems/library/hero-desktop.webp";

export const heroArtwork = {
  image: heroImage,
  alt: "Manufacturing facility with connected electrical meters, production machinery and an illustrative EMS dashboard.",
};

export const heroHighlights = [
  ["Consumption", "Review energy used by metered loads."],
  ["Demand", "Identify periods of higher electrical demand."],
  ["Equipment", "Relate readings to the machine or feeder."],
  ["Site coverage", "Define the metering points for your project."],
] as const;

export const benefits = [
  ["Locate consumption", "Identify which metered loads contribute to site energy use."],
  ["Investigate demand", "Compare periods of high demand with the equipment operating at the time."],
  ["Interpret equipment readings", "Use operating hours and production output to put a change in consumption in context."],
] satisfies [string, string][];

export const applications = [
  ["app-electrical", "Electrical Distribution Systems", "Transformers, HT panels, LV switchboards, distribution boards, feeders, APFC panels and SVG systems.", "Electrical switchboard aisle with metered feeder cubicles."],
  ["app-production", "Production & Manufacturing", "Production lines, CNC machines, furnaces, injection moulding machines, robotic systems and industrial motors.", "Machining equipment and an industrial robot inside a guarded production cell."],
  ["app-utilities", "Industrial Utilities", "Air compressors, chillers, pumps, cooling towers, blowers, ventilation and HVAC systems.", "Air compressor, chiller and pump assemblies connected by utility pipework."],
  ["app-data", "Data Centre Infrastructure", "UPS systems, PDUs, electrical distribution, cooling infrastructure and metered IT loads.", "Data centre aisle with server racks, power distribution and cooling infrastructure."],
  ["app-solar", "Renewable Energy Systems", "Rooftop solar, captive solar plants, grid-connected generation and hybrid energy infrastructure.", "Solar panels and electrical equipment on an industrial rooftop."],
  ["app-building", "Building & Facility Management", "Commercial buildings, hospitals, hotels, shopping malls, educational campuses and business parks.", "Building services and cooling equipment at a commercial property."],
  ["app-ev", "EV Charging Infrastructure", "Charging stations, electrical demand, charger circuits and metered energy use.", "EV charging pedestals beside a site electrical distribution kiosk."],
  ["app-water", "Water & Wastewater Infrastructure", "Pumping stations, treatment plants, process equipment and energy intensity monitoring.", "Treatment works with pumping equipment, pipe manifolds and a clarifier."],
] satisfies [string, string, string, string][];

export const customers = [
  "Manufacturing Industries",
  "Data Centres",
  "Automotive & EV Industries",
  "Pharmaceutical Industries",
  "Chemical Industries",
  "Electronics & Semiconductor",
  "Commercial Buildings",
  "Hospitals & Healthcare",
  "Warehouses & Logistics",
  "Hotels & Hospitality",
  "Renewable Energy Plants",
  "Infrastructure & Utilities",
  "Educational Campuses",
  "Facility Management Companies",
  "Electrical EPC Contractors",
  "Energy Auditors & Consultants",
];

export const stakeholders = [
  ["Energy managers", "Identify the loads contributing to changes in consumption."],
  ["Electrical engineers", "Relate a demand peak to the equipment in operation."],
  ["Production teams", "Compare energy use with the output of a machine or line."],
  ["Maintenance teams", "Use an unusual reading to decide which asset to inspect."],
] satisfies [string, string][];

export const workflow = [
  ["Identify", "Map each metering point to a machine, feeder or site incomer."],
  ["Connect", "Confirm how the selected equipment can supply readings."],
  ["Monitor", "Review consumption and demand at the connected points."],
  ["Investigate", "Compare the readings with operating hours, output and equipment history."],
] satisfies [string, string][];
