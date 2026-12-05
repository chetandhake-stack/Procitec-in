---
title: "Motor Contribution in Short Circuit Fault"
description: "Motor contribution is the Current feed back by Motor, due to rotating magnetic fied in rotor, into System during short circuit condition."
category: "Switchgear"
tags: [asset-records]
related:
  label: "Motor"
  href: /enghub/guides/tags/original/motor/
source:
  post_id: 1437
  published_at: "2020-09-05T10:11:08Z"
  author: "EnergyNetwork"
  tags: ["Motor", "Short Circuit"]
---

## Fault Current Contribution of Motor is Signifacant in Short Circuit Calculations, and its calculations are defined in IEC 60900 and ANSI C37.010

During Short Circuit utility stable supply dips and Rotor continues to rotate due to inertia, at this time Rotating magnetic field in the rotor tries to support reduced voltage and there by becomes Power Source. Hence during this time reaction of Motor will be similar to Generator. At this time Motor will have Sub transient of 20 to 25%.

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

Motor Contribution will be upto 4 cycles incase of Induction Asynchronous Motors. Whereas it will be upto 8 cycles for synchronous Motors.

<strong>Now a days it is now Standard Practice to use VFD for Motor, In this case VFD-Motor set will not contribute for Short Circuit Current.</strong>

<mark><strong>However, when the VFD is with AFE – Active Front End, i.e Regenerative, it will contribute for short Circuit Current.</strong></mark>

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

## Related Posts

- [What is MicroGrid ?](https://procitec.in/enghub/guides/microgrid-basics/)
- [How MicroGrid Work ?](https://procitec.in/enghub/guides/microgrid-operation/)
- [Transformer Prospective Short Circuit Current](https://procitec.in/enghub/guides/transformer-fault-current/)
- [Generator Prospective Short Circuit Current](https://procitec.in/enghub/guides/generator-fault-current/)
- [Important Technical Standards for Power Quality](https://procitec.in/enghub/guides/power-quality-standards/)

## Post Tags

[Motor](https://procitec.in/enghub/guides/tags/original/motor/), [Short Circuit](https://procitec.in/enghub/guides/tags/original/short-circuit/)
