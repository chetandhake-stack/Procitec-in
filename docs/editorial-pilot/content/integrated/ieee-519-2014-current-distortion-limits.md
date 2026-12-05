---
figures:
  - src: /figures/ieee519-current-comparison.svg
    width: 520
    height: 322
    alt: "Fifth harmonic 7.50% against a 7% limit, seventh harmonic 2.50% against 7%, and total demand distortion 7.91% against 8%. Only the fifth harmonic crosses its marker."
    caption: "Illustrative 415 V load at the point of common coupling. Each bar and its limit marker use the same denominator, a maximum demand load current of 200 A. The total can sit below its marker while an individual harmonic crosses its own."
  - src: /figures/harmonic-pcc.jpg
    width: 900
    height: 600
    alt: "Utility supply branching at the point of common coupling to the plant and another user"
    caption: "AI-generated conceptual diagram. For the plant’s current assessment, the relevant current is the plant branch current at the PCC. Measuring the upstream feeder would also include the other user."
editorialNotes: |-
  IEEE 519-2014, clauses 3 and 5.2 and Table 2, supply the definitions, limits and observation periods used here. The 415 V installation and its current spectrum are illustrative. The later edition has its own requirements, including changes to the treatment of even harmonics.

  [IEEE 519-2014 · Historical edition](https://standards.ieee.org/ieee/519/3710/) · [IEEE 519-2022 · Superseding edition](https://standards.ieee.org/ieee/519/10677/)
---

A plant records 7.91% total demand distortion against an 8% reference. Its fifth harmonic still exceeds its own 7% reference. Both results come from the same measurement.

## Choose the point, the edition and the row

For a plant with nonlinear loads such as variable-speed drives, identify the <strong>point of common coupling (PCC)</strong> with the utility. It is the point on the supply system electrically nearest the plant where another user is or could be connected. A reading at a drive input can help find the source of harmonics, but it covers a different electrical boundary.

This article explains the 2014 edition cited in the archived post. IEEE 519-2022 superseded it. For a new assessment, confirm the edition called up by the connection agreement or specification. The 2014 Table 2 values below apply to a PCC rated from 120 V through 69 kV.

At the example PCC, the maximum available short-circuit current (<i>I</i><sub>SC</sub>) is 6,000 A. The maximum demand load current at fundamental frequency (<i>I</i><sub>L</sub>) is 200 A, established from the average of the preceding twelve monthly maximum-demand currents. The ratio 6,000 ÷ 200 = <strong>30</strong> selects the 20–50 row.

| Isc / IL | 3 &lt;= h &lt; 11 | 11 &lt;= h 17 | 17 &lt;= h &lt; 23 | 23 &lt;= h &lt; 35 | 35&lt;= h &lt; 50 | TDD |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| &lt; 20 | 4.0 | 2.0 | 1.5 | 0.6 | 0.3 | 5.0 |
| 20 &lt; 50 | 7.0 | 3.5 | 2.5 | 1.0 | 0.5 | 8.0 |
| 50 &lt; 100 | 10.0 | 4.5 | 4.0 | 1.5 | 0.7 | 12.0 |
| 100 &lt; 1000 | 12.0 | 5.5 | 5.0 | 2.0 | 1.0 | 15.0 |
| &gt; 1000 | 15.0 | 7.0 | 6.0 | 2.5 | 1.4 | 20.0 |
|  |  |  |  |  |  |  |

*IEEE 519-2014 Current distortion limits*

## Check the fifth harmonic and the total separately

On a 50 Hz system the fifth harmonic is 250 Hz and the seventh is 350 Hz. The example spectrum has two harmonic currents through the 50th order: 15 A RMS at the fifth and 5 A RMS at the seventh.

Using the **200 A demand-current reference** and the selected IEEE 519-2014 row, compare the fifth harmonic and total separately.

- The **fifth harmonic** contributes 15 ÷ 200 = **7.50%**, against **7%** for this order. The seventh contributes 5 ÷ 200 = **2.50%**.

- **Total demand distortion** is √(15² + 5²) ÷ 200 = **7.91%**, against **8%**. A total below its reference can coexist with an individual order above its reference.

A meter can display a different percentage for current total harmonic distortion (THDi). It divides the harmonic RMS current by the fundamental current at the time of measurement. If the fundamental is 125 A, this spectrum gives <strong>12.65% THDi</strong>. The TDD calculation still uses 200 A.

## What would establish compliance?

The [current spectrum](#article-figure-1) compares one illustrative spectrum with the base table values. Formal assessment needs the prescribed measurement record at the PCC. For 2014 Table 2, the weekly 95th percentile of 10-minute values is compared with the base values. The weekly 99th percentile of 10-minute values and the daily 99th percentile of 3-second values have separate comparisons at 1.5 and 2 times the base values, respectively. Record the edition, measurement point, voltage, current basis and observation period with the results.

<details>
<summary>2014 lookup by system strength and harmonic order</summary><table>
<caption>Odd harmonic and TDD reference values, each as a percentage of maximum demand current</caption>
<thead>
<tr><th scope="col">I<sub>SC</sub>/I<sub>L</sub> band</th><th scope="col">3rd–9th</th><th scope="col">11th–15th</th><th scope="col">17th–21st</th><th scope="col">23rd–33rd</th><th scope="col">35th–49th</th><th scope="col">TDD</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Below 20</th><td>4</td><td>2</td><td>1.5</td><td>0.6</td><td>0.3</td><td>5</td>
</tr>
<tr><th scope="row">20–50</th><td>7</td><td>3.5</td><td>2.5</td><td>1</td><td>0.5</td><td>8</td>
</tr>
<tr><th scope="row">50–100</th><td>10</td><td>4.5</td><td>4</td><td>1.5</td><td>0.7</td><td>12</td>
</tr>
<tr><th scope="row">100–1,000</th><td>12</td><td>5.5</td><td>5</td><td>2</td><td>1</td><td>15</td>
</tr>
<tr><th scope="row">Above 1,000</th><td>15</td><td>7</td><td>6</td><td>2.5</td><td>1.4</td><td>20</td>
</tr>
</tbody></table>
<p>The headings list odd orders only. The 2014 edition applies a separate even-harmonic rule of 25% of the corresponding odd-harmonic limits. Its generation-equipment footnote uses the first row regardless of the ratio. For a strength ratio exactly at a printed band boundary, confirm the interpretation for the assessment.</p></details>
