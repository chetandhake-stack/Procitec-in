---
figures:
  - src: /figures/insulation-pollution-degree.jpg
    width: 1008
    height: 672
    alt: "Dust and small condensation droplets on the ridged insulating surface between two metal terminals"
    caption: "AI illustration. Record whether deposits reach the actual surface path and whether they become conductive during normal service or shutdown. A photograph alone cannot establish the pollution degree."
editorialNotes: |-
  [IEC 60664-1 · Insulation coordination and pollution degrees](https://webstore.iec.ch/en/publication/107319) · [IEC 61439-1 · Assembly creepage requirements](https://webstore.iec.ch/en/publication/32338) · [ABB · Assembly spacing tables, 250 V row](https://library.e.abb.com/public/32f98df19e5849e1b6b5d6172e00be73/2CPC000313B0201.pdf) · [IET · External exposure, internal pollution and enclosure ratings](https://electrical.theiet.org/wiring-matters/years/2024/102-september-2024/external-consumer-units-for-electric-vehicles-in-a-domestic-environment/)
---

## Pollution factors can be solid, liquid or gaseous foreign matter which may reduce the dielectric strength or the specific surface resistances for the given Creepage distance of the Equipment.

### Pollution is divided into 4 degrees, in accordance with the environmental conditions to be expected in around the Installation of Electrical Assembly/Equipment :

A terminal support has 3.2 mm of surface path between conductors. It clears one set of creepage requirements but falls short under another. The difference is what happens to the dust when the panel cools.

### Classify the environment at the insulating surface

A pump panel stands outdoors, but its terminal supports sit behind a door. A room or site description tells you where to investigate. The pollution degree describes the contamination expected at the insulation itself, including what happens when the equipment cools and moisture condenses. Conductive deposits can reduce the resistance of the surface between live parts.

<table>
<caption>The four pollution degrees used in insulation coordination</caption>
<thead>
<tr><th scope="col">Degree</th><th scope="col">Expected condition at the insulation</th><th scope="col">Question for the site review</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">1</th><td>Clean conditions or dry deposits with no conductive effect.</td><td>What keeps the protected surface in this condition throughout service?</td>
</tr>
<tr><th scope="row">2</th><td>Normally nonconductive contamination. Occasional condensation may make it conductive briefly.</td><td>Are deposits dry in normal service, with only occasional temporary wetting?</td>
</tr>
<tr><th scope="row">3</th><td>Conductive contaminants occur, or normally dry deposits are expected to become conductive when condensation forms.</td><td>Does conductive dust reach the terminal, or does the deposited layer become conductive on cooling?</td>
</tr>
<tr><th scope="row">4</th><td>A persistently conductive condition, for example from conductive dust or continued wetting by rain or snow.</td><td>What prevents a continuously conductive path at the insulation?</td>
</tr>
</tbody></table>

| Terms | Term Description | Application |
| --- | --- | --- |
| Pollution <br>Degree 1 | No pollution or only <br>dry non-conductive pollution.<br>It has no effect. | Electrical Assembly/Equipment in <br>Clean room environments, <br>Inside sealed components. |
| Pollution <br>Degree 2 | Normally only <br>non-conductive pollution. <br>Temporary Condensation possible. | Electrical Assembly/Equipment in <br>Offices, laboratories, <br>test stations. |
| Pollution <br>Degree 3 | Conductive and <br>non-conductive pollution present. <br>Condensation frequent. | Electrical Assembly/Equipment in <br>Industrial and farming areas (under cover), <br>unheated rooms, Boiler rooms. |
| Pollution <br>Degree 4 | Pollution generates <br>persistent conductivity <br>caused by Conductive Dust,<br>wet dust, rain or snow. | Electrical Assembly/Equipment for <br>Outdoor use, remote stations. |

*Pollution Degrees as per IEC 60664*

### How does the choice change the required surface path?

Consider an assembly with rated insulation voltage Ui of 250 V, material group IIIa and a measured creepage path of 3.2 mm. For this example, IEC 61439-1 Table 2 gives <strong>2.5 mm for degree 2</strong> and <strong>4.0 mm for degree 3</strong>. Also check whether the required clearance sets a larger minimum.

<ul>
<li>At degree 2, the surface path exceeds the table value by <strong>0.7 mm</strong>.</li>
<li>At degree 3, the same surface path falls short by <strong>0.8 mm</strong>.</li>
</ul>

The material and the measured path did not change. The expected conductivity of the contamination changed the applicable criterion. Check spacing through air separately, and use the product standard for the item being assessed. <a href="/comparative-tracking-index/after/">Check how the insulation’s material group is determined</a>.

### What evidence justifies a cleaner internal environment?

Record what reaches the **insulating surface**. If dust is present, identify whether it conducts when dry and whether condensation after shutdown can make it conductive. Check the vents, seals, filters and any condensation control that support the claimed internal degree. The enclosure IP marking alone cannot justify using the 2.5 mm degree-2 value for this terminal.
