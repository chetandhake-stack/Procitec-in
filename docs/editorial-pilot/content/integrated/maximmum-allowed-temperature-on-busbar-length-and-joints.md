---
figures:
  - src: /figures/busbar-joint-temperature.jpg
    width: 1008
    height: 672
    alt: "Bolted copper busbar overlap beside an insulating sleeve with surface temperature sensors attached"
    caption: "AI illustration. Identify the bar and the sleeved section separately in the test record. A reading on exposed copper cannot establish the temperature at every nearby interface."
editorialNotes: |-
  The support’s 100 °C limit and both test readings are illustrative. Select limits for the installed parts and service conditions. Sources include [IEC 61439-1:2020 · Table 6 and note g](https://webstore.iec.ch/en/publication/32338), [ABB · Assembly temperature-rise criteria](https://library.e.abb.com/public/851c5f31e1c142e89adc271788b45bbb/1SDC007110G0203.pdf), [TE Connectivity · BPTM tubing 920423-000](https://www.te.com/en/product-920423-000.html) and [FLIR · Emissivity and reflected temperatures](https://www.flir.com/en-in/discover/professional-tools/top-5-mistakes-that-new-thermographers-make/).
---

The copper bar, its insulating sleeve and its adjacent support all warm under load. One temperature reading cannot answer whether every part of the joint is within its limit.

## Identify the point whose temperature you are judging

A bare bar, a plated overlap, a sleeved section and an apparatus terminal can have different limiting temperatures on the same phase. Mark each point on the assembly drawing. Record its measured temperature in °C and its rise above the reference ambient in K. At an ambient of 35 °C, a point at 90 °C has risen <strong>55 K</strong>.

## Maximum allowed temperature on Busbar length and Joints-connection for Aluminium or Copper Busbar material

### Where do the familiar 140 °C and 90 °C figures come from?

<table>
<thead>
<tr><th scope="col">Location</th><th scope="col">What sets the limit</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Bare copper bar or conductor</th><td>IEC 61439-1:2020, Table 6, note g gives a maximum rise of 105 K when all other criteria are satisfied. At a 35 °C reference ambient, 35 + 105 = 140 °C. Adjacent insulation, supports or apparatus can impose a lower limit.</td>
</tr>
<tr><th scope="row">Bare aluminium bar or conductor</th><td>The same note sets a 55 K maximum rise in the absence of an original-manufacturer declaration on the reliability and ageing stability of the electrical contact or joint. At 35 °C this corresponds to 90 °C. Obtain the declaration and its conditions if a design relies on a different value.</td>
</tr>
<tr><th scope="row">Plated joint or sleeved section</th><td>Check the verified joint design, surface treatment and exact insulation product. The words “tin plated” or “polyolefin” alone establish no common 125 °C or 90 °C rating.</td>
</tr>
<tr><th scope="row">Bar connected to a device</th><td>Check the device terminal and its connection instructions as well as the adjoining bar and insulation. Verify any external-conductor terminal against the applicable Table 6 criterion.</td>
</tr>
</tbody></table>

*Temperature limits at conductors, connections and adjacent materials*

| Busbar <br>Material | Busbar <br>Coating | Maximum <br>Temperature (\*C) |
| --- | --- | --- |
| Aluminium | Bare – No Coating | 90 \*C |
| Aluminium | Tin Coated | 125 \*C |
| Aluminium | Bare with <br>Polyolefin Sleeve | Bare Al 90 \*C<br>Polyolefin 90 \*C max<br>Combine limit 90 \*C |
| Copper | Bare – No Coating | 140 \*C |
| Copper | Tin Coated | 125 \*C |
| Copper | Bare with <br>Polyolefin Sleeve | Bare Cu 140 \*C<br>Polyolefin 90 \*C max<br>Combine limit 90 \*C |
| Copper | Bare with <br>Matt Black Paint | Bare Cu 140 \*C<br>Improved cooling by Radiation. |

*Maximum allowed temperature on the busbar and connections*

### How can a sleeve pass while its support fails?

At the **sleeve**, the measured 108 °C lies within TE’s 0–125 °C range for BPTM part 920423-000. At the adjacent **support**, 104 °C is **4 °C above** the example support’s 100 °C continuous limit. Record both measurement points and their applicable limits. The support governs acceptance of this example.

Record the current, ambient, stabilised readings and the source of each limit. For a joint that runs hotter than comparable phases, check loading, joint condition and contact resistance under the approved maintenance procedure. In a thermographic survey, shiny metal can reflect surrounding temperatures. Compare readings under consistent conditions and account for emissivity. Repainting a bar to change its apparent or actual temperature requires design review. <a href="/assembly-temperature-rise/after/">See how to verify the complete assembly’s temperature rise</a>.
