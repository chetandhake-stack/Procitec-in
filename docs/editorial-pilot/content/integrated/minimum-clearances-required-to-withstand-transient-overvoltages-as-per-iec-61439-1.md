---
figures:
  - src: /figures/assembly-air-clearance.jpg
    width: 1008
    height: 672
    alt: "A threaded fastener projects from one copper busbar towards the opposite bar, reducing the air gap"
    caption: "AI illustration. A face-to-face dimension on the drawing can miss the shortest path once the joint hardware is fitted."
editorialNotes: |-
  [IEC 61439-1:2020 · Table 1, clauses 8.3.2, 10.9.3 and 11.3, and Annex F](https://webstore.iec.ch/en/publication/32338) · [ABB · The standard IEC 61439 in practice, minimum clearances table](https://library.e.abb.com/public/32f98df19e5849e1b6b5d6172e00be73/2CPC000313B0201.pdf) · [IEC 60664-1 · Insulation coordination and altitude](https://webstore.iec.ch/en/publication/107319)
---

The drawing shows 9 mm between two busbars. Once a bolt is fitted, only 7 mm separates its tip from the next phase. Can that measurement verify a 6 kV impulse rating?

## Find the shortest path through air

On an assembled switchboard, the closest live metal might be a bolt end, washer or terminal lug. Clearance is the shortest distance through air between conductive parts. Check between phases and to exposed conductive parts at earth potential, using the circuit’s declared rated impulse withstand voltage, Uimp. Creepage follows an insulating surface and requires its own check.

| Impulse withstand <br>voltage<br>Required – KV | Minimum <br>Clearance <br>Required in air – mm |
| :---: | :---: |
| Uimp = 0.33 KV | 0.01 mm |
| Uimp = 0.4 KV | 0.02 mm |
| Uimp = 0.5 KV | 0.04 mm |
| Uimp = 0.6 KV | 0.06 mm |
| Uimp = 0.8 KV | 0.1 mm |
| Uimp = 1.2 KV | 0.25 mm |
| Uimp = 1.5 KV | 0.5 mm |
| Uimp = 2 KV | 1 mm |
| Uimp = 2.5 KV | 1.5 mm |
| Uimp = 3 KV | 2 mm |
| Uimp = 4 KV | 3 mm |
| Uimp = 5 KV | 4 mm |
| Uimp = 6 KV | 5.5 mm |
| Uimp = 8 KV | 8 mm |
| Uimp = 10 KV | 11 mm |
| Uimp = 12 KV | 14 mm |

*Minimum Clearances required to withstand transient overvoltages*

## Use the assembly table for the assembly

IEC 61439-1:2020 Table 1 gives the following reference clearances. The table is based on an inhomogeneous electric field and pollution degree 3. Check the applicable assembly product part and site altitude. Normal service conditions extend to 2,000 m. At higher altitudes, establish the required correction and verification for the installation.

<table>
<caption>Assembly clearance and the threshold for design verification by assessment</caption>
<thead>
<tr><th scope="col">Rated Uimp</th><th scope="col">Table 1 clearance</th><th scope="col">1.5 × Table 1 for assessment</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Up to 2.5 kV</th><td>1.5 mm</td><td>2.25 mm</td>
</tr>
<tr><th scope="row">4 kV</th><td>3.0 mm</td><td>4.5 mm</td>
</tr>
<tr><th scope="row">6 kV</th><td>5.5 mm</td><td>8.25 mm</td>
</tr>
<tr><th scope="row">8 kV</th><td>8.0 mm</td><td>12.0 mm</td>
</tr>
<tr><th scope="row">12 kV</th><td>14.0 mm</td><td>21.0 mm</td>
</tr>
</tbody></table>

The archive lists finer steps below 2.5 kV. IEC 61439-1 Table 1 groups that range into one row. Keep the source of a spacing value and the intended verification method together. IEC 60664-1 provides insulation-coordination principles, while the assembly standard governs this review.

## Would a measured 7 mm gap pass at 6 kV?

For the **6 kV impulse rating**, the nearest points are the projecting bolt and the opposite bar. The 9 mm bar spacing minus the 2 mm projection leaves **7 mm**. This clears the 5.5 mm table value but is **1.25 mm below** the 8.25 mm threshold for the assessment route in IEC 61439-1:2020, clause 10.9.3.5. Record the route with the measured gap.

Record the actual hardware and tolerances. To close the design review, increase the verified minimum gap for the assessment route or obtain applicable design-test evidence for that arrangement. If a clearance is below Table 1, clause 8.3.2 calls for design verification by test and routine impulse withstand testing under the applicable clauses. A ruler reading or a component voltage label cannot supply that evidence. <a href="/insulation-coordination/after/">Review how to establish the required impulse withstand voltage</a>.
