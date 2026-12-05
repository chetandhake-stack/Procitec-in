---
figures:
  - src: /figures/awg-wire-area.jpg
    width: 1008
    height: 672
    alt: "Solid copper wire samples of different diameters beside a slotted metal wire gauge."
    caption: "AI illustration. A gauge measures bare solid-wire diameter. The area of a stranded conductor depends on the metal in its strands."
editorialNotes: |-
  - [ASTM B258, nominal sizes of solid round AWG conductors](https://store.astm.org/standards/b258)
  - [US National Bureau of Standards, Copper Wire Tables](https://nvlpubs.nist.gov/nistpubs/Legacy/HB/nbshandbook100.pdf)
  - [IEC 60228:2023, conductors of insulated cables](https://webstore.iec.ch/en/publication/71891)
---

AWG or American Wire Gauge is the US standard measure for the diameter of electrical conductors.

A gauge number identifies a nominal bare conductor size. For solid round wire, that size determines a diameter in millimetres and an area in square millimetres. Measuring the outside of an insulated cable also includes the jacket. For a stranded wire, read the marked size and construction, since a diameter across the bundle includes spaces between strands.

The higher the AWG number is, the smaller the wire diameter is.

AWG is American standard that defines the cross-sectional areas and diameters for solid, round electrical wire and is based on the number of dies required to draw down the raw copper to the appropriate size.

The original chart below includes approximate metric sizes and an out-of-order pair. For example, 21 AWG is larger than 22 AWG. Their nominal areas are about **0.4105 mm²** and **0.3255 mm²** respectively. Use the [calculated areas below the original chart](#nominal-awg-areas) for conversion.

| **AWG Wire Gauge Size** | **Metric Size (mm2 cross-sectional area)** |
| :---: | :---: |
| 30 | 0.05 |
| 28 | 0.08 |
| 26 | 0.14 |
| 24 | 0.25 |
| 22 | 0.34 |
| 21 | 0.28 |
| 20 | 0.5 |
| 19 | 0.75 |
| 18 | 1.0 |
| 16 | 1.5 |
| 14 | 2.5 |
| 12 | 4 |
| 10 | 6 |
| 8 | 10 |
| 6 | 16 |
| 4 | 25 |
| 2 | 35 |
| 1 | 50 |
| 0 (1/0) | 53.5 |
| 00 (2/0) | 67.4 |
| 000 (3/0) | 85 |
| 0000 (4/0) | 107 |

*Archived AWG to approximate metric cable-size chart*

<h2 id="nominal-awg-areas">Nominal AWG areas</h2>

For a gauge number *n*, the nominal solid-wire diameter is **d = 0.127 × 92<sup>(36 − n)/39</sup> mm**. The area is **πd²/4**. For 1/0, 2/0, 3/0 and 4/0, use *n* = 0, −1, −2 and −3 respectively. The table gives the calculated area for each gauge listed above, rounded once to four significant figures.

| AWG | Nominal conductor area (mm²) |
| --- | ---: |
| 30 | 0.05093 |
| 28 | 0.08098 |
| 26 | 0.1288 |
| 24 | 0.2047 |
| 22 | 0.3255 |
| 21 | 0.4105 |
| 20 | 0.5176 |
| 19 | 0.6527 |
| 18 | 0.8230 |
| 16 | 1.309 |
| 14 | 2.081 |
| 12 | 3.309 |
| 10 | 5.261 |
| 8 | 8.366 |
| 6 | 13.30 |
| 4 | 21.15 |
| 2 | 33.63 |
| 1 | 42.41 |
| 1/0 | 53.48 |
| 2/0 | 67.43 |
| 3/0 | 85.03 |
| 4/0 | 107.2 |

*Calculated nominal conductor areas by AWG size*

Trace **12 AWG** through both tables. The archived metric-size chart lists **4 mm²**. The calculated nominal conductor area is **3.31 mm²**. If a supplier offers 4 mm², check the terminal’s accepted size and class, cable resistance, installed current rating and voltage drop before approving the substitution.
