---
figures:
  - src: /figures/ac-utilization-categories.jpg
    width: 1008
    height: 672
    alt: "A three-pole contactor beside a squirrel-cage induction motor on a workshop bench"
    caption: "AI illustration of a motor and contactor. Starting and stopping a pump at speed and repeatedly jogging the same motor impose different duties on the contacts. The ratings below come from a specific manufacturer’s data sheet."
metaDescription: "Compare IEC 60947 AC utilization categories for heaters, motor starting and jogging, and see how to read AC-1, AC-3 and AC-4 contactor ratings."
editorialNotes: |-
  The worked ratings are for the exact LC1D09BD catalogue reference. Use the current data sheet and coordination tables for the device being specified.

  [Schneider Electric · LC1D09BD data sheet, p. 1](https://iportal.se.com/Contents/docs/SQD-LC1D09BD.PDF) · [IEC 60947-4-1 · Electromechanical contactors and starters](https://webstore.iec.ch/en/publication/74487) · [Bureau of Indian Standards · Switchgear handbook and category tables](https://www.bis.gov.in/wp-content/uploads/2025/03/news_2024-10-01_117.pdf) · [IEC 61095 · Household and similar contactors](https://webstore.iec.ch/en/publication/72007) · [IEC 60947-6-1 · Transfer switching equipment](https://webstore.iec.ch/en/publication/90494) · [ABB · Transfer switch utilization and withstand ratings](https://library.e.abb.com/public/4b155186cf08d91ec2256ce100465b85/1SCC301007C0201.pdf)
---

## Utilization Categories indicate the type of Load and Duty Cycle of the load basis which selection of Switchgear should be done for the intended application.

A contactor rated 25 A for a heater is rated 9 A for ordinary motor switching. Its motor power rating falls again when the duty changes from running a pump to jogging a motor. Which line on the data sheet applies?

### What does an AC utilization category tell you?

A category describes the load and the conditions under which a device makes, carries and breaks current. A heater draws nearly steady current. A motor draws a high starting current, and a jog command can open the contactor before the motor reaches speed. To select a device, read the category alongside the operating voltage, the current or motor power for that duty, and the permitted switching frequency.

### Utilization Categories defines operating conditions for Switchgear – Contactor, Relay, Circuit Breaker, Fuse, Semiconductor Controllers, Transfer Switch, etc. The Operating Conditions are dependent on the load to be Switched / Controlled.

| AC Category | Typical Application : Load, Switchgear, Operation | Switchgear<br>Standard |
| --- | --- | --- |
| AC 1 | Load Type: Non Inductive or Slightly inductive loads, with Power Factor greater than 0.95,<br>eg: Resistive load, heating.<br>Switchgear: Electromechanical contactors.<br>Operation: Switching. | IEC60947-4-1 |
| AC 2 | Load Type: Slip-ring motor.<br>Switchgear: Electromechanical contactors.<br>Operation: Switching off. | IEC60947-4-1 |
| AC 3 | Load Type: Squirrel cage motors.<br>Switchgear: Electromechanical contactors.<br>Operation : Starting, Switching off during running. | IEC60947-4-1 |
| AC 4 | Load Type: Squirrel cage motor.<br>Switchgear: Electromechanical contactors.<br>Operation: Starting, Plugging, Inching. | IEC60947-4-1 |
| AC 5a | Load Type: Discharge lamps.<br>Switchgear: Electromechanical contactors.<br>Operation: Switching. | IEC60947-4-1 |
| AC5b | Load Type: Incandescent lamps.<br>Switchgear: Electromechanical contactors.<br>Operation: Switching. | IEC60947-4-1 |
| AC 6a | Load Type: Transformers.<br>Switchgear: Electromechanical contactors.<br>Operation: Switching. | IEC60947-4-1 |
| AC 6b | Load Type: Capacitor banks.<br>Switchgear: Electromechanical contactors.<br>Operation: Switching. | IEC60947-4-1 |
| AC 7a | Load Type: Slightly Inductive Household load, eg. Mixer.<br>Switchgear: Electromechanical contactors for household purpose, eg. Miniature Contactor.<br>Operation: Switching. | IEC61095 |
| AC 7b | Load Type: Household motor loads, eg; Fan, Vaccume pump motor.<br>Switchgear: Electromechanical contactors for household purpose, eg. Miniature Contactor.<br>Operation: Switching, occasional inching, plugging | IEC61095 |
| AC 7c | Load Type: Compensated electric discharge lamp control.<br>Switchgear: Electromechanical contactors for household purpose, eg. Miniature Contactor.<br>Operation: Switching. | IEC61095 |
| AC 8a | Load Type: Hermetic refrigerant compressor motor<br>Switchgear: Electromechanical contactors.<br>Operation: Manual resetting overload control. | IEC60947-4-1 |
| AC 8b | Load Type: Hermetic refrigerant compressor motor<br>Switchgear: Electromechanical contactors.<br>Operation: Automatic resetting overload control. | IEC60947-4-1 |
| AC 12 | Load Type: Resistive and solid state load with Opto-coupler Isolation.<br>Switchgear: Electromechanical control circuit devices, eg. Aux Contacts.<br>Operation: Switching, Control. | IEC60947-5-1 |
| AC 13 | Load Type: Solid state load with transformer Isolation.<br>Switchgear: Electromechanical control circuit devices, eg. Aux Contacts.<br>Operation: Switching, Control. | IEC60947-5-1 |
| AC 14 | Load Type: Small Electromagnetic loads.<br>Switchgear: Electromechanical control circuit devices, eg. Aux Contacts.<br>Operation: Switching, Control. | IEC60947-5-1 |
| AC 15 | Load Type: AC Electromagnetic loads.<br>Switchgear: Electromechanical control circuit devices, eg. Aux Contacts.<br>Operation: Switching, Control. | IEC60947-5-1 |
| AC 20A | Load Type: All.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching under no load condition. Frequent operation. | IEC60947-3 |
| AC 20B | Load Type: All.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Infrequent operation. | IEC60947-3 |
| AC 21A | Load Type: Resistive load with moderate overload.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Frequent operation. | IEC60947-3 |
| AC 21B | Load Type: Resistive load with moderate overload.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Infrequent operation. | IEC60947-3 |
| AC 22A | Load Type: Mix Resistive and Inductive loads with moderate overload.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Frequent operation. | IEC60947-3 |
| AC 22B | Load Type: Mix Resistive and Inductive loads with moderate overload.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Infrequent operation. | IEC60947-3 |
| AC 23A | Load Type: Highly Inductive load, eg: Motor.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Frequent operation. | IEC60947-3 |
| AC 23B | Load Type: Highly Inductive load, eg: Motor.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Infrequent operation. | IEC60947-3 |
| AC 31A | Load Type: Non Inductive, slightly inductive.<br>Switchgear: Multiple function equipment – Transfer switching equipment, eg: ATS<br>Operation: Switching. With no rated short time withstand capacity. | IEC60947-6-1 |
| AC 31B | Load Type: Non Inductive, slightly inductive.<br>Switchgear: Multiple function equipment – Transfer switching equipment, eg: ATS<br>Operation: Switching. With rated short time withstand capacity. | IEC60947-6-1 |
| AC 32A | Load Type: Mixed resistive and slightly inductive load with moderate overload.<br>Switchgear: Multiple function equipment – Transfer switching equipment, eg: ATS<br>Operation: Switching. With no rated short time withstand capacity. | IEC60947-6-1 |
| AC 32B | Load Type: Mixed resistive and slightly inductive load with moderate overload.<br>Switchgear: Multiple function equipment – Transfer switching equipment, eg: ATS<br>Operation: Switching. With rated short time withstand capacity. | IEC60947-6-1 |
| AC 33A | Load Type: Highly Inductive load, eg: Motor.<br>Switchgear: Multiple function equipment – Transfer switching equipment, eg: ATS<br>Operation: Switching. With no rated short time withstand capacity. | IEC60947-6-1 |
| AC 33B | Load Type: Highly Inductive load, eg: Motor.<br>Switchgear: Multiple function equipment – Transfer switching equipment, eg: ATS<br>Operation: Switching. With rated short time withstand capacity. | IEC60947-6-1 |
| AC 35 | Load Type: Electric discharge lamp.<br>Switchgear: Multiple function equipment – Transfer switching equipment, eg: ATS<br>Operation: Switching. | IEC60947-6-1 |
| AC 36 | Load Type: Incandescent lamp.<br>Switchgear: Multiple function equipment – Transfer switching equipment, eg: ATS.<br>Operation: Switching. | IEC60947-6-1 |
| AC 40 | Load Type: Mix Resistive and Inductive loads.<br>Switchgear: CPS-Control and protective switching devices, eg. Integral Contactor breaker.<br>Operation: Control &amp; Switching. | IEC60947-6-2 |
| AC 41 | Load Type: Non Inductive, slightly inductive. eg: resistance furnace.<br>Switchgear: CPS-Control and protective switching devices, eg. Integral Contactor breaker.<br>Operation: Control &amp; Switching. | IEC60947-6-2 |
| AC 42 | Load Type: Slip-ring motor.<br>Switchgear: CPS-Control and protective switching devices, eg. Integral Contactor breaker.<br>Operation: Control &amp; Switching.<br>Operation: Switching off. | IEC60947-6-2 |
| AC 43 | Load Type: Squirrel cage motors.<br>Switchgear: CPS-Control and protective switching devices, eg. Integral Contactor breaker.<br>Operation: Starting, Switching off during running. | IEC60947-6-2 |
| AC 44 | Load Type: Squirrel cage motors.<br>Switchgear: CPS-Control and protective switching devices, eg. Integral Contactor breaker.<br>Operation: Starting, Plugging, Inching. | IEC60947-6-2 |
| AC 45A | Load Type: Electric discharge lamp.<br>Switchgear: CPS-Control and protective switching devices, eg. Integral Contactor breaker.<br>Operation: Control &amp; Switching. | IEC60947-6-2 |
| AC 45B | Load Type: Incandescent<br>Switchgear: CPS-Control and protective switching devices, eg. Integral Contactor breaker.<br>Operation: Control &amp; Switching. | IEC60947-6-2 |
| AC 51A | Load Type: Non Inductive or Slightly inductive loads.<br>Switchgear: AC semiconductor motor controllers and starters, eg. Soft Starter.<br>Operation: Switching. | IEC60947-4-2 |
| AC 51B | Load Type: Non Inductive or Slightly inductive loads.<br>Switchgear: AC semiconductor motor controllers and starters, eg. Soft Starter.<br>Operation: Switching. | IEC60947-4-2 |
| AC 52A | Load Type: Slip ring motor.<br>Switchgear: AC semiconductor motor controllers and starters, eg. Soft Starter.<br>Operation: Control of slip ring motor stators for 8 hour duty with on load current for start, acceleration &amp; run. | IEC60947-4-2 |
| AC 52B | Load Type: Slip ring motor.<br>Switchgear: AC semiconductor motor controllers and starters, eg. Soft Starter.<br>Operation: Bypassed during motor running. | IEC60947-4-2 |
| AC 53A | Load Type: Control of squirrel cage Induction motor on 8 hour duty with on load current<br>for start, acceleration and run.<br>Switchgear: AC semiconductor motor controllers and starters, eg. Soft Starter.<br>Operation: Soft-Starter Control. These Soft starters are not bypassed during motor running. | IEC60947-4-2 |
| AC 53B | Load Type: Control of squirrel cage induction motors on intermittent duty.<br>Switchgear: AC semiconductor motor controllers and starters, eg. Soft Starter.<br>Operation: Soft-Starter Control. These Soft starters are bypassed during motor running. | IEC60947-4-2 |
| AC 55A | Load Type: Electric Discharge lamp.<br>Switchgear: AC semiconductor controllers and contactors for non-motor loads, eg. IGBT.<br>Operation: Switching. | IEC60947-4-3 |
| AC 55B | Load Type: Incandescent<br>Switchgear: AC semiconductor controllers and contactors for non-motor loads, eg. IGBT.<br>Operation: Switching. | IEC60947-4-3 |
| AC 56A | Load Type: Transformer.<br>Switchgear: AC semiconductor controllers and contactors for non-motor loads, eg. IGBT.<br>Operation: Switching. | IEC60947-4-3 |
| AC 56B | Load Type: Capacitor bank.<br>Switchgear: AC semiconductor controllers and contactors for non-motor loads, eg. IGBT.<br>Operation: Switching. | IEC60947-4-3 |
| AC 58A | Load Type: Hermetic refrigerant compressor motor with automatic resetting of overload releases.<br>Switchgear: AC semiconductor motor controllers and starters, eg. Soft Starter.<br>Operation: Control for 8 hour duty with on load current for start, acceleration &amp; run. | IEC60947-4-2 |
| AC 58B | Load Type: Hermetic refrigerant compressor motor with automatic resetting of overload releases.<br>Switchgear: AC semiconductor motor controllers and starters, eg. Soft Starter.<br>Operation: Start of Motor, then bypassed during motor running. | IEC60947-4-2 |
| AC 140 | Load Type: Small electromagnetic loads with holding (closed) current 0.2A or less.<br>Switchgear: Control circuitdevices and switching elements – Proximity switches, eg. contactor relays<br>Operation: Switching. | IEC60947-5-2 |
|  |  |  |
|  |  |  |

*AC Utilization Categories IEC 60947*

### One contactor, three different ratings

<table>
<caption>Schneider Electric TeSys LC1D09BD at 400 V AC</caption>
<thead>
<tr><th scope="col">Duty</th><th scope="col">Published rating</th><th scope="col">Typical operation</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">AC-1</th><td>25 A</td><td>Switch a resistance heater.</td>
</tr>
<tr><th scope="row">AC-3</th><td>9 A, 4 kW</td><td>Start a cage motor and switch it off after it reaches running speed.</td>
</tr>
<tr><th scope="row">AC-4</th><td>2.2 kW</td><td>Jog a cage motor or reverse its torque by plugging.</td>
</tr>
</tbody></table>

For the **400 V, 4 kW pump** starting directly and stopping while running, read the LC1D09BD’s **AC-3 motor rating of 9 A, 4 kW**. Its **25 A AC-1** rating is for resistive duty. Check motor nameplate current, starting duty, switching frequency and temperature against the contactor data. Repeated jogging requires a separate AC-4 check.

### Which device are you selecting?

<ul>
<li><strong>Motor contactor, IEC 60947-4-1.</strong> AC-2 covers starting and stopping slip-ring motors. For cage motors, distinguish ordinary AC-3 switching, AC-3e for motors with higher locked-rotor current, and AC-4 for inching or plugging. Check the manufacturer’s rating for the actual motor.</li>
<li><strong>Switch-disconnector, IEC 60947-3.</strong> Both AC-20A and AC-20B are off-load duties. AC-21 covers resistive loads, AC-22 mixed resistive and inductive loads, and AC-23 motor or other highly inductive loads. In this family A and B distinguish frequent and infrequent operation respectively. An AC-20B marking by itself does not permit opening a running pump circuit.</li>
<li><strong>Transfer switch, IEC 60947-6-1.</strong> Look for the declared load category, such as AC-31, AC-32 or AC-33, and the edition on the data sheet. The A or B suffix addresses operating frequency. Check short-circuit capability separately, including the declared short-time withstand current (Icw) and its duration where applicable.</li>
</ul>

A component rating answers a switching-duty question. Verifying how the complete switchboard behaves during an internal fault requires evidence for the assembled equipment. <a href="/lv-internal-arc-protection/after/">Read the guide to internal arc protection in low-voltage assemblies</a>.

<details>
<summary>Other AC category families in the archive</summary>
<ul>
<li><strong>Special contactor loads, IEC 60947-4-1.</strong> AC-5a and 5b cover discharge and incandescent lighting respectively. AC-6a covers transformers and 6b capacitor banks. For hermetic refrigerant compressor motors, AC-8a refers to a manually reset overload release and 8b to automatic reset.</li>
<li><strong>Household and similar contactors, IEC 61095.</strong> AC-7a covers slightly inductive loads, 7b motor loads, 7c compensated discharge lamps and 7d LED lighting. This family has its own product standard.</li>
<li><strong>Control and sensing circuits.</strong> IEC 60947-5-1 uses AC-12 and 13 for control loads including electronic inputs, with the method of isolation helping distinguish them. AC-14 and 15 address electromagnetic loads. IEC 60947-5-2 uses AC-140 for proximity switches serving small electromagnetic loads with holding current up to 0.2 A.</li>
<li><strong>Combined control and protective switching, IEC 60947-6-2.</strong> The AC-40 series includes distribution, resistive loads, slip-ring and cage motors, and lamp switching. Match the individual category to the application, including AC-43 for a normally started and stopped cage motor or AC-44 for inching and plugging.</li>
<li><strong>Semiconductor motor controllers, IEC 60947-4-2.</strong> AC-52, 53 and 58 relate to slip-ring motors, cage motors and hermetic compressor motors respectively. Read the complete duty designation. The selection can depend on how long the semiconductors carry current and the cooling interval between starts.</li>
<li><strong>Semiconductor controllers for non-motor loads, IEC 60947-4-3.</strong> AC-51 covers resistive or slightly inductive loads. AC-55a/b address lighting, and AC-56a/b transformers and capacitor banks. Look up AC-51 under the non-motor standard when selecting a heater controller.</li>
</ul></details>
