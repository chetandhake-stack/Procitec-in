---
figures:
  - src: /figures/transformer-fault-current.jpg
    width: 1008
    height: 672
    alt: "Oil-filled distribution transformer with cooling fins and a metal rating plate on its tank"
    caption: "AI illustration. Read the rated kVA, voltage and percentage impedance from the transformer record. The photograph illustrates where the plate is fitted."
editorialNotes: |-
  - [Schneider Electric · Fault current at transformer secondary terminals](https://www.electrical-installation.org/?title=Short-circuit_current_at_the_secondary_terminals_of_a_MV%2FLV_distribution_transformer)
  - [Schneider Electric · Referring upstream network impedance to the LV side](https://www.electrical-installation.org/enwiki/3-phase_short-circuit_current_%28Isc%29_at_any_point_within_a_LV_installation)
  - [IEC 60909-0 · Short-circuit current calculations](https://webstore.iec.ch/en/publication/68454)
---

## Highest Prospective Short Circuit Current Isc which a typical oil immersed Transformer can feed in case of Short Circuit fault is as given bellow:

### Considering, Infinite Utility Source at Transformer primary :

Start with a balanced three-phase fault at the low-voltage terminals of one transformer. In this first estimate the upstream supply has negligible impedance. The required nameplate inputs are rated apparent power, secondary line-to-line voltage and short-circuit impedance on the same rating and tap.

| Transformer<br>Parameters | 2500<br>KVA | 2000<br>KVA | 1600<br>KVA | 1250 <br>KVA | 1000<br>KVA | 630 <br>KVA | 500<br>KVA | 400<br>KVA | 315<br>KVA | 250<br>KVA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Line Voltage<br>Volts | 433 | 433 | 433 | 433 | 433 | 433 | 433 | 433 | 433 | 433 |
| Impedance <br>% z | 6.25 | 6.25 | 6.25 | 5 | 5 | 4.5 | 4.5 | 4.5 | 4.5 | 4.5 |
| Trafo Full Load<br>Current FLA Amps | 3334 | 2667 | 2133 | 1667 | 1333 | 840 | 667 | 533 | 420 | 333 |
| <strong>Trafo <br>Isc KA</strong> | **53 KA** | **43 KA** | **34 KA** | **33 KA** | **27 KA** | **19 KA** | **15 KA** | **12 KA** | **9 KA** | **7 KA** |
|  |  |  |  |  |  |  |  |  |  |  |
| Trafo LV side Main <br>Circuit Breaker <br>In Amps | 4000 A | 3200 A | 2500 A | 2000 A | 1600 A | 1000 A | 800 A | 630 A | 630 A | 400 A |
| CB In Panel Rating<br>At 45\*C Ambient<br>Room Temperate | 3500 A | 2900 A | 2300 A | 1800 A | 1500 A | 900 A | 700 A | 550 A | 550 A | 350 A |

*Transformer Prospective Short Circuit Current Isc, Considering Infinite Utility Source*

**Check the 1,000 kVA column.** At 433 V, rated line current is 1,000,000 ÷ (√3 × 433) = **1,333 A**. Dividing by the transformer impedance in per unit gives 1,333 ÷ 0.05 = **26.7 kA RMS**, which rounds to the 27 kA in the table. The listed breaker currents are examples. Check continuous loading and the manufacturer's derating data for the selected breaker inside its enclosure at 45 °C. Check fault breaking capacity separately at the actual system voltage.

### Considering, 500 MVA Utility Source at Transformer Primary :

| <strong>Transformer</strong><br><strong>Parameters</strong> | 2500<br>KVA | 2000<br>KVA | 1600<br>KVA | 1250<br>KVA | 1000<br>KVA |
| --- | :---: | :---: | :---: | :---: | :---: |
| Utility MVA | 500 | 500 | 500 | 500 | 500 |
| Line Voltage<br>Volts | 433 | 433 | 433 | 433 | 433 |
| Impedance<br>% z | 6.25 | 6.25 | 6.25 | 6.25 | 6.25 |
| Trafo Full Load<br>Current FLA Amps | 3334 | 2667 | 2133 | 1667 | 1333 |
| Trafo MVA | 40 | 32 | 25.6 | 20 | 16 |
| Short Circuit MVA | 37 | 30.1 | 24.4 | 19.2 | 15.5 |
| <strong>Fault Short Circuit<br>KA</strong> | <strong>49.4</strong><br><strong>KA</strong> | <strong>40.1</strong><br><strong>KA</strong> | <strong>32.5</strong><br><strong>KA</strong> | <strong>25.6</strong><br><strong>KA</strong> | <strong>20.7</strong><br><strong>KA</strong> |
|  |  |  |  |  |  |

*Transformer Prospective Short Circuit Current Isc, Considering 500 MVA Utility Source*

**What accounts for the change from 27 kA to 20.7 kA?** The 1,000 kVA column changes two inputs. The second table uses 6.25% transformer impedance as well as a finite source. Its “Trafo MVA” entry of 16 is the transformer-limited **fault level** (1 MVA ÷ 0.0625). The transformer itself is still rated 1 MVA.

Hold the 1,000 kVA transformer at **6.25%** impedance. Its 433 V terminal fault estimate falls from **21.3 kA** on a stiff source to **20.7 kA** on a 500 MVA source. The latter estimate uses 1,333 ÷ (0.0625 + 0.002). At **5%** on that same finite source it would be **25.6 kA**. The archived 27 and 20.7 kA entries change both the source and the transformer impedance.

## What is Short Circuit?

Short Circuit is a fault which allows the current to flow through its unintended path with very low impedance, which results into excessive current flow through the path.

## What is Transformer Impedance?

Transformer Impedance is the % of voltage drop required on primary side to feed full load current on secondary side, this drop is due to winding resistance and leakage reactance of the Transformer.

Percentage impedance comes from the short-circuit test: with one winding shorted, the applied voltage needed to circulate rated current is expressed as a percentage of rated voltage. For a fault at a remote switchboard, include the intervening cable or busduct. A protection study also accounts for source configurations, motor contributions, resistance and reactance, voltage factors and impedance tolerances when establishing maximum and minimum currents.
