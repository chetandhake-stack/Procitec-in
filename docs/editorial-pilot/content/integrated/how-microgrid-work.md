---
figures:
  - src: /figures/microgrid-operation.jpg
    width: 1152
    height: 590
    alt: "Motor-driven refrigeration compressors and pipework in an industrial plant room"
    caption: "AI-generated refrigeration plant illustration. The worked example tracks the power needed to keep this type of load running."
editorialNotes: |-
  DOE describes load control, intentional islanding and resynchronization. The NREL controller study shows how grid-forming resources regulate an isolated system and how reconnection conditions are checked in its test cases.

  [DOE · Microgrids for Resiliency](https://www.energy.gov/sites/default/files/2024-01/28-01-2021_doe-voe-microgrids-for-resiliency-report-2_0.pdf) · [NREL · Controller hardware-in-the-loop evaluation, Section IV](https://docs.nlr.gov/docs/fy24osti/89074.pdf)
---

To understand how a microgrid works, Lests first understand how the utility grid works.

The utility grid connects Industries, Buildings &amp; homes to central power generating sources – like Thermal Power Station, Hydro Power Station, Nuclear Power Stations, which allow us to use Industrial Machines, Motors, Forging machines, appliances, heating/cooling systems and electronics. Now, When this interconnected systems and devices needs to be repaired for breakdowns, every connected devices are affected.

This is where a microgrid can be useful.

### MicroGrid generally operates while connected to the grid, that is Utility grid connected mode, but importantly, it can break off and operate on its own, that is Island mode, using local energy generation sources in times of crisis like storms or power outages, or for other reasons.

A microgrid can connect and disconnect from the grid to enable it to operate in both

- Grid connected mode
- Island mode

With the utility connected, the cold store can import the power its solar array cannot supply. Once islanded, local resources must balance every kilowatt of load the plant keeps running.

## Follow the power through three operating conditions

Consider a cold store with 90 kW of essential load and 60 kW of packing load that can stop. In daylight its rooftop solar is delivering 35 kW. The table compares the AC power needed from the grid or battery in three operating conditions.

<table>
<caption>Power supplied to the cold store (kW)</caption>
<thead>
<tr><th scope="col">Operating condition</th><th scope="col">Utility import</th><th scope="col">Solar</th><th scope="col">Battery discharge</th><th scope="col">Load served</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Connected, daylight</th><td>115</td><td>35</td><td>0</td><td>150</td>
</tr>
<tr><th scope="row">Islanded, daylight</th><td>0</td><td>35</td><td>55</td><td>90</td>
</tr>
<tr><th scope="row">Islanded, after dark</th><td>0</td><td>0</td><td>90</td><td>90</td>
</tr>
</tbody></table>

Read the first transition down the load column. When the utility disconnects, the 60 kW packing feeder drops out. Refrigeration and controls still need 90 kW, supplied by 35 kW of solar and 55 kW from the battery. After dark, solar falls to zero and the battery supplies all 90 kW.

A microgrid are powered by distributed sources like Solar Panels, Wind Turbine, mini Hydro Plants. At times, MicroGrids may also have energy Storage systems like Batteries etc.

## What holds voltage and frequency in the island?

The point of common coupling is the interface with the utility. In this example, protection isolates the site at that interface, and a grid-forming battery inverter establishes voltage and frequency for the island. Compatible solar inverters can then supply power within that island. The controller coordinates the sources and the loads that can run.

A grid-connected solar installation needs equipment and controls designed for intentional island operation to contribute during the outage. Confirm transfer performance separately for loads such as refrigeration controls that can trip on even a brief interruption.

A microgrid connects to the grid at a PCC – point of common coupling that maintains voltage-frequency and power parameters at the same level as that of main utility grid. In case of any abnormal issue, grid failure, disaster thee MicroGrid can disconnect itself and operate in Island mode.

While MicroGrid are connected with Utility Grid, Important parameters of Generation and Load are constantly are communicated with LDC – Load dispatch center of the utility grid, through Remote telemetry to main Utility SCADA.

## What happens when the utility returns?

For a running island to reconnect in parallel, its voltage magnitude, frequency and phase angle must be within the limits specified for that connection. The site’s protection and utility agreement govern reconnection. A system designed for an interrupted transfer can have a different restoration sequence.

The power balance answers what can run at each instant. For an outage that lasts several hours, the next question is how much energy the site needs. <a href="/microgrid-feasibility/after/">Estimate the four-hour energy requirement</a>.
