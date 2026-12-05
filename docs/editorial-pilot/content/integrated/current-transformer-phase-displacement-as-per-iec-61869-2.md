---
figures:
  - src: /figures/ct-phase-displacement.jpg
    width: 1008
    height: 672
    alt: "Two ring current transformers share one primary conductor beside a laboratory comparator"
    caption: "AI illustration of a comparison bench. With the same primary current passing through a reference CT and the unit under test, a comparator can measure their relative phase."
editorialNotes: |-
  [IEC 61869-2:2012 · Inductive current transformers](https://webstore.iec.ch/en/publication/6050) · [HQ Sensing · Phase limits from tables 201 and 202](https://hqsensing.com/pages/accuracy-standards) · [ALCE · Measuring CT accuracy data](https://www.alce-elektrik.com/wp-content/uploads/2024/07/132_ALCE_Cable_Type_Current_Transformers_12R03.pdf)
---

## For a Perfect CT, difference in phase between the primary and secondary currents, the positive direction of the primary and secondary currents, will be zero. However, in Practice its not possible, hence, Allowed phase displacement at various % of rated currents are defined in IEC 61869-2.

A meter shows 10 A on a pump feeder. Could its watts still be wrong? Even with the current magnitude correct, a small angle error in the measuring CT can change the active power reading.

### What angle does the CT certificate report?

A measuring current transformer (CT) can reproduce the correct RMS current magnitude while shifting its phase. Compare the primary current with the secondary current referred to the primary, choosing their reference directions so an ideal CT gives zero angle. A positive displacement means the secondary leads the primary. One degree equals 60 arcminutes.

Phase displacement or Phase sift is immaterial for Current measurement, however its very important factor for Power, Energy, Power Factor and Power Quality Measurements.

### Find the class and primary current on the same row

<table>
<caption>Maximum phase displacement in either direction, in arcminutes. Columns give the percentage of rated primary current.</caption>
<thead>
<tr><th scope="col">Class</th><th scope="col">1%</th><th scope="col">5%</th><th scope="col">20%</th><th scope="col">100%</th><th scope="col">120%</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">0.1</th><td>—</td><td>15</td><td>8</td><td>5</td><td>5</td>
</tr>
<tr><th scope="row">0.2</th><td>—</td><td>30</td><td>15</td><td>10</td><td>10</td>
</tr>
<tr><th scope="row">0.2S</th><td>30</td><td>15</td><td>10</td><td>10</td><td>10</td>
</tr>
<tr><th scope="row">0.5</th><td>—</td><td>90</td><td>45</td><td>30</td><td>30</td>
</tr>
<tr><th scope="row">0.5S</th><td>90</td><td>45</td><td>30</td><td>30</td><td>30</td>
</tr>
<tr><th scope="row">1</th><td>—</td><td>180</td><td>90</td><td>60</td><td>60</td>
</tr>
</tbody></table>

These IEC 61869-2 limits apply to inductive measuring CTs at rated frequency and under the specified burden conditions. A dash means the table gives no limit at that point. For a 200/5 A CT carrying 10 A primary, use the 5% column. Class 0.5 allows ±90 minutes there, while 0.5S allows ±45 minutes. Check the meter input and secondary lead burden against the CT’s declared range before applying either figure.

| Accuracy <br>Class | Allowed Phase<br>Displacement<br>at 1 % of<br>Rated Current | Allowed Phase<br>Displacement<br>at 5 % of<br>Rated Current | Allowed Phase<br>Displacement <br>at 20 % of<br>Rated Current | Allowed Phase <br>Displacement <br>at 100 % of <br>Rated Current | Allowed Phase <br>Displacement <br>at 120 % of <br>Rated Current |
| --- | --- | --- | --- | --- | --- |
| Class <br>1 |  | Minutes — 180<br>CentiRadian — 5.4 | Minutes — 90<br>CentiRadian — 2.7 | Minutes — 60<br>CentiRadian — 1.8 | Minutes — 60<br>CentiRadian — 1.8 |
| Class <br>0.5 |  | Minutes — 90<br>CentiRadian — 2.7 | Minutes — 45<br>CentiRadian — 1.35 | Minutes — 30<br>CentiRadian — 0.9 | Minutes — 30<br>CentiRadian — 0.9 |
| Class<br>0.5s | Minutes — 90<br>CentiRadian — 2.7 | Minutes — 45<br>CentiRadian — 1.35 | Minutes — 30<br>CentiRadian — 0.9 | Minutes — 30<br>CentiRadian — 0.9 | Minutes — 30<br>CentiRadian — 0.9 |
| Class<br>0.2 |  | Minutes — 30<br>CentiRadian — 0.9 | Minutes — 15<br>CentiRadian — 0.45 | Minutes — 10<br>CentiRadian — 0.3 | Minutes — 10<br>CentiRadian — 0.3 |
| Class<br>0.2s | Minutes — 30<br>CentiRadian — 0.9 | Minutes — 15<br>CentiRadian — 0.45 | Minutes — 10<br>CentiRadian — 0.3 | Minutes — 10<br>CentiRadian — 0.3 | Minutes — 10<br>CentiRadian — 0.3 |
| Class<br>0.1 |  | Minutes — 15<br>CentiRadian — 0.45 | Minutes — 8<br>CentiRadian — 0.24 | Minutes — 5<br>CentiRadian — 0.15 | Minutes — 5<br>CentiRadian — 0.15 |

*Current Transformer Phase Displacement*

### What does half a degree do to a power reading?

For one sinusoidal phase at 230 V and 10 A, a lag of **60°** gives 230 × 10 × cos 60° = **1,150 W**. Suppose the CT calibration records a positive lead of 30 arcminutes (+0.5°) with no ratio error. The meter sees **59.5°** and about **1,167 W**, roughly 17 W high. Use the signed phase-displacement entry for that current and burden.

The sign and size of the power error depend on load angle and CT displacement. For energy metering, the effect accumulates over the time spent at each operating point. Use the signed calibration result when available and account separately for ratio and meter errors. <a href="/ct-accuracy/after/">Compare the CT’s ratio-error limits at the same current</a>.
