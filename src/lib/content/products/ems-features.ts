// These are the product workflows described in the approved public EMS brief.
export const features = [
  {
    id: "consumption", title: "Energy consumption", heading: "Track energy use by load",
    description: "Review the energy used by connected loads. A feeder total gives an energy manager a starting point for investigating changes during a shift.",
  },
  {
    id: "demand", title: "Electrical demand", heading: "See when demand peaks",
    description: "Follow electrical demand at a metered point. A peak during start-up can have a different cause from a sustained increase across a shift.",
  },
  {
    id: "performance", title: "Equipment-level energy performance", heading: "Compare energy use per unit",
    description: "Review energy use in the context of the equipment and the work it performed. For a production line, comparing kWh per unit helps account for changes in output.",
  },
] as const;

// Preserve inbound section links from the earlier overview as site-scoping questions.
export const siteQuestions = [
  ["monitoring", "Metering points", "Which meters serve the equipment you want to monitor?"],
  ["quality", "Power quality", "Which electrical disturbances are you investigating, and what measurements are available?"],
  ["reactive", "Reactive power", "Does the site track reactive energy or power factor on its electricity bill?"],
  ["cost", "Energy costs", "Which tariff periods and charges apply to the load?"],
  ["equipment", "Equipment boundaries", "Does the meter serve one machine, several loads or a complete feeder?"],
  ["distribution", "Electrical distribution", "Which incomers and downstream feeders appear on the single-line diagram?"],
  ["renewable", "On-site generation", "Where are imported, exported and locally generated energy measured?"],
  ["alerts", "Response to excursions", "Who should investigate demand excursions and what information do they need?"],
  ["intelligence", "Forecasting requirements", "What planning decision would a demand forecast inform?"],
  ["carbon", "Emissions reporting", "Which electricity totals and emission factors does your reporting process use?"],
  ["multisite", "Site coverage", "Which sites need coverage and do they meter comparable loads?"],
  ["reporting", "Reporting requirements", "Who needs the figures, in what format and at what interval?"],
  ["mobile", "Point of use", "Will staff review readings in a control room or beside the equipment?"],
] as const;
