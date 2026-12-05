---
figures:
  - src: /figures/generator-fault-current.jpg
    width: 1008
    height: 672
    alt: "Two separate diesel generator sets beside the switchboard that connects them to a common bus"
    caption: "AI illustration. The number of sets connected to the bus affects the initial fault level. The alternator and excitation data for each set determine how its contribution changes with time."
editorialNotes: |-
  [STAMFORD | AvK · Reading a short-circuit decrement curve](https://www.stamford-avk.com/stamford-avk/sites/stamfordavk/files/AGNs/AGN-005_D-Fault-Currents-and-Short-Circuit-Decrement-Curves.pdf) · [STAMFORD | AvK · Alternator reactance and rating bases](https://www.stamford-avk.com/sites/stamfordavk/files/2024-04/AGN034_D.pdf) · [WEG · Short-circuit ratio definition, section 2.2](https://static.weg.net/medias/downloadcenter/h9c/hd4/WEG-design-optimization-of-a-round-rotor-synchronous-generator-for-enhancing-short-circuit-ratio-scr-technical-article-english.pdf) · [IEC 60909-0 · Three-phase AC network calculations](https://webstore.iec.ch/en/publication/68454)
---

Two 1,000 kVA generators can feed the same switchboard. How much current is available with one set running, and will a delayed feeder relay still see it when it needs to trip?

## Start with the generator terminals and the first cycles

For an initial estimate of a balanced three-phase bolted fault at the terminals of a synchronous alternator, use its direct-axis subtransient reactance, X″d. With rated prefault voltage, negligible resistance and no external impedance, the initial symmetrical RMS current is approximately <strong>I″ = I<sub>rated</sub> / X″d</strong>, with X″d in per unit on the same voltage and kVA base. This result describes the AC component. The first instantaneous peak also depends on the DC offset.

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

### Check one row of the archived generator table

Take the archive’s illustrative 1,000 kVA, 415 V set with X″d of 16%. Its rated line current is 1,000,000 ÷ (√3 × 415) ≈ 1,391 A. Dividing by 0.16 gives <strong>8.70 kA</strong> initial symmetrical RMS. A second identical, synchronised set on the same bus would raise that simplified estimate to <strong>17.4 kA</strong> if both incomers are closed and their connecting impedances are negligible.

For a real synchronising board, identify which sources are connected in each operating mode. Refer the impedances to a common base, include cables, transformers and other contributing sources, and calculate at the actual fault location. Equal kVA does not imply equal X″d. The archived table cannot establish a universal generator-to-transformer fault-current ratio.

### Prospective Short Circuit Current of Multiple Generators connected at Synchronising panel is Cumulative Short Circuit KA of all individual Generators.

### Generator Prospective Short Circuit current compared to Similar KVA rating of Transformer, is typically 5 times weaker.

## What is Short Circuit?

Short Circuit is a fault which allows the current to flow through its unintended path with very low impedance, which results into excessive current flow through the path.

## What is Sub Transient Reactance of Generator ?

It is the Reactance of Sub Transient period, which is immediately after short circuit on the generator, this period lasts for typically 10 mSec to 20 mSec. Typical Sub Transient Impedance is 10% to 20%.

## What is Transient Reactance of Generator?

It is the Reactance of Transient period which is immediately after Sub Transient period of the generator, this Reactance period lasts till the short circuit fault settles, this settled value is typically less then rated current of Generator. Normally Transient Impedance is 15% to 25% and it lasts from 100 mSec to 500 mSec.

### Which current belongs in the protection check?

<table>
<thead>
<tr><th scope="col">Question</th><th scope="col">Evidence to use</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">What happens initially?</th><td>Use X″d and the network model for the initial symmetrical current. Check peak making duty separately.</td>
</tr>
<tr><th scope="row">What is available when the breaker operates?</th><td>Read the manufacturer’s fault-current-versus-time curve for the fault type and excitation system. The initial contribution decays as the machine passes through the subtransient and transient periods.</td>
</tr>
<tr><th scope="row">Can delayed protection still pick up?</th><td>Check the curve at the protection operating time for the weakest configuration, including the path to the feeder fault. Excitation support and protection limits determine whether the set sustains fault current.</td>
</tr>
</tbody></table>

*Evidence for initial, delayed and sustained generator fault current*

For the **initial** terminal fault, the illustrative single 1,000 kVA set gives **8.70 kA RMS** at 16% subtransient reactance. For a **delayed protection** check, mark the relay operating time on the decrement curve for the actual alternator and excitation system. Read the available current there. The initial estimate supplies no value for that later instant.

The <strong>short-circuit ratio</strong> on an alternator sheet is a separate quantity. It compares the field current for rated open-circuit voltage with the field current for rated armature current under a steady three-phase terminal short circuit. It cannot replace X″d in the initial-current estimate. Likewise, any stated short-time withstand rating describes a capability with specified conditions. Obtain the actual decrement curve before using a current multiple for a trip check. <a href="/short-circuit-current-factors/after/">Trace the rest of the fault-current path</a>.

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
