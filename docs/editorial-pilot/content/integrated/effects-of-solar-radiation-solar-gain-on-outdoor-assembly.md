---
figures:
  - src: /figures/outdoor-enclosure-solar-gain.jpg
    width: 1008
    height: 672
    alt: "A separate solar shield casts shade on a closed outdoor electrical cabinet, with an air gap above the cabinet roof"
    caption: "AI illustration. A stand-off shield intercepts sunlight before it reaches the cabinet roof. Afternoon sun can still reach an exposed sidewall."
editorialNotes: |-
  [IEC 61439-1:2020 · Assembly requirements](https://webstore.iec.ch/en/publication/32338) · [IEC TR 60890:2022 · Air temperature-rise calculation and solar radiation](https://webstore.iec.ch/en/publication/66007) · [nVent HOFFMAN · Solar shielding experiment, page 3](https://www.nvent.com/sites/default/files/acquiadam_assets/2021-09/WP-00005B.pdf)
---

## What is Solar Radiation ?

Solar Radiation is electromagnetic radiation emitted by the Sun. Solar Radiation comes to earth in form of Visible Sunlight, Electromagnetic radiation, Ultraviolet radiation, Infrared radiation, Radio Emmission.

Two identical panels carry the same load. One sits under a canopy and the other faces afternoon sun. The electrical losses match, but the exposed surfaces absorb different amounts of heat.

### Where does the extra heat enter?

Electrical losses heat the components and air inside a loaded panel. Sunlight adds a second heat input at the outside surface. Some of that energy reaches the interior and some returns to the surroundings by convection and radiation. The sunlit roof, shaded door and west-facing side can each see different conditions over the day.

## What is Solar Gain ?

Solar Gain is the Increase in Thermal Energy of a Object, ( in this case Assembly – Panel), as it absorbs incident Solar Radiation.

### Estimate the absorbed watts on one face

Use <strong>absorbed power = solar absorptance × incident irradiance on the face × exposed area</strong>. Absorptance is the fraction the finish absorbs. Use irradiance for the actual plane of that face, in W/m². If the figure already accounts for orientation, use the physical area directly.

<table>
<caption>Illustrative 1.2 m² face receiving 800 W/m² on its plane</caption>
<thead>
<tr><th scope="col">Solar absorptance</th><th scope="col">Power incident</th><th scope="col">Power absorbed at the face</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">0.60</th><td>960 W</td><td>576 W</td>
</tr>
<tr><th scope="row">0.30</th><td>960 W</td><td>288 W</td>
</tr>
</tbody></table>

On the **1.2 m² face** at **800 W/m²**, the incident solar power is 960 W. Absorptance 0.60 gives **576 W absorbed**, while 0.30 gives **288 W**. These are watts entering the surface heat balance. To estimate an internal temperature, also account for heat transfer, internal losses, site air conditions and orientation.

## When Electrical Distribution Panel – Assembly OR LV Busduct is installed outdoor, it is exposed to direct sunlight and that object faces Solar Gain effect.

Due to Solar Gain, Electrical Assets like HT Panel, LV Panel, Transformer, LV Busduct, absorbs incident Solar Radiation and Increase in Thermal Energy is Observed. This Increase is in Addition to Thermal Energy of Panels due to Current flow from Busbar and Switchgear.

As we know each Switchgear and Busbar Produces heat, due to Resistance and Watt loss, even for Indoor Panel or Busduct. And Even in case of Indoor Assembly Panel need to be designed to ensure Thermal Stablity.

Normally LV Panels / Busduct are designed for Indoor Application which Ambient Temperature from 35 \*C to 45 \*C. With this Ambient Temperature Temperature Rise tests are been performed, which considers effects of Watt Loss, Busbar Resistance, Panel Volume, Panel IP degree etc. When Assembly – Panel/Busbar to be installed outdoor, in addition to standard Temperature rise test.

### Can a roof shield replace a thermal check?

In nVent HOFFMAN’s test arrangement the measured peak internal temperature fell by about **2.8 °C with the top shield** and **5.6 °C with top and side shields** relative to its unshielded enclosure. Identify the exposed faces and orientation before using that comparison for another installation.

For an outdoor assembly, give the manufacturer the enclosure and finish, site temperatures and exposure, installed loads and duty cycle, and the planned shielding or cooling. Ask for temperature-rise verification covering that configuration and the limits of the components inside it. IEC TR 60890:2022 includes guidance on additional rise from solar radiation and identifies the assemblies within its calculation method. For outdoor busduct, use the busway manufacturer’s applicable verification and installation data. <a href="/thermal-expansion/after/">Estimate busbar movement once the conductor temperature is known</a>.
