---
figures:
  - src: /figures/enclosure-sheet-metal.jpg
    width: 1008
    height: 672
    alt: "A micrometer on the edge of a folded sheet-metal enclosure door blank"
    caption: "AI illustration. Measure the specified sheet thickness at an accessible flat edge. Use the developed blank, including the material in folded edges, when estimating mass."
editorialNotes: |-
  [Chaplin Wire · British Standard Wire Gauge conversions](https://www.chaplin-wire.co.uk/standard-wire-gauges/) · [İpek Metal · Sheet mass and nominal steel density](https://www.ipekmetal.org/en/steel-sheet-weight-calculator) · [thyssenkrupp · 304 stainless data](https://www.thyssenkrupp-materials.co.uk/stainless-steel-304-14301.html) · [thyssenkrupp · 5754 aluminium data](https://www.thyssenkrupp-materials.co.uk/aluminium-5754.html) · [IEC 62208 · Empty enclosures](https://webstore.iec.ch/en/publication/67906)
---

A door drawing says 16 SWG, the supplier quotes 1.6 mm, and the fabricator wants a hinge load. Start with the developed blank, remove the cutouts and use the density of the grade actually ordered.

## Order the sheet by grade and thickness

A drawing marked “16 SWG” and a quote for 1.6 mm steel describe slightly different nominal thicknesses. British Standard Wire Gauge gives 1.626 mm for 16 SWG. State the required thickness in millimetres, the permitted tolerance, the grade and the finish on the fabrication drawing. Those details determine what the workshop can accept.

<table>
<caption>Legacy SWG sizes and mass for the rounded metric sheet in the archive, for steel at 7,850 kg/m³</caption>
<thead>
<tr><th scope="col">SWG</th><th scope="col">SWG thickness</th><th scope="col">Metric sheet used for estimate</th><th scope="col">Mass per m²</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">11</th><td>2.946 mm</td><td>3.0 mm</td><td>23.55 kg</td>
</tr>
<tr><th scope="row">12</th><td>2.642 mm</td><td>2.5 mm</td><td>19.63 kg</td>
</tr>
<tr><th scope="row">14</th><td>2.032 mm</td><td>2.0 mm</td><td>15.70 kg</td>
</tr>
<tr><th scope="row">16</th><td>1.626 mm</td><td>1.6 mm</td><td>12.56 kg</td>
</tr>
<tr><th scope="row">19</th><td>1.016 mm</td><td>1.0 mm</td><td>7.85 kg</td>
</tr>
</tbody></table>

| SWG | SWG <br>to mm | Practical <br>mm | Weight<br>Kg/m<sup>2</sup> |
| :---: | :---: | :---: | :---: |
| 11 SWG | 2.946 mm | 3.0 mm | 23.6 Kg/m<sup>2</sup> |
| 12 SWG | 2.642 mm | 2.5 mm | 19.7 Kg/m<sup>2</sup> |
| 14 SWG | 2.032 mm | 2.0 mm | 15.7 Kg/m<sup>2</sup> |
| 16 SWG | 1.626 mm | 1.6 mm | 12.6 Kg/m<sup>2</sup> |
| 19 SWG | 1.016 mm | 1 mm | 7.9 Kg/m<sup>2</sup> |
|  |  |  |  |

*Sheet Steel Area to Weight*

Sheet Steel Weight can be calculated by following formula :

- L = Length in mm
- W = Width in mm
- T = Thickness in mm
- S = Specific material density

### Weight = L/1000 \* W/1000 \* T \* S

<strong>SS sheet</strong> : Length (Mtr) X Width (Mtr) X Thick(mm) X 8 = Weight Per Piece

## What does a finished door blank weigh?

Mass in kilograms equals <strong>net developed area in m² × thickness in metres × density in kg/m³</strong>. If all three dimensions are in millimetres, divide their product by 10⁹ before multiplying by density. A density of 7.85 g/cm³ equals 7,850 kg/m³. The number 7.85 can be used directly with area in m² and thickness in mm.

For the 1,200 × 800 mm door blank with a 200 × 150 mm cutout, the net area is **0.93 m²**. At **1.6 mm thickness** and **7,850 kg/m³ carbon-steel density**, the sheet weighs 0.93 × 0.0016 × 7,850 = **11.68 kg**, against 12.06 kg uncut. Use the same net dimensions in the material comparison below. Add hinges, glazing, stiffeners and equipment separately.

| Material<br>Name | Atomic <br>Symbol | Density <br>Kg/m<sup>3</sup> | Melting<br>Temperature °C |
| :---: | :---: | :---: | :---: |
| Aluminium | Al | 2.705 | 660 °C |
| Zinc | Zn | 7.13 | 420 °C |
| Tin | Sn | 7.31 | 232 °C |
| Iron | Fe | 7.87 | 1535 °C |
| SS304 |  | 7.94 | 1450 °C |
| SS316 |  | 7.99 | 1500 °C |
| Copper | Cu | 8.96 | 1083 °C |
| Silver | Ag | 10.5 | 962 °C |
| Lead | Pb | 11.35 | 327 °C |
| Gold | Au | 19.32 | 1064 °C |

*Density, Melting Temperature of various Metals*

Meterial Density is dependent on how material atoms are packed together. Higher the tightness of Atom package in Metals, higher the Weight. Density is calculated simply by dividing the mass (m) of an object by its volume (V).

## <strong>ρ = kg / m<sup>3</sup></strong>

### What changes if the material changes?

At the same dimensions, using a supplier’s density of 8,000 kg/m³ for 304 stainless gives 11.90 kg. Using 2,660 kg/m³ for EN AW-5754 aluminium gives 3.96 kg. Equal dimensions do not establish equal stiffness, dent resistance or latch performance. Check the grade’s strength and stiffness, span between folds, mounting loads and corrosion exposure. The alloy’s melting range is a different property from the permissible service temperature of a finished enclosure.

Record the grade, thickness and finish with any proposed substitution. Confirm that the enclosure design still covers the door, openings and hardware actually supplied. <a href="/ik-enclosure-impact/after/">Check the assembled door’s impact rating</a>.
