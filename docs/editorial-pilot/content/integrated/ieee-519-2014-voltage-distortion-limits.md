---
figures:
  - src: /figures/voltage-harmonic-spectrum.svg
    width: 500
    height: 334
    alt: "Four voltage harmonics from 3.9% to 4.8% each fall below 5%. Their root-sum-square total of 8.73% exceeds the separate 8% reference."
    caption: "Illustrative spectrum for one phase at a 400 V point of common coupling (PCC). The first four bars show individual voltage components. The last bar combines those same four components."
  - src: /figures/voltage-test-ports.jpg
    width: 1152
    height: 768
    alt: "Panel-mounted power quality recorder with a spectrum display beside covered voltage test points"
    caption: "AI-generated illustration of a voltage monitoring panel. A saved record needs the measurement location, phase, voltage reference and observation period to make its percentages reproducible."
editorialNotes: |-
  The four bands, high-voltage exception and observation periods come from IEEE 519-2014, clause 5.1 and Table 1. The percentages in the spectrum are illustrative. The example considers integer harmonics and excludes interharmonics.

  [IEEE 519-2014 · Historical edition](https://standards.ieee.org/ieee/519/3710/) · [IEEE 519-2022 · Superseding edition](https://standards.ieee.org/ieee/519/10677/)
---

At a 400 V supply, four voltage harmonics are each below the 5% individual reference. Together they produce 8.73% total harmonic distortion, above the 8% reference. Here is how both readings can be right.

## Which row applies at the supply connection?

Identify the PCC with the network operator. On a three-phase system, use the nominal line-to-line bus voltage to select the row. IEEE 519-2014, clause 5.1, expresses the voltage-harmonic limits for line-to-neutral measurements as percentages of the rated power-frequency voltage at the PCC. An internal equipment terminal can have a different spectrum.

<table>
<caption>IEEE 519-2014 Table 1 base values</caption>
<thead>
<tr><th scope="col">PCC bus voltage</th><th scope="col">Each harmonic</th><th scope="col">Total (THD)</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Up to 1 kV</th><td>5.0%</td><td>8.0%</td>
</tr>
<tr><th scope="row">Above 1 to 69 kV</th><td>3.0%</td><td>5.0%</td>
</tr>
<tr><th scope="row">Above 69 to 161 kV</th><td>1.5%</td><td>2.5%</td>
</tr>
<tr><th scope="row">Above 161 kV</th><td>1.0%</td><td>1.5%</td>
</tr>
</tbody></table>

Each upper endpoint belongs to its row. The 2014 table allows up to 2.0% THD in the highest band under a specific condition involving a high-voltage DC terminal and attenuation at potential future user connections. IEEE 519-2022 supersedes this edition. Check which edition the project specifies.

| Bus Voltage <br>V at PCC | Individual <br>Harmonic (%) | Total Harmonic <br>Distortion (% THD) |
| :---: | :---: | :---: |
| V &lt;= 1.0 KV | 5.0 | 8.0 |
| 1KV &lt; V &lt;= 69 KV | 3.0 | 5.0 |
| 69 KV &lt; V &lt;= 161 KV | 1.5 | 2.5 |
| 161 KV &lt; V | 1.0 | 1.5 |
|  |  |  |

*IEEE 519-2014 Voltage distortion limits*

## Why can the total cross its limit first?

In the [voltage spectrum](#article-figure-1), the fifth is the largest individual harmonic at **4.8%**. The combined value is **8.73% THD**. Read these against the individual and total columns respectively. A single spectrum cannot supply the observation period for an IEEE 519-2014 assessment.

At the example PCC, the rated and measured fundamental phase voltages are both about 231 V RMS. On one phase, the only harmonics through the 50th order are the 5th, 7th, 11th and 13th harmonics, at 4.8%, 4.5%, 4.2% and 3.9% of that value. The largest component, the fifth, is about 11.1 V RMS.

<div class="callout"><strong>Voltage THD = √(4.8² + 4.5² + 4.2² + 3.9²) = 8.73%.</strong>
<p>Squaring and summing the components gives their combined RMS contribution. Each order is below the 5% individual reference, yet the combination exceeds the 8% total reference. A meter that reports THD relative to the measured fundamental gives the same percentage here because the measured and rated fundamentals coincide.</p></div>

## What does one reading establish?

One spectrum identifies the orders worth investigating. Under the 2014 voltage procedure, compare the weekly 95th percentile of 10-minute values with the base table. Compare the daily 99th percentile of 3-second values with 1.5 times those values. At 400 V the short-duration references are therefore 7.5% for one harmonic and 12% for the total. One 8.73% sample alone does not establish the weekly result.

If the investigation also covers a plant’s injected current, its limits depend on additional inputs. <a href="/current-distortion/after/">See how the current distortion guide selects a PCC reference</a>.
