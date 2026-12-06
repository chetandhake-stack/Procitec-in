import heroImage from "@/assets/ems/library/hero-desktop.webp";

export const heroArtwork = {
  image: heroImage,
  alt: "Manufacturing facility with connected electrical meters, production machinery and an illustrative EMS dashboard.",
};

export const heroHighlights = [
  ["Energy monitoring", "See consumption by meter and feeder."],
  ["Energy analytics", "Compare use across shifts."],
  ["Power quality", "Review voltage and power-factor trends."],
  ["Multi-site visibility", "Compare demand across facilities."],
] as const;

export const benefits = [
  ["Reduce Energy Costs", "Identify avoidable consumption, inefficient operations and unnecessary electrical expenditure."],
  ["Optimize Maximum Demand", "Understand peak demand patterns and improve demand utilization."],
  ["Improve Power Quality", "Identify electrical abnormalities that may affect equipment reliability."],
  ["Improve Asset Reliability", "Detect abnormal electrical operating conditions and support proactive maintenance."],
  ["Improve Energy Efficiency", "Measure, benchmark and optimize equipment and process performance."],
  ["Support Sustainability", "Track energy-related emissions and renewable energy utilization."],
  ["Save Operational Time", "Reduce manual meter reading, spreadsheet preparation and repetitive reporting."],
  ["Enterprise-wide Visibility", "Bring distributed energy information into one centralized platform."],
  ["Support Energy Audits", "Maintain historical energy records and performance indicators."],
  ["Data-driven Decisions", "Use meaningful analytics instead of assumptions to prioritize energy improvements."],
] satisfies [string, string][];

export const applications = [
  ["app-electrical", "Electrical Distribution Systems", "Transformers, HT panels, LV switchboards, distribution boards, feeders, APFC panels and SVG systems.", "Electrical switchboard aisle with metered feeder cubicles."],
  ["app-production", "Production & Manufacturing", "Production lines, CNC machines, furnaces, injection moulding machines, robotic systems and industrial motors.", "Machining equipment and an industrial robot inside a guarded production cell."],
  ["app-utilities", "Industrial Utilities", "Air compressors, chillers, pumps, cooling towers, blowers, ventilation and HVAC systems.", "Air compressor, chiller and pump assemblies connected by utility pipework."],
  ["app-data", "Data Centre Infrastructure", "UPS systems, PDUs, electrical distribution, cooling infrastructure and PUE monitoring.", "Data centre aisle with server racks, power distribution and cooling infrastructure."],
  ["app-solar", "Renewable Energy Systems", "Rooftop solar, captive solar plants, grid-connected generation and hybrid energy infrastructure.", "Solar panels and electrical equipment on an industrial rooftop."],
  ["app-building", "Building & Facility Management", "Commercial buildings, hospitals, hotels, shopping malls, educational campuses and business parks.", "Building services and cooling equipment at a commercial property."],
  ["app-ev", "EV Charging Infrastructure", "Charging stations, electrical demand, charger-wise consumption and energy cost monitoring.", "EV charging pedestals beside a site electrical distribution kiosk."],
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
  ["Business Owners & Directors", "Energy expenditure and enterprise performance"],
  ["Plant Heads", "Operational efficiency and plant benchmarking"],
  ["Energy Managers", "Energy baselines, EnPIs and improvement opportunities"],
  ["Electrical Engineers", "Electrical parameters, loading and power quality"],
  ["Maintenance Teams", "Abnormal operating conditions and equipment reliability"],
  ["Production Managers", "Shift-wise and production-wise energy efficiency"],
  ["Finance Teams", "Energy expenditure, budgets and cost allocation"],
  ["Sustainability Teams", "Carbon emissions and renewable energy performance"],
  ["Energy Auditors", "Historical data and energy performance records"],
  ["Facility Managers", "Utility monitoring and multi-site visibility"],
] satisfies [string, string][];

export const workflow = [
  ["Connect", "Integrate compatible energy meters and electrical devices"],
  ["Collect", "Acquire electrical and operational data"],
  ["Monitor", "Visualize energy performance in real time"],
  ["Analyze", "Identify trends, deviations and inefficiencies"],
  ["Optimize", "Implement improvements and measure their effectiveness"],
] satisfies [string, string][];

export const devices = [
  "Multifunction Meters",
  "Power Quality Meters",
  "Intelligent Electrical Devices",
  "Industrial AIoT Gateways",
  "Industrial Sensors",
  "Solar Inverters",
  "PLC & SCADA Systems",
  "External Data Sources",
];

export const interfaces = [
  "Modbus RTU",
  "Modbus TCP/IP",
  "MQTT",
  "RS-485",
  "Ethernet",
  "Wi-Fi",
  "4G / 5G",
  "REST API",
  "OPC UA",
];

export const standards = [
  ["ISO 50001", "Energy management systems"],
  ["ISO 50006", "Energy baselines and energy performance indicators"],
  ["ISO 50015", "Measurement and verification of energy performance"],
  ["IEC 61000 series", "Power quality and electromagnetic compatibility"],
  ["IEC 61557-12", "Power metering and monitoring devices"],
  ["IEEE 519", "Harmonic control assessment"],
  ["BEE Energy Audits", "Energy data collection and performance evaluation"],
  ["GHG Protocol", "Electricity-related emission accounting"],
  ["ESG / BRSR", "Supporting energy and sustainability data"],
] satisfies [string, string][];

export const integration = [
  ["Transformer overload", "Generate inspection request"],
  ["Abnormal motor current", "Initiate equipment inspection"],
  ["Low power factor", "Inspect APFC or SVG system"],
  ["Increasing harmonic distortion", "Initiate power quality investigation"],
  ["Abnormal compressor energy consumption", "Generate maintenance work request"],
  ["Repeated voltage abnormalities", "Investigate electrical distribution"],
  ["Meter communication failure", "Generate device inspection request"],
] satisfies [string, string][];

export const reasons = [
  ["Industrial-focused Design", "Designed around electrical infrastructure and industrial operations."],
  ["AIoT-enabled Architecture", "Connect physical infrastructure with digital energy intelligence."],
  ["Scalable Platform", "Start with individual equipment and expand across enterprises."],
  ["Intelligent Analytics", "Transform energy data into meaningful operational insights."],
  ["Flexible Device Integration", "Integrate compatible existing and new monitoring devices."],
  ["Accessible Anywhere", "Access energy information through desktop and mobile devices."],
  ["Controlled Data Access", "Support secure and role-based information access."],
  ["Connected Asset Management", "Extend energy monitoring into maintenance and asset management workflows."],
] satisfies [string, string][];

export const indicators = [
  ["Manufacturing", "kWh per unit produced"],
  ["Steel industry", "kWh per tonne"],
  ["Injection moulding", "kWh per kg processed"],
  ["Compressed air", "kWh per Nm³"],
  ["Chillers", "kW/TR"],
  ["Commercial buildings", "kWh/m²"],
  ["Data centres", "PUE"],
  ["Water pumping", "kWh/m³"],
] satisfies [string, string][];

export const queries = [
  "Which equipment consumed the most energy last month?",
  "Why has energy consumption increased this week?",
  "Identify equipment consuming energy during non-production hours.",
  "Compare power factor performance across all transformers.",
];

export const alerts = [
  ["Maximum demand threshold exceeded", "Main incomer · 418 kVA"],
  ["Low power factor detected", "Transformer 02 · PF 0.82"],
  ["Meter communication interrupted", "Production Line 03"],
  ["Electrical parameters restored", "Utility distribution panel"],
] satisfies [string, string][];
