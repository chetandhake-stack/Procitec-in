---
figures:
  - src: /figures/motor-fault-contribution.jpg
    width: 1008
    height: 672
    alt: "An industrial induction motor coupled to a centrifugal pump, with the motor-control switchboard behind it"
    caption: "AI illustration. The pump’s running status and the electrical route between motor and bus both matter. Check the one-line diagram and the operating mode before including the motor in the study."
editorialNotes: |-
  IEC 60909-0 covers AC short-circuit calculations. IEC 60900, cited in the archive, covers insulated hand tools. [IEC 60909-0:2026 · AC short-circuit calculation](https://webstore.iec.ch/en/publication/68454) · [IEC 60900 · Insulated tools](https://webstore.iec.ch/en/publication/63389) · [Schneider Electric · LV network and motor estimates](https://www.electrical-installation.org/enwiki/3-phase_short-circuit_current_%28Isc%29_at_any_point_within_a_LV_installation) · [SKM · Upstream, downstream and bypass drive models](https://support.skm.com/KB/View/3933-modeling-a-variable-frequency-drive) · [Rockwell Automation · Regenerative drive operation](https://literature.rockwellautomation.com/idc/groups/literature/documents/wp/pflex-wp001_-en-p.pdf)
---

## Fault Current Contribution of Motor is Signifacant in Short Circuit Calculations, and its calculations are defined in IEC 60900 and ANSI C37.010

During Short Circuit utility stable supply dips and Rotor continues to rotate due to inertia, at this time Rotating magnetic field in the rotor tries to support reduced voltage and there by becomes Power Source. Hence during this time reaction of Motor will be similar to Generator. At this time Motor will have Sub transient of 20 to 25%.

Two pumps are running when a three-phase fault occurs on their supply bus. For the first part of the fault, current can arrive from the motors as well as from the transformer. A drive or bypass changes the path.

### Identify the motors electrically connected to the fault

Immediately after a short circuit on a plant bus, a running, directly connected induction motor still has rotor motion and magnetic flux. It can feed current back through its feeder into the fault. Its contribution decays as the flux collapses. A stopped, isolated motor has no such path. A synchronous motor’s excitation and machine reactances give it a different response. There is no fixed four-cycle or eight-cycle duration for every machine.

### Motor Contribution for Short Circuit Fault :

- Asynchronous Induction Motor : <strong>4 x I</strong><sub><strong>fla-motor</strong></sub>
- Induction Motor with Standard VFD : <strong>0</strong>
- Induction Motor with AFE VFD : <strong>2 x I</strong><sub><strong>fla-motor</strong></sub>

## Prospective Short Circuit Current Trafo + Motor Contribution

| <strong>Transformer</strong><br><strong>Parameters</strong> | 2500<br>KVA | 2000<br>KVA | 1600<br>KVA | 1250<br>KVA | 1000<br>KVA | 630<br>KVA | 500<br>KVA | 400<br>KVA | 315<br>KVA | 250<br>KVA |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Line Voltage<br>Volts | 433 | 433 | 433 | 433 | 433 | 433 | 433 | 433 | 433 | 433 |
| Impedance<br>% z | 6.25 | 6.25 | 6.25 | 5 | 5 | 4.5 | 4.5 | 4.5 | 4.5 | 4.5 |
| Trafo FLA <br>Amps | 3334 | 2667 | 2133 | 1667 | 1333 | 840 | 667 | 533 | 420 | 333 |
| <strong>Trafo<br>Isc KA</strong> | <strong>53.3<br>KA</strong> | <strong>42.7<br>KA</strong> | <strong>34.1<br>KA</strong> | <strong>33.3<br>KA</strong> | <strong>26.7<br>KA</strong> | <strong>18.7<br>KA</strong> | <strong>14.8<br>KA</strong> | <strong>11.9<br>KA</strong> | <strong>9.3<br>KA</strong> | <strong>7.4<br>KA</strong> |
| Motor Contribution KA<br>25% Motor Load <br>without VFD | 3.3<br>KA | 2.7<br>KA | 2.1<br>KA | 1.7<br>KA | 1.3<br>KA | 0.8<br>KA | 0.7<br>KA | 0.5<br>KA | 0.4<br>KA | 0.3<br>KA |
| Motor Contribution KA<br>25% Motor Load <br>with Standard VFD | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Motor Contribution KA<br>10% Motor Load <br>with AFE VFD | 0.7<br>KA | 0.5<br>KA | 0.4<br>KA | 0.3<br>KA | 0.3<br>KA | 0.2<br>KA | 0.1<br>KA | 0.1<br>KA | 0.1<br>KA | 0.1<br>KA |
| <strong>Total <br>Motor Contribution KA</strong> | <strong>4.0<br>KA</strong> | <strong>3.2<br>KA</strong> | <strong>2.6<br>KA</strong> | <strong>2.0<br>KA</strong> | <strong>1.6<br>KA</strong> | <strong>1.0<br>KA</strong> | <strong>0.8<br>KA</strong> | <strong>0.6<br>KA</strong> | <strong>0.5<br>KA</strong> | <strong>0.4<br>KA</strong> |
| <strong>Highest<br>SC Fault<br>KA</strong> | **57 KA** | **46 KA** | **37 KA** | **35 KA** | **28 KA** | **20 KA** | **16 KA** | **12 KA** | **10 KA** | **8 KA** |

*Prospective Short Circuit Current Trafo + Motor Contribution*

### Revisit the archive’s 1,000 kVA transformer row

The first case uses only the impedance of the 433 V, three-phase transformer (5%) at rated voltage. Its rated secondary current is 1,000,000 ÷ (√3 × 433) ≈ 1,333 A. The transformer-only symmetrical fault estimate at the terminals is <strong>26.7 kA</strong>.

For the preliminary bus-fault estimate, motor M1 and motor M2 are both directly connected, running and rated 200 A each. At 3.5 × rated current their contributions are approximately **0.70 kA each**. Adding both to the transformer estimate gives **28.1 kA**. With only M1 running it gives **27.4 kA**. For a drive-fed motor obtain the converter’s fault contribution for the actual configuration before adding it to the study.

Motor Contribution will be upto 4 cycles incase of Induction Asynchronous Motors. Whereas it will be upto 8 cycles for synchronous Motors.

<strong>Now a days it is now Standard Practice to use VFD for Motor, In this case VFD-Motor set will not contribute for Short Circuit Current.</strong>

<mark><strong>However, when the VFD is with AFE – Active Front End, i.e Regenerative, it will contribute for short Circuit Current.</strong></mark>

### What if there is a variable-frequency drive?

<table>
<caption>For a fault on the AC supply bus upstream of the drive</caption>
<thead>
<tr><th scope="col">Motor connection at the time of the fault</th><th scope="col">What to put in the study</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Direct on line or running on a closed line bypass</th><td>Model the machine and feeder path. A drive installed in the same cubicle does not decouple a bypassed motor.</td>
</tr>
<tr><th scope="row">Drive with a diode input, bypass open</th><td>The input rectifier blocks sustained reverse power from the motor to the AC line. Exclude direct machine backfeed through that path. Confirm the actual circuit and any other connected sources.</td>
</tr>
<tr><th scope="row">Regenerative or active front end</th><td>Reverse power is possible. Obtain the manufacturer’s fault response, current limit and blocking time for the installed drive.</td>
</tr>
</tbody></table>

For a fault at the drive output, use the drive’s output protection and fault data. On an alternative generator supply, use that generator’s reactances and decrement curve and identify which motors can actually be running during the transfer. Compare the initial symmetrical, peak and breaking currents with the relevant equipment duties. <a href="/generator-fault-current/after/">Check the generator’s fault-current curve</a>.

## Prospective Short Circuit Current Generator + Motor Contribution

| <strong>Generator</strong><br><strong>Parameters</strong> | 2500<br>KVA | 2000<br>KVA | 1500<br>KVA | 1000<br>KVA | 750<br>KVA | 500<br>KVA | 400<br>KVA | 250<br>KVA |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Line Voltage<br>Volts | 415 | 415 | 415 | 415 | 415 | 415 | 415 | 415 |
| Sub Transient<br>X”d | 18 | 17 | 17 | 16 | 15 | 11 | 10 | 10 |
| Genset FLA <br>Amps | 3478 | 2782 | 2087 | 1391 | 1043 | 696 | 556 | 348 |
| <strong>Genset<br>Isc KA</strong> | <strong>19.3<br>KA</strong> | <strong>16.4<br>KA</strong> | <strong>12.3<br>KA</strong> | <strong>8.7<br>KA</strong> | <strong>7.0<br>KA</strong> | <strong>6.3<br>KA</strong> | <strong>5.6<br>KA</strong> | <strong>3.5<br>KA</strong> |
| Motor Contribution KA<br>25% Motor Load<br>without VFD | 3.5<br>KA | 2.8<br>KA | 2.1<br>KA | 1.4<br>KA | 1.0<br>KA | 0.7<br>KA | 0.6<br>KA | 0.3<br>KA |
| Motor Contribution KA<br>25% Motor Load<br>with Standard VFD | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Motor Contribution KA<br>10% Motor Load<br>with AFE VFD | 0.7<br>KA | 0.6<br>KA | 0.4<br>KA | 0.3<br>KA | 0.2<br>KA | 0.1<br>KA | 0.1<br>KA | 0.1<br>KA |
| <strong>Total<br>Motor Contribution KA</strong> | <strong>4.2<br>KA</strong> | <strong>3.3<br>KA</strong> | <strong>2.5<br>KA</strong> | <strong>1.7<br>KA</strong> | <strong>1.3<br>KA</strong> | <strong>0.8<br>KA</strong> | <strong>0.7<br>KA</strong> | <strong>0.4<br>KA</strong> |
| <strong>Highest<br>SC Fault<br>KA</strong> | **23 KA** | **20 KA** | **15 KA** | **10 KA** | **8 KA** | **7 KA** | **6 KA** | **4 KA** |

*Prospective Short Circuit Current Generator + Motor Contribution*

## What is Motor Contribution in Short Circuit Faul<strong>t?</strong>

Motor contribution is the Current feedback by Motor into System during short Circuit condition. Due to Rotor inertia, it keeps on running for some time, even if there is a deep in supply voltage, and now motor becomes source and feeds back in to network. This Amount of Current is dependent on the Motor Impedance. Duration of this condition is normally up to 4 to 5 Cycles.

## What are very conservative assumption to calculate Short Circuit Fault in System ?

To calculate highest vault of Short Circuit Fault at the main PCC Level, If we consider Infinite utility source to Transformer primary Plus 4 times Full load current of Motor as Motor Contribution to short Circuit fault, this will be highest possible Short Circuit Current that system will be able to feed for a Short Circuit Fault at any point in the electrical network.
