---
figures:
  - src: /figures/dc-utilization-categories.jpg
    width: 1008
    height: 672
    alt: "An auxiliary contact block and a separate solenoid valve with its coil on a training bench"
    caption: "AI illustration. When a control contact switches a valve coil, look up the DC electromagnet duty. The power rating of the circuit controlled by the valve is a separate question."
metaDescription: "Match DC switching loads to IEC 60947 utilization categories and use a 24 V solenoid example to interpret a DC-13 contact endurance rating."
editorialNotes: |-
  [IEC 60947-5-1:2024 · Control circuit devices](https://webstore.iec.ch/en/publication/65935) · [IEC 60947-3 · Switches and disconnectors, 2025 amendment](https://webstore.iec.ch/en/publication/76292) · [BIS · Low-voltage switchgear category tables](https://www.bis.gov.in/wp-content/uploads/2025/03/news_2024-10-01_117.pdf) · [Schneider Electric · Auxiliary contact DC-13 endurance table](https://productinfo.se.com/tesysgigainstallationguide/tesys-giga-series-giga-contactors-and-giga-thermal-overload-relays-installation-guide/English/TeSys%E2%84%A2%20Giga%20Series%20Giga%20Contactors%20and%20Giga%20Thermal%20Overload%20Relays%20Installation%20Guide_0000447511.xml/%24/PanGu_AccessoryTechnicalCharacteristicsCPT_0000523954)
---

## Utilization Categories indicate the type of Load and Duty Cycle of the load basis which selection of Switchgear should be done for the intended application.

A valve coil draws only 1.5 A and the contact block carries a 10 A thermal marking. To check whether it will last two million switching cycles, look up the DC coil duty and the endurance table.

### Start with what the contacts will interrupt

A DC solenoid stores energy in its magnetic field while energised. Interrupting its current places a different duty on the contacts from opening a resistance heater circuit at the same current. DC also lacks the regular current zeros of AC. Read the device’s DC operational rating at the actual voltage and for the load being switched.

| DC Category | Typical Application | Switchgear<br>Standard |
| --- | --- | --- |
| DC 1 | Load Type: Non Inductive or Slightly inductive loads, eg: resistance furnace<br>Switchgear: Electromechanical contactors.<br>Operation: Switching. | IEC60947-4-1 |
| DC 3 | Load Type: Shunt motors.<br>Switchgear: Electromechanical contactors.<br>Operation: starting, plugging, inching, dynamic breaking of motors | IEC60947-4-1 |
| DC 5 | Load Type: Series motors.<br>Switchgear: Electromechanical contactors.<br>Operation: starting, plugging, inching, dynamic breaking of motors | IEC60947-4-1 |
| DC 6 | Load Type: Incandescent lamps<br>Switchgear: Electromechanical contactors.<br>Operation: Switching | IEC60947-4-1 |
| DC 12 | Load Type: Resistive and solid state loads with optocoupler isolation<br>Switchgear: Electromechanical control circuit devices, eg. Aux Contacts.<br>Operation: Control | IEC60947-5-1 |
| DC 13 | Load Type: DC Electromagnets<br>Switchgear: Electromechanical control circuit devices, eg. Aux Contacts.<br>Operation: Control | IEC60947-5-1 |
| DC 14 | Load Type: DC Electromagnet load with economy resistor<br>Switchgear: Electromechanical control circuit devices, eg. Aux Contacts.<br>Operation: Control | IEC60947-5-1 |
| DC 20A | Load Type: Connecting / Disconnecting under no load condition<br>Switchgear: Electromechanical control circuit devices, eg. Aux Contacts.<br>Operation: Connecting / Disconnecting. Frequent operation. | IEC60947-3 |
| DC 20B | Load Type: Connecting / Disconnecting under no load condition<br>Switchgear: Electromechanical control circuit devices, eg. Aux Contacts.<br>Operation: Connecting / Disconnecting. Infrequent operation. | IEC60947-3 |
| DC 21A | Load Type: Switching of resistive loads, with moderate overload<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Frequent operation. | IEC60947-3 |
| DC 21B | Load Type: Switching of resistive loads, with moderate overload<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Infrequent operation. | IEC60947-3 |
| DC 22A | Load Type: Switching of mixed resistive and inductive loads, with moderate overload, eg. shunt motors.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Frequent operation. | IEC60947-3 |
| DC 22B | Load Type: Switching of mixed resistive and inductive loads, with moderate overload, eg. shunt motors.<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Infrequent operation. | IEC60947-3 |
| DC 23A | Load Type: Switching of highly inductive load, eg. series motors<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Frequent operation. | IEC60947-3 |
| DC 23B | Load Type: Switching of highly inductive load, eg. series motors<br>Switchgear: Switches, disconnectors, switch-disconnectors.<br>Operation: Switching. Infrequent operation. | IEC60947-3 |

*IEC DC Utilization Categories*

### Which IEC 60947 category family applies?

<table>
<thead>
<tr><th scope="col">Device</th><th scope="col">Categories and duties</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Control contacts<br>Part 5-1</th><td>DC-12 covers resistive loads and optically isolated solid-state inputs. DC-13 covers electromagnets such as a solenoid coil. DC-14 covers electromagnetic loads with economy resistors in circuit.</td>
</tr>
<tr><th scope="row">Contactors<br>Part 4-1</th><td>DC-1 covers resistive or slightly inductive loads. DC-3 covers shunt motors and DC-5 series motors, including demanding operations such as inching and plugging. DC-6 covers incandescent lamps.</td>
</tr>
<tr><th scope="row">Switches and disconnectors<br>Part 3</th><td>DC-20 is for off-load connection or disconnection. DC-21 covers resistive loads, DC-22 mixed resistive and inductive loads, and DC-23 highly inductive loads. The A and B suffixes in this family distinguish frequent and infrequent operations respectively.</td>
</tr>
</tbody></table>

*DC switching duties by device family*

A DC-20B marking therefore describes infrequent off-load use. It gives no on-load breaking rating. For a load switch or contactor, follow the manufacturer’s declared pole arrangement, polarity where specified, and DC voltage limit.

### Does a contact meet the required operating life?

For the **LAG8N113 auxiliary contact** switching a 24 V DC-13 coil, Schneider Electric lists **48 W (2 A) at one million cycles** and **24 W (1 A) at two million cycles**. Read the required endurance against that duty and voltage. The block’s 10 A conventional thermal current describes a different characteristic.

Suppose a 24 V valve coil draws 36 W, or 1.5 A, and the project requires two million cycles. The load is within the one-million-cycle entry but exceeds the two-million-cycle entry. Check the actual coil characteristics, suppression and switching frequency with the supplier before accepting the combination. A thermal current marking alone cannot answer the lifetime question. <a href="/ac-utilization-categories/after/">Compare the selection process for AC switching duties</a>.
