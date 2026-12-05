---
figures:
  - src: /figures/microgrid-feasibility.jpg
    width: 1152
    height: 648
    alt: "Plant staff reviewing a site drawing near an enclosed standby generator"
    caption: "AI-generated site planning illustration. Existing standby equipment is a useful starting point for comparing options."
editorialNotes: |-
  Sandia’s conceptual design guide starts with outage tolerance, minimum service needs and constraints. NREL’s site study compares lifecycle cost and critical-load survival for solar, storage and standby generation. The cold-store figures and efficiencies here are illustrative assumptions.

  [Sandia · Microgrid Conceptual Design Guidebook](https://www.sandia.gov/research/publications/details/microgrid-conceptual-design-guidebook-2022-2022-04-19/) · [NREL · Increasing Resiliency Through Renewable Energy Microgrids](https://docs.nlr.gov/docs/fy17osti/69034.pdf)
---

## MicroGrid is a small Utility Grid Which can work collaoratively or in independently with the main Utility Grid.

Start with the service the plant needs during an outage. A four-hour refrigeration example shows how to estimate battery energy and compare microgrid benefits with the cost of keeping existing standby generation.

### Set a service target the plant can test

Suppose a cold store needs 90 kW of refrigeration and auxiliaries for four hours after a utility outage. Packing can stop. Record how long the controls can lose power, which motors must restart, and how much product is at risk. Those details give the team a common basis for comparing its existing standby generator with a solar-and-storage microgrid or a hybrid that retains the generator.

There are several Advantages of using MicroGrids and also there are few limititations which should be overcome in time to come :

## Advantages :

- MicroGrid Provides Clean/Renewable Energy, thus improves Environment
- MicroGrids are efficient and Cost effective compared to Conventional Utility Grid
- Grid connected MicroGrid can Improve the operation and stability of the main Grid
- MicroGrid inmproves resilience of the Utility Grid by islanding from the main Utility Grid during outage.
- MicroGrid along with Energy Storage can complement the main Grid in Peak load conditions
- MicroGrid can have ability to disconnect from main grid during disturbance or emergency and operate in Island mode independently
- MicroGrid reduces Demand on Utility Grid, hence can prevent Utility Grid failure
-

### What would four hours after dark require?

In this example the battery alone supplies a steady 90 kW AC load for four hours.

**Energy delivered to the load** is 90 kW × 4 h = **360 kWh AC**.

**Usable battery energy** accounts for losses. At 90% one-way discharge efficiency, 360 ÷ 0.90 = **400 kWh usable DC**.

**Nominal storage** also accounts for the discharge window. With 80% of nominal energy available, 400 ÷ 0.80 = **500 kWh DC**. Inverter power is a separate sizing check.

The inverter must also deliver 90 kW continuously in this example. Check motor-starting demand and reactive power separately. Actual runtime depends on charge at the start of the outage, equipment auxiliaries, temperature, ageing and the measured load profile. If the supplier already quotes usable AC energy at the load, compare that figure directly with 360 kWh and avoid counting the same losses twice.

## Limitations / Barriers to Implement MicroGrid ?

- Bigest Barrier to implement MicroGrid, may be Government or bodies who run Conventional Utility Grid, which at times imposes several restrictions, Billing norms etc.
- Consistency and Reliablty Power Quality supply from MicroGrid are yet to be Proven.
- Energy Storage is a big concern, in case of limitation availability of Natural resources like Sunline, Wind, Hydro etc.
- Grid Synchronization and Load Dispatch Functions are yet to be proven, However in that Case MicroGrid can work in Island Mode and switch to Utility Grid only in case of failure of MicroGrid or Demand rise etc.

### Where does the value come from?

<ul>
<li><b>Outage cover.</b> Compare hours of service and interruption tolerance for the same critical feeders. For generator options, include fuel on hand and access to refuelling during longer outages.</li>
<li><b>Electricity costs.</b> Model imports against the site tariff and interval demand. A battery used to reduce a billed peak can enter the next outage partly discharged. Model the reserve the plant intends to keep.</li>
<li><b>Fuel and emissions.</b> Compare local generation, generator fuel and electricity used to charge storage over the same operating year. The fuel mix and dispatch schedule determine the outcome.</li>
<li><b>Delivery and upkeep.</b> Include interconnection, protection, switchgear, controls, commissioning, maintenance and replacement costs. Check the proposed operating modes and any export arrangement with the local utility.</li>
</ul>

A useful feasibility brief gives each option the same outage scenarios, load data and cost period. The decision then turns on which option meets the cold store’s service target at an acceptable lifetime cost. <a href="/microgrid-basics/after/">Review which feeders are inside the island</a>.
