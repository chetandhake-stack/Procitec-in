---
figures:
  - src: /figures/busbar-materials.jpg
    width: 1152
    height: 648
    alt: "Cut ends of flat copper and aluminium bars with rectangular sections"
    caption: "Copper and aluminium flat stock. AI-generated material illustration."
  - src: /figures/busbar-dimensions.svg
    width: 640
    height: 208
    alt: "Plan and end views of one straight bar. Length is 1,000 mm, width is 50 mm and thickness is 10 mm."
    caption: "Dimensions for the worked example. Sketch is schematic."
editorialNotes: |-
  The Royal Society of Chemistry lists elemental densities in g/cm³, numerically equal to kg/dm³. The chart uses these nominal values and rounds the result to two decimal places.

  [Copper density](https://periodic-table.rsc.org/element/29/copper) · [Aluminium density](https://periodic-table.rsc.org/element/13/aluminium)
---

## Before you start

To calculate Busbar Weight, First we need to define to Busbar Size.

Busbar Size depends on various factor namely, Current Rating, Fault Current, Voltage, Opeating Temperature, Assembly Size-Volume, Assembly type Indoor/Outdoor, IP, etc.

Basis all these Factors, once we define to size of the Busbar, following can be used to arrive to Weight of the Busbars :

## The formula for weight calculation is:

## Weight = (L / 1000) x (W / 1000) x ( t ) x ( ρ )

- Weight in Kg
- L = length in mm
- W = width in mm
- t = thickness in mm
- ρ = Specific material density in kg / dm<strong><sup>3</sup></strong>

A one-metre bar, 50 mm wide and 10 mm thick, weighs about 4.48 kg in copper or 1.35 kg in aluminium. Use the [dimensions in the drawing](#article-figure-2) to check your own cut list.

### Start with the finished dimensions

For a panel material estimate, take the length, width and thickness of one solid rectangular bar from the fabrication drawing. Use the same unit for all three, then apply the density for the specified material.

<div class="callout"><strong>Mass (kg) = L × W × t × ρ ÷ 1,000,000</strong>
<p>L, W and t are in millimetres. Density ρ is in kg/dm³. Dividing by one million converts mm³ to dm³.</p></div>

## Steps

1. **Define Lenth in mm**

   Busbar Straight Lengh in mm. Basis 3-Phase 3-Wire OR 3-Phase 4-wire system with Neutral 100% or 50%.

2. **Define width in mm**

   Basis Standard Available sizes, Width to be arrived.

3. **Define thickness in mm**

   Basis Standard Available sizes, thickness to be arrived.

4. **Define Specific material density**

   Basis busbar Material type, Aluminium OR Copper, Specific Material density to be defined.\
   For Copper – ρ Specific material density = <strong>8.96</strong> kg / dm<sup>3</sup>\
   For Aluminium – ρ Specific material density = <strong>2.7</strong> kg / dm<sup>3</sup>

5. **Now, basis above 2 details, use apply formula.**

   Weight = (L / 1000) x (W / 1000) x ( t ) x ( ρ )

### Work through one cut length

**One straight bar** occupies 1,000 × 50 × 10 = 500,000 mm³. Divide by 1,000,000 to get **0.500 dm³**.

**Copper mass per bar** is 0.500 dm³ × 8.96 kg/dm³ = **4.48 kg**. For aluminium at 2.70 kg/dm³ the same cut weighs **1.35 kg**.

For the **bill of materials**, three identical copper bars total **13.44 kg** before fabrication allowances.

## Aluminium &amp; Copper Busbar Weight Chart :

| Length (mm) | Width (mm) | Thickness (mm) | Weight (Kg) Al | Weight (Kg) Cu |
| :---: | :---: | :---: | :---: | :---: |
| 1000 | 50 | 10 | 1.35 | 4.48 |
| 1000 | 60 | 10 | 1.62 | 5.38 |
| 1000 | 75 | 10 | 2.03 | 6.72 |
| 1000 | 80 | 10 | 2.16 | 7.17 |
| **1000** | **100** | **10** | **2.7** | **8.96** |
| 1000 | 120 | 10 | 3.24 | 10.75 |
| 1000 | 125 | 10 | 3.38 | 11.20 |
| 1000 | 150 | 10 | 4.05 | 13.44 |
| 1000 | 160 | 10 | 4.32 | 14.34 |
| 1000 | 200 | 10 | 5.4 | 17.92 |

*Aluminium &amp; Copper Busbar Weight Chart*

### Look up other widths

Each row is for one straight, solid bar, 1,000 mm long and 10 mm thick. For the same section and material, doubling the cut length doubles the mass.

<table>
<caption>Estimated mass per one-metre bar</caption>
<thead>
<tr><th scope="col">Width (mm)</th><th scope="col">Copper (kg)</th><th scope="col">Aluminium (kg)</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">50</th><td>4.48</td><td>1.35</td>
</tr>
<tr><th scope="row">60</th><td>5.38</td><td>1.62</td>
</tr>
<tr><th scope="row">75</th><td>6.72</td><td>2.03</td>
</tr>
<tr><th scope="row">80</th><td>7.17</td><td>2.16</td>
</tr>
<tr><th scope="row">100</th><td>8.96</td><td>2.70</td>
</tr>
<tr><th scope="row">120</th><td>10.75</td><td>3.24</td>
</tr>
<tr><th scope="row">125</th><td>11.20</td><td>3.38</td>
</tr>
<tr><th scope="row">150</th><td>13.44</td><td>4.05</td>
</tr>
<tr><th scope="row">160</th><td>14.34</td><td>4.32</td>
</tr>
<tr><th scope="row">200</th><td>17.92</td><td>5.40</td>
</tr>
</tbody></table>

### Check the estimate against the drawing

For a bent bar, use the developed blank length. For a finished part, deduct removed material and account for any hardware separately. Use the supplier’s density for a specified alloy. Electrical sizing and temperature rise require a separate design check.
