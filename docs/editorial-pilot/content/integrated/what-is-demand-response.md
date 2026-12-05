---
figures:
  - src: /figures/demand-response.jpg
    width: 1152
    height: 768
    alt: "Industrial water storage tanks with transfer pumps and connecting pipes"
    caption: "AI-generated illustration of a water system. Usable tank volume determines how long a transfer pump can pause while the process keeps drawing water."
editorialNotes: |-
  PJM describes an operator-requested reduction program. FERC explains the purpose of a customer baseline in paragraphs 54–55 of its order. These sources illustrate the measurement principle. The plant, volumes, interval data and event are illustrative, and compensation depends on the participant’s own program.

  [PJM · Demand Response](https://www.pjm.com/markets-and-operations/demand-response.aspx) · [FERC · Customer baselines and measurement of load reductions](https://ferc.gov/sites/default/files/2020-05/20160601164307-IN12-10-000.pdf)
---

## Demand response is a strategy used by electric utility companies to reduce or shift energy consumption from peak hours of the day, when the demand for electricity is the greatest to leaner demand periods.

Demand response is a change in the power consumption of an electric utility customer to better match the demand for power with the supply.

A water tank gives a plant some choice over when to run its transfer pumps. See how the operator can use that flexibility during a grid event and measure the reduction at the utility meter.

### Which part of the load can move?

Demand response is a change in electricity use prompted by a price signal or a grid program. A plant might move pumping to a lower-price period or respond to a request to reduce imports for half an hour. The same pump can also help manage the plant’s own maximum demand. For a grid event, the operator needs the event times, the measurement point and the program’s rules for demonstrating delivery.

Consider a transfer pump that fills a buffer tank while a separate pump maintains process pressure. At a net draw of 30 m³/h, a 30-minute transfer pause uses 15 m³ of inventory <em>above</em> the minimum operating level. Check the actual tank level, pressure requirements and refill window before offering that flexibility.

Demand response is consumers responding by reducing their current power demand for given time period, basis

- Different tariff during peak load time zone,
- Financial incentive during off peak load time,
- Signal from utility, based on consumer load

### How much reduction did the meter show?

The baseline estimates what the site would have drawn without the event. Use the program’s method for choosing comparable periods and making any allowed adjustments. In this example the baseline is already established. Each reading below is a 15-minute average at the same site meter.

<table>
<caption>Illustrative half-hour event</caption>
<thead>
<tr><th scope="col">Interval</th><th scope="col">Baseline</th><th scope="col">Metered</th><th scope="col">Reduction</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">16:00–16:15</th><td>200 kW</td><td>170 kW</td><td>30 kW</td>
</tr>
<tr><th scope="row">16:15–16:30</th><td>220 kW</td><td>170 kW</td><td>50 kW</td>
</tr>
</tbody></table>

**Event-average demand reduction** is (30 + 50) ÷ 2 = **40 kW** across equal 15-minute intervals.

**Energy below baseline** is (30 × 0.25) + (50 × 0.25) = **20 kWh** over the half-hour. Both results use whole-site meter readings. Pump restart after 16:30 belongs to the next interval.

Hence, consumers should create their energy baseline by measuring how their load pattern is during different tariff zones in a day and also measure pattern of their maximum demand. After this they can shift usage to another suitable tariff zone and put demand control means to shed non priority load to keep maximum demand under control.

Demand Control means, like Demand Control Meter / Relay, can Measure Maximum Demand and give comand to reduce / shed non priority load.

### What happens when pumping resumes?

Record the tank level at the end of the event and the time it takes to restore it. If pumping moves to the next hour, that later import belongs in the daily energy total. Check the restart against other large loads to see whether it creates a new site peak. Keep the event notice, baseline, interval readings and operating log together so the reduction can be checked against the applicable program.

<a href="/maximum-demand-control/after/">See how the timing of one flexible load changes maximum demand</a>.
