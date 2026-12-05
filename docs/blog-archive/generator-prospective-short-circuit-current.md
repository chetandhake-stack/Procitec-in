---
title: "Generator Prospective Short Circuit Current"
description: "Highest Prospective Short Circuit Current which a typical Generator can feed in case of of Short Circuit fault for Individual and Multiple Generators."
category: "Switchgear"
tags: [asset-records]
related:
  label: "Generator"
  href: /enghub/guides/tags/original/generator/
source:
  post_id: 1258
  published_at: "2020-05-31T18:08:14Z"
  author: "EnergyNetwork"
  tags: ["Generator", "Short Circuit"]
---

## Highest Prospective Short Circuit Current Isc which a Generator can feed in case of Short Circuit fault is as given Bellow:

| Generator<br><strong>Parameters</strong> | 2500<br>KVA | 2000<br>KVA | 1500<br>KVA | 1000<br>KVA | 900<br>KVA | 750<br>KVA | 625<br>KVA | 600<br>KVA | 500<br>KVA | 400<br>KVA | 380<br>KVA | 320<br>KVA | 250<br>KVA |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Line Voltage<br>Volts | 415 | 415 | 415 | 415 | 415 | 415 | 415 | 415 | 415 | 415 | 415 | 415 | 415 |
| Sub Transient X”d | 18 | 17 | 17 | 16 | 16 | 15 | 14 | 12 | 11 | 10 | 10 | 10 | 10 |
| Genset Full Load<br>Current FLA Amps | 3478 | 2782 | 2087 | 1391 | 1252 | 1043 | 870 | 835 | 696 | 556 | 529 | 445 | 348 |
| <strong>Genset <br>Isc KA</strong> | **19.3** | **16.4** | **12.3** | **8.7** | **7.8** | **7.0** | **6.2** | **7.0** | **6.3** | **5.6** | **5.3** | **4.5** | **3.5** |
| Short Circuit Ratio | 0.43 | 0.43 | 0.43 | 0.43 | 0.42 | 0.49 | 0.42 | 0.43 | 0.48 | 0.43 | 0.42 | 0.55 | 0.55 |
| Short Circuit <br>withstand current<br>for 5 to 10 Sec | 10434 | 8347 | 6261 | 4174 | 3756 | 3130 | 2609 | 2504 | 2087 | 1669 | 1586 | 1336 | 1043 |
|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Genset Main<br>Circuit Breaker<br>In Amps | 4000 | 3200 | 2500 | 2000 | 1600 | 1250 | 1000 | 1000 | 800 | 630 | 630 | 630 | 400 |
| CB In Panel Rating<br>At 45\*C Ambient<br>Room Temperate | 3500 | 2900 | 2300 | 1800 | 1500 | 1100 | 900 | 900 | 700 | 550 | 550 | 550 | 365 |
|  |  |  |  |  |  |  |  |  |  |  |  |  |  |

*Generator Prospective Short Circuit Current Isc*

### Prospective Short Circuit Current of Multiple Generators connected at Synchronising panel is Cumulative Short Circuit KA of all individual Generators.

### Generator Prospective Short Circuit current compared to Similar KVA rating of Transformer, is typically 5 times weaker.

## What is Short Circuit?

Short Circuit is a fault which allows the current to flow through its unintended path with very low impedance, which results into excessive current flow through the path.

## What is Sub Transient Reactance of Generator ?

It is the Reactance of Sub Transient period, which is immediately after short circuit on the generator, this period lasts for typically 10 mSec to 20 mSec. Typical Sub Transient Impedance is 10% to 20%.

## What is Transient Reactance of Generator?

It is the Reactance of Transient period which is immediately after Sub Transient period of the generator, this Reactance period lasts till the short circuit fault settles, this settled value is typically less then rated current of Generator. Normally Transient Impedance is 15% to 25% and it lasts from 100 mSec to 500 mSec.

## What is Short Circuit ratio of Generator ?

Short Circuit ratio of Generator is the ratio of field current required to produce rated voltage on No Load to field current required to produce rated voltage on Short Circuit condition.

## What is the Relation of Short Circuit Ratio – SCR with Reactance – Xd of Generator ?

With Higher SCR, Xd will be low, Result will be Good Voltage Regulation and Increase in Alternator stablity.\
With Lower SCR, Xd will be High, Result will be low value of Short Circuit Current.

## What is Generator Stablity ?

It is the ability or Resilience of Generator to return to Steady State condition after observing disturbance.

## How to calculate Synchronizing Panel Total Short Circuit ?

Total Short Circuit current on the HBB of Synchronizing Panel is Cumulative sum of all individual Generator Short Circuit Currents.

| Short Circuit <br>Impedance | <br>Typical <br>reactance (%) | Short Circuit Current <br>Isc multiple of In | <br>Typical <br>time |
| --- | --- | --- | --- |
| Subtransient<br>Phase X”d | 10% to 20% | Isc = 6xIn to 12xIn | 10 mSec to 20 mSec |
| Transient Phase<br>X’d | 15% to 25% | Isc = 1.5xIn to 2xIn | 100 mSec to 500 mSec |
| Steady state<br>Phase Xd | 200% to 300% | Isc = 0.5xIn | &gt; 500 mil Sec |

*Generator short circuit impedance for various phase*

## Related Posts

- [What is MicroGrid ?](https://procitec.in/enghub/guides/microgrid-basics/)
- [How MicroGrid Work ?](https://procitec.in/enghub/guides/microgrid-operation/)
- [Transformer Prospective Short Circuit Current](https://procitec.in/enghub/guides/transformer-fault-current/)
- [Generator Prospective Short Circuit Current](https://procitec.in/enghub/guides/generator-fault-current/)
- [Important Technical Standards for Power Quality](https://procitec.in/enghub/guides/power-quality-standards/)

## Post Tags

[Generator](https://procitec.in/enghub/guides/tags/original/generator/), [Short Circuit](https://procitec.in/enghub/guides/tags/original/short-circuit/)
