---
figures:
  - src: /figures/microgrid-boundary.jpg
    width: 1152
    height: 648
    alt: "Rooftop solar and outdoor energy equipment beside an industrial warehouse"
    caption: "Illustrative cold-store campus, generated with AI. The electrical drawing identifies which circuits can receive island power."
editorialNotes: |-
  The U.S. Department of Energy describes the electrical boundary, critical and controllable loads, generation, storage and controller roles in its utility experience report, printed pages 14–16. Laboratory testing at Borrego Springs illustrates how a battery inverter can provide the island’s voltage and frequency reference.

  [DOE · Microgrids for Resiliency](https://www.energy.gov/sites/default/files/2024-01/28-01-2021_doe-voe-microgrids-for-resiliency-report-2_0.pdf) · [Borrego Springs grid-forming inverter study](https://research-hub.nlr.gov/en/publications/power-hardware-in-the-loop-experiments-of-a-microgrid-with-a-grid-2/)
---

## Microgrid is a group of interconnected loads and distributed energy sources within defined electrical boundaries that acts as a single controllable grid.

A cold store can have rooftop solar and still lose refrigeration when the grid fails. Trace the electrical boundary to see which sources can supply which loads during an outage.

### Trace the electrical boundary

A grid-connected microgrid brings local generation or storage and selected loads under coordinated control. Its point of common coupling (PCC) is the electrical connection to the utility. The site can exchange power there while connected. During intentional island operation, the site isolates the island from the utility and supplies it from local resources.

Start with the plant’s single-line diagram. Find the utility connection, the sources that can operate together in an island, and the feeders they can supply. Two buildings can share a fence and a solar installation while only one has a feeder backed by the microgrid.

A microgrid can connect and disconnect from the grid to enable it to operate in both

- Grid connected mode
- Island mode

Microgrid is small, advanced electric grid with features that make it especially adept at managing energy and ensuring its reliable delivery. Self-sufficient, a microgrid serves a discrete geographic footprint, such as a college campus, hospital complex, business center, or neighborhood.

Within microgrid one or more kinds of distributed energy sources like solar panels, wind turbines, generators that produce its power. In addition, many newer microgrid contain energy storage like batteries etc.

### Which loads does the cold store need?

During the example shift, the cold store draws 150 kW. Keeping the product cold requires two feeders inside the island. The packing line can stop until the utility returns.

<figure><div class="flow"><div><b>75 kW</b>Refrigeration compressors, pumps and fans.</div><div><b>15 kW</b>Process controls and other essential auxiliaries.</div><div><b>60 kW</b>Packing and other deferrable loads.</div></div><figcaption>The first two groups total 90 kW. The proposed island supplies those feeders. The 60 kW packing group can wait.</figcaption></figure>

The island must supply 75 kW of refrigeration and 15 kW of controls, or **90 kW of running load**. The 60 kW packing feeder stays off during the outage. Use 90 kW as the load in the operating example, then check compressor starting current and the energy needed over the outage separately.

Some also now have electric vehicle charging stations.

Interconnected to nearby Industries and buildings, the microgrid provides electricity and for its customers, delivered, monitored and controlled via SCADA.

### What makes the site capable of islanding?

A grid-connected solar array can lower imported energy while the utility is available. To keep refrigeration running after an outage, the site also needs an isolation scheme, a source that can establish local voltage and frequency, and controls that coordinate supply and demand. Depending on the design, that source can be a generator or a battery with a grid-forming inverter.

The operating example follows the same 90 kW refrigeration load through a daylight outage and into the evening. <a href="/microgrid-operation/after/">Follow the cold store into island operation</a>.
