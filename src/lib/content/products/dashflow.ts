import type { ProductFaq } from "@/lib/types/app";

export const seo = {
  title: "Industrial IoT Dashboard Display Automation",
  socialTitle: "Industrial IoT Dashboard Display Automation | Procitec DashFlow",
  description: "Automate IoT dashboard rotation on industrial TVs, control room screens and KPI walls with Procitec DashFlow. Fullscreen displays, custom branding and live KPI visibility.",
};
export const keywords = [
  "Industrial Dashboard Display Automation", "IoT Dashboard Rotation", "Industrial TV dashboards",
  "Shopfloor KPI display", "Automated dashboard rotation", "Energy monitoring display", "Production monitoring screens",
  "Industrial digital signage", "Control room dashboards", "IoT dashboard visualization", "Factory performance displays",
];

export const highlights = [
  ["Fullscreen display", "Large-screen visualization"],
  ["Automated rotation", "Hands-free dashboard switching"],
  ["Live KPI visibility", "Continuous operational awareness"],
  ["Custom branding", "Personalized display experience"],
] as const;

export const features = [
  {
    id: "rotation", title: "Automated dashboard rotation", image: "df-03-automatic-rotation",
    alt: "Energy, production and utility dashboards in a repeating display sequence.",
    description: "Automatically cycle through selected operational dashboards at predefined intervals.",
    functions: ["Switch between selected dashboards automatically.", "Repeat the saved sequence continuously.", "Configure the display duration.", "Run the display hands-free.", "Reduce manual browser navigation."],
    benefit: "Present multiple operational dashboards on one television or monitor.",
  },
  {
    id: "fullscreen", title: "Fullscreen dashboard display", image: "df-04-fullscreen-display",
    alt: "A fullscreen display with power, production and power factor readings.",
    description: "Turn a browser-based dashboard into a clean, large-format operational display.",
    functions: ["Use fullscreen visualization.", "Reduce interface distractions.", "Collapse display controls.", "Present dashboards on a large screen.", "Improve readability for people sharing a display."],
    benefit: "Operators and supervisors can focus on operational information.",
  },
  {
    id: "widgets", title: "Selective chart and widget display", image: "df-05-selected-widgets",
    alt: "Selected dashboard charts appear together on a dedicated display.",
    description: "Choose the operational information a particular team needs to see.",
    functions: ["Select individual dashboard widgets.", "Choose relevant charts.", "Configure multiple widget selections.", "Focus the display on critical parameters.", "Adjust widget spacing."],
    benefit: "Give each department, production line or team a display suited to its work.",
  },
  {
    id: "kpis", title: "Live operational KPI visualization", image: "df-06-operational-kpis",
    alt: "Example readings for power, production count, power factor, air pressure and motor temperature.",
    description: "Keep operational information from the connected dashboard visible throughout the working day.",
    functions: ["Show energy consumption.", "Display electrical parameters.", "Visualize production performance.", "Present utility consumption.", "Display equipment parameters.", "Show operational trends."],
    benefit: "Improve operational awareness with live information supplied by the underlying dashboard.",
  },
  {
    id: "timing", title: "Configurable display timing", image: "df-07-display-timing",
    alt: "Illustrative repeating sequence of three dashboards with example viewing times.",
    description: "Set how long a chart stays on screen and how much time the next dashboard has to load.",
    functions: ["Configure rotation intervals.", "Adjust the display duration.", "Repeat display cycles continuously.", "Choose timing suited to operational requirements."],
    benefit: "Give teams time to read the dashboard before the display advances.",
  },
  {
    id: "dashboards", title: "Multiple dashboard management", image: "df-08-multiple-dashboards",
    alt: "Several operational dashboards feed one industrial display sequence.",
    description: "Bring information from multiple supported dashboards into one display sequence.",
    functions: ["Select multiple dashboards.", "Select multiple charts.", "Present them in sequence.", "Configure the display for a department.", "Combine different operational parameters in the sequence."],
    benefit: "Use one screen to present several dashboards.",
  },
  {
    id: "branding", title: "Customer and corporate branding", image: "df-09-corporate-branding",
    alt: "Departmental display examples with a consistent layout and logo position.",
    description: "Give each organization a recognizable operational display.",
    functions: ["Upload a customer logo.", "Use a 512 × 512 px PNG.", "Apply site-specific branding.", "Tailor presentation for each department.", "Create a professional customer-facing display."],
    benefit: "Maintain a consistent corporate identity across operational displays.",
  },
  {
    id: "recovery", title: "Automatic resume after refresh", image: "df-10-refresh-recovery",
    alt: "A browser refresh leads back to an active dashboard rotation.",
    description: "Resume a configured, running display sequence after the dashboard page refreshes.",
    functions: ["Recover rotation after a refresh.", "Reduce repetitive setup.", "Maintain continuity during routine browser operation."],
    benefit: "Reduce the manual intervention needed after a display browser refresh.",
  },
  {
    id: "controls", title: "Running status and display controls", image: "df-11-display-controls",
    alt: "Illustration of start and stop controls with a green running indicator.",
    description: "Start, stop and check the status of the dashboard presentation.",
    functions: ["Start rotation with the saved chart or dashboard selection.", "Stop dashboard rotation.", "Check the green running indicator on the extension icon.", "Collapse display controls.", "Identify active rotation at a glance."],
    benefit: "Operators can quickly tell whether display automation is active.",
  },
  {
    id: "tabs", title: "Playback in the active tab", image: "df-12-multi-tab-control",
    alt: "One browser control beside several open industrial dashboard tabs.",
    description: "Start the saved sequence in the active IoT dashboard tab. DashFlow rotates selected charts or scrolls through selected dashboards within that tab.",
    functions: ["Use Stop in the active IoT tab to end playback and refresh that page.", "If the active tab is outside the supported IoT site, Stop sends the command to all open tabs on that site."],
    benefit: "Operators can run a sequence of dashboards on one screen without switching browser tabs.",
  },
  {
    id: "diagnostics", title: "Display diagnostics", image: "df-13-display-diagnostics",
    alt: "An engineer checks browser diagnostics on a laptop next to an operational display.",
    description: "Help technical teams identify dashboard presentation issues.",
    functions: ["Use console-based diagnostics.", "Identify missing dashboards.", "Identify missing or abnormal widgets.", "Use diagnostic information for technical troubleshooting."],
    benefit: "Help support teams locate display configuration issues more efficiently.",
  },
  {
    id: "deployment", title: "Simple deployment and licensing", image: "df-14-mini-pc-deployment",
    alt: "An industrial mini PC connected to a wall-mounted television.",
    description: "Deploy DashFlow through a supported Google Chrome environment.",
    functions: ["Install the Chrome extension.", "Activate its annual license.", "Verify the license key offline.", "Use existing compatible display infrastructure.", "Run on a compatible computer and screen without dedicated DashFlow hardware."],
    benefit: "Deploy with compatible computers and screens already available at the site.",
  },
];

export const benefits = [
  ["Improved operational visibility", "Keep important operational parameters continuously visible to the teams using them."],
  ["Reduced manual intervention", "Eliminate repetitive dashboard navigation and routine tab switching."],
  ["Better screen utilization", "Display several dashboards on the same physical screen."],
  ["Improved team awareness", "Give operators, engineers and supervisors a shared view of operational performance."],
  ["Faster operational response", "Help teams recognize visible deviations and abnormal trends sooner."],
  ["Cost-effective visualization", "Use compatible dashboards, computers and televisions already on site."],
  ["Professional presentation", "Present information through clean, branded fullscreen dashboards."],
  ["Flexible deployment", "Configure displays for different plants, departments and operating environments."],
];

export const applications = [
  { title: "Energy monitoring displays", image: "df-16-energy-monitoring", alt: "Energy dashboard in an electrical switchboard room.",
    description: "Display electrical and energy performance across the facility.", items: ["Energy consumption (kWh)", "Active power (kW)", "Apparent power (kVA)", "Power factor", "Maximum demand", "Voltage and current", "Harmonic distortion", "Solar generation", "Energy cost trends"] },
  { title: "Production monitoring displays", image: "df-17-production-monitoring", alt: "An assembly line with an overhead target, actual and OEE display.",
    description: "Keep production teams informed throughout the shift.", items: ["Production target versus actual", "Production quantity", "Machine availability", "Cycle time", "Overall Equipment Effectiveness (OEE)", "Rejection rate", "Shift performance", "Downtime"] },
  { title: "Utility monitoring displays", image: "df-18-utility-monitoring", alt: "A utility dashboard next to compressors and pumps.",
    description: "Keep critical plant utilities visible.", items: ["Compressed air consumption", "Water consumption", "Steam consumption", "Gas consumption", "HVAC performance", "Chiller parameters", "Pump operating parameters", "Utility efficiency"] },
  { title: "Equipment and asset monitoring", image: "df-19-asset-health", alt: "Motor and pump equipment with a nearby condition dashboard.",
    description: "Display equipment performance from existing asset monitoring systems.", items: ["Equipment operating status", "Motor temperature", "Bearing temperature", "Vibration trends", "Operating hours", "Equipment availability", "Maintenance indicators"] },
  { title: "Central control rooms", image: "df-20-central-control-room", alt: "Operators view electrical, energy, utility and production dashboards on a video wall.",
    description: "Give operators a consolidated view of the dashboards they rely on.", examples: true, items: ["Plant control rooms", "Electrical control rooms", "Facility management control rooms", "Utility control centres", "Industrial monitoring centres"] },
  { title: "Management KPI walls", image: "df-21-management-kpi-wall", alt: "A performance dashboard in a management review room.",
    description: "Present performance indicators in management and review areas.", items: ["Plant performance", "Energy efficiency", "Production performance", "Operational availability", "Maintenance performance", "Sustainability indicators", "Departmental KPIs"] },
  { title: "Data centre monitoring", image: "df-22-data-centre", alt: "A facility monitoring display alongside data centre server racks.",
    description: "Display facility and infrastructure performance parameters.", items: ["Electrical load", "UPS performance", "Power Usage Effectiveness (PUE)", "Cooling performance", "Temperature and humidity", "Energy consumption", "Infrastructure availability"] },
  { title: "Renewable energy monitoring", image: "df-23-renewable-energy", alt: "A monitoring room overlooking solar arrays with the generation dashboard on screen.",
    description: "Present renewable generation and plant performance.", items: ["Solar power generation", "Daily energy generation", "Inverter performance", "Grid import and export", "Plant availability", "Performance ratio", "Carbon savings"] },
  { title: "Customer experience and demonstration centres", image: "df-24-experience-centre", alt: "An industrial technology demonstration centre with equipment exhibits and dashboards.",
    description: "Present live operational information in customer-facing environments.", examples: true, items: ["OEM demonstration centres", "Industrial technology showrooms", "Customer reception areas", "Experience centres", "Smart factory demonstration facilities"] },
];

export const customers = [
  ["Manufacturing industries", "Automotive, engineering, pharmaceuticals, textiles, food processing, chemicals and process industries."],
  ["Data centres", "Facility operators, infrastructure monitoring teams and hyperscale data centres."],
  ["Energy and utility teams", "Energy managers, electrical maintenance teams and utility management departments."],
  ["Commercial and industrial facilities", "Commercial buildings, industrial parks, campuses and large infrastructure facilities."],
  ["IoT solution providers", "Providers of industrial monitoring, energy analytics and connected equipment solutions."],
  ["System integrators and automation companies", "Automation integrators, SCADA solution providers and industrial digitalization partners."],
  ["Equipment manufacturers and OEMs", "Manufacturers providing branded operational dashboards at customer installations."],
  ["Renewable energy companies", "Solar developers, plant operators and renewable energy monitoring providers."],
];

export const roles: [string, string][] = [
  ["Plant head", "Overall plant performance and operational KPIs"], ["Production manager", "Production targets, OEE and downtime"],
  ["Energy manager", "Energy consumption, demand and power factor"], ["Electrical engineer", "Electrical parameters and power quality"],
  ["Maintenance manager", "Equipment availability and asset performance"], ["Utility manager", "Water, compressed air, steam and HVAC"],
  ["Facility manager", "Building and infrastructure performance"], ["Shift supervisor", "Shift targets and operational status"],
  ["Plant operator", "Machine and process parameters"], ["Management", "Business and operational performance"],
  ["System integrator", "Customer-specific dashboard presentation"],
];

export const steps = [
  ["Connect to existing dashboards", "Open your supported IoT or operational dashboards in Chrome."],
  ["Select dashboards and widgets", "Choose the operational information you want to display."],
  ["Configure display timing", "Set rotation intervals and display preferences."],
  ["Personalize your display", "Add your customer or corporate logo."],
  ["Start DashFlow", "Activate automated fullscreen dashboard rotation."],
  ["Visualize continuously", "Keep selected operational information visible on the display."],
];

export const requirements: [string, string][] = [
  ["Data source", "Existing IoT or monitoring application"], ["Dashboards", "Compatible browser-based dashboards on the supported Iox host"],
  ["Browser", "Google Chrome"], ["Display computer", "Compatible desktop, laptop or mini PC"],
  ["Display device", "Television, monitor or compatible display wall"], ["Connectivity", "As required by the monitoring application"],
  ["DashFlow", "Installed and activated extension"], ["License", "Annual offline license activation"],
];

export const visualizations: [string, string][] = [
  ["KPI cards", "Critical operating parameters"], ["Line charts", "Historical and live trends"],
  ["Bar charts", "Production and consumption comparisons"], ["Pie charts", "Energy and utility distribution"],
  ["Gauges", "Load, pressure and temperature"], ["Status indicators", "Equipment operating status"],
  ["Data tables", "Operational readings"], ["Heatmaps", "Performance and consumption patterns"],
  ["Equipment diagrams", "System visualization"], ["Alarm summaries", "Existing dashboard alarm information"],
];

export const comparison = [
  ["Dashboard switching", "Manual", "Automated"], ["Multiple dashboard presentation", "Manual tab switching", "Sequential rotation"],
  ["Display timing", "Operator dependent", "Configurable"], ["Fullscreen presentation", "Manual configuration", "Integrated"],
  ["Individual chart selection", "Platform dependent", "Supported widget selection"], ["Customer branding", "Platform dependent", "Logo upload"],
  ["Refresh recovery", "May require intervention", "Automatic rotation resume"], ["Rotation status", "Generally unavailable", "Running indicator"],
  ["Display diagnostics", "Manual troubleshooting", "Console diagnostics"], ["Screen utilization", "Often one dashboard per screen", "Multiple dashboards per screen in sequence"],
  ["Continuous presentation", "Operator dependent", "Automated rotation"],
];

export const faq: ProductFaq[] = [
  { question: "What is Procitec DashFlow?", answer: "DashFlow is a browser-based display automation tool that rotates selected dashboards and charts on shared operational screens. Typical locations include shopfloors, energy monitoring rooms, plant KPI walls and customer-facing displays." },
  { question: "Does DashFlow collect data from equipment?", answer: "The underlying monitoring application collects equipment data. DashFlow presents its existing dashboards." },
  { question: "Do we need additional hardware?", answer: "A compatible existing computer or mini PC and a television or monitor can run the display." },
  { question: "Can multiple dashboards be displayed on a single television?", answer: "Yes. Selected compatible dashboards and charts can be presented sequentially on the same screen." },
  { question: "Can we configure dashboard rotation time?", answer: "Yes. Configure the dashboard delay and chart viewing time for the display." },
  { question: "Can we display our company logo?", answer: "Yes. Upload a 512 × 512 px PNG customer logo and choose its placement on the display." },
  { question: "Does DashFlow support fullscreen display?", answer: "Yes. DashFlow provides fullscreen presentation for shared operational screens." },
  { question: "What happens if the browser is refreshed?", answer: "DashFlow can resume a running dashboard rotation after a page refresh." },
  { question: "Can DashFlow work without internet connectivity?", answer: "License-key verification runs offline. The display computer still needs the connectivity required by the underlying dashboard." },
  { question: "Does DashFlow support every IoT dashboard platform?", answer: "The current Chrome extension is configured for dashboards on iot.theiox.com. Confirm the required dashboards and widgets during a demo before deployment." },
  { question: "Can DashFlow be used in multiple departments?", answer: "Yes. Configure each operational display for its department, subject to the applicable deployment and licensing arrangements." },
  { question: "How does DashFlow licensing work?", answer: "An offline license key activates DashFlow for one year from activation." },
];
