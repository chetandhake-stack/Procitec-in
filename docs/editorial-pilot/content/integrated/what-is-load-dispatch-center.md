---
figures:
  - src: /figures/load-despatch-room.jpg
    width: 1152
    height: 768
    alt: "A grid operator facing a network diagram and power trend displays in an illustrative load despatch control room"
    caption: "AI-generated illustration of a fictional control room. Operators use network diagrams to locate a change and time trends to see when it began."
editorialNotes: |-
  Sections 26, 28 and 32 of India’s Electricity Act set out the three levels of responsibility. The Ministry of Power describes the use of SCADA for grid monitoring. Maharashtra SLDC provides a state operator’s account of scheduling and real-time functions. The example is fictional and does not calculate settlement charges.

  [India Code · Electricity Act, 2003](https://www.indiacode.nic.in/bitstream/123456789/13653/1/a2003-36.pdf) · [Ministry of Power · SCADA in load despatch centres](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1947377&lang=2&reg=48) · [Maharashtra State Load Despatch Centre · Functions](https://mahasldc.in/profile-1)
---

## Load dispatch center is a coordinating agency for state electricity boards for ensuring a mechanism for safe and secure grid operation.

A state schedules 700 MW of imports for the evening. Its measured drawal rises to 760 MW. What can the control room tell from that difference, and who coordinates the response?

### Who coordinates which part of the grid?

A load despatch centre coordinates electricity generation and flows across a defined part of the grid. In India the statutory spelling is <em>despatch</em>. The Electricity Act sets out the responsibilities of the state, regional and national centres.

<div class="flow"><div><b>State · SLDC</b>Coordinates scheduling and despatch within the state, monitors its grid and supervises the intra-state transmission system.</div><div><b>Regional · RLDC</b>Coordinates operation across the region, monitors regional power flows and supervises the inter-state transmission system within its remit.</div><div><b>National · NLDC</b>Coordinates scheduling and despatch among the regional centres so transfers between regions fit the national operating plan.</div></div>

Load dispatch center is an important link between generation and transmission, which co- ordinates the power requirements of consumers of electricity and Power availability in the Utility Grid.

### Read a scheduled drawal against the measured drawal

Suppose a state expects 2,400 MW of demand and 1,700 MW of generation inside its boundary. Its planned net import is 700 MW. The table compares scheduled and metered imports over the same 15 minutes.

<table>
<caption>One evening interval at the state boundary</caption>
<thead>
<tr><th scope="col">Quantity</th><th scope="col">Scheduled</th><th scope="col">Actual</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">State demand</th><td>2,400 MW</td><td>2,460 MW</td>
</tr>
<tr><th scope="row">In-state generation</th><td>1,700 MW</td><td>1,700 MW</td>
</tr>
<tr><th scope="row">Net import</th><td>700 MW</td><td>760 MW</td>
</tr>
</tbody></table>

For this 15-minute interval the scheduled import was **700 MW**, and the boundary meter recorded **760 MW**. The deviation was **+60 MW**, equivalent to **15 MWh** of extra imports. Check the timestamp, demand and local generation for that interval before attributing the change to a plant outage or a rise in load.

Load dispatch center is the agency which performs dispatch and control function to ensure continutity and quality of power supply to the consumers. All the modern load dispatch center use the SCADA for collecting, monitoring and controlling system parameters.

### What can the control room learn from telemetry?

Supervisory control and data acquisition (SCADA) brings in measurements such as power flow, frequency and voltage from the network. An operator can compare boundary flows with the schedule, check whether telemetry is fresh, and look at generator output and transmission loading. In the example, unchanged local generation and higher demand account for the increased import. A plant outage could produce a similar import trend with a different cause.

The state centre coordinates with the regional centre and the participants concerned when a change needs attention. The available generation, its ramping capability and transmission constraints affect the options. For a plant energy manager, a regional schedule and the plant’s own demand-meter reading answer different questions. The former describes a planned grid exchange. The latter measures what crossed the plant connection.
