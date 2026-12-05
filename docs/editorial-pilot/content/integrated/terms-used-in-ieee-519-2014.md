---
figures:
  - src: /figures/harmonics-analyser.jpg
    width: 1008
    height: 672
    alt: "Portable power quality analyser displaying a bar spectrum beside a current probe around one insulated conductor"
    caption: "A current probe captures the waveform. The analyser separates it into frequency components. This AI-generated bench illustration shows the equipment. The figures below come from a calculated example."
editorialNotes: |-
  This glossary follows the archived article’s 2014 edition. IEEE 519-2022 supersedes it. Confirm the edition specified for the installation. The example uses illustrative RMS currents.

  [IEEE 519-2014](https://standards.ieee.org/ieee/519/3710/) · [IEEE 519-2022](https://standards.ieee.org/ieee/519/10677/) · [Mirus and STULZ · 2014 definitions and formulas, slides 7–8](https://w.mirusinternational.com/downloads/STULZ%20and%20Mirus%20IEEE%20Std%20519-2014%20Harmonic%20Distortion%20in%20Data%20Centers%20Presentation.pdf)
---

A plant analyser shows 20% current THD at light load. The same harmonic currents give 5% TDD at the same connection. The difference is the current used as the reference.

## Start with the measurement point

The <strong>point of common coupling (PCC)</strong> is the nearest point on the public supply, upstream of the installation, where another user is or could be connected. Find it on the supply diagram with the utility. A spectrum measured at a single drive describes that drive. At the PCC, the plant current includes the combined contribution of its loads.

| Terms | Term Description for IEEE 519-2014 |
| :---: | --- |
| THD | Total Harmonic Distortion |
| TDD | Total Demand Distortion |
| PCC | Point of Common Coupling |
| Isc | max short circuit current at PCC |
| IL | max demand load current wtih fundamental frequency at PCC, under normal load operating conditions |
| Isc / IL | Short Circuit Ratio : It is Ratio of available short circuit current to load current |
|  |  |

*Terms used in IEEE-519-2014*

## One spectrum, two denominators

The example spectrum at a 50 Hz plant PCC has two harmonic currents: 8 A RMS at the fifth (250 Hz) and 6 A RMS at the seventh (350 Hz). Their combined RMS current is <strong>√(8² + 6²) = 10 A</strong>. The 2014 definitions normally include orders 2 through 50 and exclude interharmonics, whose frequencies fall between integer multiples of the fundamental. Higher orders may be included when needed.

<ul>
<li><strong>Current total harmonic distortion (THD<sub>I</sub>)</strong> divides that 10 A by the fundamental current in the same measurement window, then multiplies by 100. Voltage THD uses harmonic and fundamental <em>voltages</em> in the corresponding calculation.</li>
<li><strong>Total demand distortion (TDD)</strong> divides the same 10 A by the maximum demand load current, <i>I</i><sub>L</sub>, then multiplies by 100. In the 2014 assessment, establish this fundamental-frequency reference at the PCC from the average of the preceding twelve monthly maximum-demand currents. Here it is 200 A.</li>
</ul>

<table>
<caption>Calculated readings at the same plant connection</caption>
<thead>
<tr><th scope="col">Quantity</th><th scope="col">Production</th><th scope="col">Light load</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Fundamental current</th><td>100 A</td><td>50 A</td>
</tr>
<tr><th scope="row">Combined harmonics</th><td>10 A</td><td>10 A</td>
</tr>
<tr><th scope="row">Current THD</th><td>10%</td><td>20%</td>
</tr>
<tr><th scope="row">TDD</th><td>5%</td><td>5%</td>
</tr>
</tbody></table>

At light load the same 10 A of harmonics has two denominators. **Current THD** uses the fundamental current in that interval (10 ÷ 50 = **20%**). **TDD** uses the maximum demand load current at the connection (10 ÷ 200 = **5%**). Record both reference currents alongside the spectrum.

## What does the short-circuit ratio tell you?

<i>I</i><sub>SC</sub> is the maximum available short-circuit current at the PCC. Obtain it from the utility or the applicable system study. If it is 6,000 A and <i>I</i><sub>L</sub> is 200 A, the short-circuit ratio <i>I</i><sub>SC</sub>/<i>I</i><sub>L</sub> is <strong>30</strong>. This dimensionless ratio helps select a row in the applicable current-limit table. A compliance assessment also needs the PCC voltage, individual orders and the required observation periods.

<a href="/current-distortion/after/">Read the worked example for the IEEE 519-2014 current limits</a>.
