---
figures:
  - src: /figures/iec-60947-device-standards.jpg
    width: 1008
    height: 672
    alt: "A moulded-case circuit-breaker, a three-pole contactor and a mushroom emergency-stop operator displayed side by side"
    caption: "AI illustration. A single motor feeder may contain all three devices. The breaker, contactor and mechanically latching emergency-stop device each have their own product requirements."
editorialNotes: |-
  [IEC 60947 · Series catalogue and individual parts](https://webstore.iec.ch/en/publication/62425) · [IEC 60947-5-5:2026 · Emergency-stop device scope](https://webstore.iec.ch/en/publication/69111) · [IEC 60947-9-2 · Optical arc detection and mitigation](https://webstore.iec.ch/en/publication/60114) · [IEC 60947-10:2026 · Semiconductor circuit-breakers](https://webstore.iec.ch/en/publication/67514) · [IEC 61439-2 · Power switchgear assemblies](https://webstore.iec.ch/en/publication/30043)
---

A pump panel has a breaker, a contactor and an emergency-stop operator. A supplier lists “IEC 60947” for all three. Each device needs a more specific reference before its ratings can be checked.

## Read the number after 60947

IEC 60947 is a series for low-voltage switchgear and controlgear. Part 1 supplies common rules that the relevant product part calls up. To review a device, match its function to the product part, confirm the edition on the declaration or test evidence, and compare the declared ratings with the circuit duty.

| IEC Standard | Description |
| --- | --- |
| IEC60947-1 | General rules for Low-voltage switchgear and controlgear |
| IEC60947-2 | Circuit Breakers |
| IEC60947-3 | Switches, disconnectors, switch disconnectors and fuse combination units |
| IEC60947-4 | Contactors and motor-starters<br><br>1-Electromechanical contactors and motor-starters<br><br>2-AC semiconductor motor controllers and starters<br><br>3-AC semiconductor controllers and contactors for non-motor loads |
| IEC60947-5 | Control circuit devices and switching elements<br><br>1-Electromechanical control circuit devices<br><br>2-Proximity switches<br><br>3-Requirements for proximity devices with defined behaviour under fault conditions (PDDB)<br><br>4-Method of assessing the performance of low-energy contacts – Special tests<br><br>5-Electrical emergency stop device with mechanical latching function<br><br>6-DC interface for proximity sensors and switching amplifiers (NAMUR)<br><br>7-Requirements for proximity devices with analogue output<br><br>8-Three-position enabling switches<br><br>9-Flow rate switches |
| IEC60947-6 | Multiple functionequipment<br><br>1- Transfer switching equipment<br><br>2-Control and protective switching devices |
| IEC60947-7 | Ancillary equipment:<br><br>1-Terminal blocks for copper conductors<br><br>2-Protective conductor terminal blocks for copper conductors<br><br>3-Safety requirements for fuse terminal blocks<br><br>4-PCB terminal blocks for copper conductors |
| IEC60947-8 | Control units for built-in thermal protection (PTC) for rotating electrical machines |
| IEC60947-9 | Active arc-fault mitigation systems – Arc quenching devices |

*LV Switchgear IEC60947*

## Which part belongs on the equipment schedule?

<table>
<caption>IEC 60947 product families for an industrial switchboard</caption>
<thead>
<tr><th scope="col">Function</th><th scope="col">Where to start</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Circuit interruption and isolation</th><td><strong>Part 2</strong> covers circuit-breakers within its scope, including industrial moulded-case and air circuit-breakers. <strong>Part 3</strong> covers switches, disconnectors, switch-disconnectors and fuse-combination units. Confirm the actual switching and isolation duties.</td>
</tr>
<tr><th scope="row">Power switching and motor starting</th><td><strong>4-1</strong> covers electromechanical contactors and motor-starters. <strong>4-2</strong> covers semiconductor motor controllers, starters and soft-starters. <strong>4-3</strong> addresses semiconductor control and switching of non-motor AC loads.</td>
</tr>
<tr><th scope="row">Control and sensing</th><td><strong>5-1</strong> covers electromechanical control devices. <strong>5-2</strong> addresses proximity switches and <strong>5-5</strong> mechanically latching electrical emergency-stop devices. The remaining 5-series publications address specific sensing, contact and enabling functions.</td>
</tr>
<tr><th scope="row">Transfer and combined protection</th><td><strong>6-1</strong> covers transfer switching equipment and <strong>6-2</strong> control and protective switching devices. A transfer switch for a generator incomer has a different set of duties from a motor starter.</td>
</tr>
<tr><th scope="row">Terminations and motor temperature</th><td>The <strong>7 series</strong> includes terminal blocks for copper conductors, protective conductors, fuses and printed circuit boards. IEC TS <strong>7-5</strong> covers aluminium-conductor terminal blocks. <strong>Part 8</strong> concerns control units for built-in thermal protection of rotating machines.</td>
</tr>
<tr><th scope="row">Internal arc mitigation</th><td><strong>9-1</strong> addresses arc-quenching devices. <strong>9-2</strong> covers optical-based internal arc-detection and mitigation devices. Check evidence for the integrated assembly separately.</td>
</tr>
<tr><th scope="row">Semiconductor circuit-breakers</th><td><strong>Part 10:2026</strong> covers specified semiconductor and hybrid circuit-breakers. This family was published after the archived article.</td>
</tr>
</tbody></table>

## Put the references to work on one feeder

For the pump feeder schedule, enter the **breaker** against IEC 60947-2 with its breaking capacity at service voltage and the site fault study. Enter the **contactor** against IEC 60947-4-1 with its motor duty and current. For an operator or auxiliary contact, enter its applicable IEC 60947-5-1 control duty. Keep each entry with the selected device’s data sheet.

Then check assembly-level evidence under IEC 61439. A declaration for an individual breaker cannot establish the temperature rise or short-circuit withstand of the assembled board. Record the catalogue number, applicable part and edition, rating and supporting evidence for each line item. <a href="/assembly-temperature-rise/after/">Review the complete assembly’s temperature-rise evidence</a>.
