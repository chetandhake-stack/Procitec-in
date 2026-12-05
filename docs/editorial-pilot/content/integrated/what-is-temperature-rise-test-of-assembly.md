---
figures:
  - src: /figures/assembly-temperature-rise-test.jpg
    width: 1008
    height: 672
    alt: "Fine temperature-sensor leads attached near a bolted joint in a copper busbar test assembly."
    caption: "AI illustration. A sensor at a busbar joint tracks one point on the assembly. A separate ambient measurement supplies the reference for its temperature rise."
editorialNotes: |-
  - [IEC 61439-1:2020, clauses 9.2 and 10.10](https://webstore.iec.ch/en/publication/32338)
  - [IEC 61439-1:2020, clause 10.10.2.3.4](https://webstore.iec.ch/en/publication/67026)
  - [IEC 61439-2, power switchgear and controlgear assemblies](https://webstore.iec.ch/en/publication/30043)
---

## Temperature rise is defined as the average temperature rise of the ASSEMBLY above the Ambient Air Temperature, when the ASSEMBLY is loaded at its Rated Current with Diversity factor for 8 hours or till it Reaches constant value with variaton less than 1 K/h.

An assembly heat run verifies the **temperature rise at individual points** under a defined circuit-loading arrangement. The room air, a busbar joint, an external terminal and a touchable surface can all reach different temperatures. Identify the assembly configuration and the relevant limit for each point before interpreting the log.

For conducting any Test on the ASSEMBLY, Ambient Air Temperature should be measured during last quarter (15 minutes before the Test), it can be computed by means of two or more thermometers or thermocouples equally distributed around the ASSEMBLY at half its height and at a distance of 1 meter from the ASSEMBLY. As per IEC 61439.

During a temperature-rise test, record ambient air **throughout the run**, including when terminal temperatures are read. Use at least two ambient sensors distributed around the assembly at about half its height and roughly 1 m away. A reading taken before energization cannot account for a room that warms during the test. Take the reference from outside the enclosure.

While computing the Ambient Air Temperature, the temperature measuring devices shall be protected against air currents and heat radiations.

Temperature Rise Test is also known as Heat Run Test.

In an illustrative test log, one terminal reads **81.6 °C at hour 7**, **83.0 °C at hour 8** and **83.6 °C at hour 9**. Over the first interval it rises by 1.4 K, so the eight-hour reading is too early to close the test. Over the next hour it changes by 0.6 K. The practical stabilization criterion is a variation of at most 1 K/h at **every** measured point, including ambient. This terminal alone cannot establish that the whole assembly has stabilized.

The terminal changes **1.4 K from hour 7 to 8** and **0.6 K from hour 8 to 9**. If all required points meet the stabilisation criterion, pair the hour-9 terminal reading (**83.6 °C**) with its simultaneous mean ambient (**31.2 °C**). The result is **52.4 K**. Compare it with the [limit for this connection](/assembly-temperature-rise/after/).

## Why does Temperature Rise occur ?

Each Components used in ASSEMBLY, like ACB, MCCB, Fuse, Busbar etc, produce heat due to resistance and Watt loss of the Switchgear u0026 Busbar. When these components are installed inside the Panel with Specefic IP degree, like IP54, IP42, etc, Temperature inside the Assembly increased above Ambient Air Temperatuer outside the panel.

A resistive joint carrying current produces heat approximately as I²R. The temperature it reaches also depends on how that heat leaves through metalwork and air. On the report, identify the enclosure, covers, ventilation, conductor arrangement and simultaneous circuit loading. A change to any of these can affect which circuit or connection runs hottest.

## What are the Effects of Temperature Rise on Assembly and Switchgear ?

Because of Temperatuer Rise above Ambient,\
1\) Either, Switchgear Current Carrying Capacity reduces than its Rated current, which is defined at 40°C Reference Ambient Air Temperatue, While Panel Temperatuer Rise is limited to Tested value.

2\) OR, Temperatuer insie the Panel Increased than Tested Value, if Swithgear and Busbar are carring their Rated Current continiously.\
Due to both of Above, Life of the equipment reduce, Ageing of Insulating components inside the panel may cause adverse impact.
