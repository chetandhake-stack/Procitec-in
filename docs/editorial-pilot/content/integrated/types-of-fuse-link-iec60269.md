---
figures:
  - src: /figures/fuse-link-categories.jpg
    width: 1008
    height: 672
    alt: "Blade-contact industrial fuse link alongside a square-body fuse with bolted tags"
    caption: "AI illustration. The contact shapes identify different mounting arrangements. Use the markings and product data to establish the breaking range and application."
editorialNotes: |-
  - [IEC 60269-4 · Semiconductor devices](https://webstore.iec.ch/en/publication/66094)
  - [IEC 60269-7 · Batteries and battery systems](https://webstore.iec.ch/en/publication/60005)
  - [Siemens · SITOR operational classes](https://cache.industry.siemens.com/dl/files/810/45314810/att_871018/v1/MAN_L1V30836901A-01_en_en-US.pdf)
  - [Eaton Bussmann · High-speed fuse application guide](https://www.eaton.com/content/dam/eaton/products/electrical-circuit-protection/fuses/bussmann-series-high-speed-fuses/bus-ele-an-10507-hsf.pdf)
  - [Eaton · 63LET ratings and I²t data](https://www.eaton.com/us/en-us/skuPage.63LET.html)
---

| Terms | Term Description |
| --- | --- |
| IEC 60269 – 1 | General requirements |
| IEC 60269 – 2 | Fuses intended for use by authorized persons |
| IEC 60269 – 3 | Fuses intended for use by unskilled persons |
| IEC 60269 – 4 | Fuses intended for the protection of semiconductor devices |
| IEC 60269 – 5 | Guidance for the application of low-voltage fuses |
| IEC 60269 – 6 | Fuses Intended for the protection of solar photovoltaic system / arrays |

*Fuse Link as per IEC60269*

Use the application to choose the relevant part of the series. The original list ends with photovoltaic arrays. Part 7 subsequently added battery and battery-system fuse-links up to 1,500 V DC. When reviewing a converter with a battery input, identify whether the protection duty concerns the battery circuit, the semiconductors or both.

| Breaking <br>range | Utilization <br>category | Protection of <br>Load Type |
| --- | --- | --- |
| g – Full range fuses | gG | Cable, Conductor, Equipments |
| g – Full range fuses | gL | Cable, Conductor, Equipments |
| g – Full range fuses | gM | Motors |
| g – Full range fuses | gR | Semiconductor – Fast |
| g – Full range fuses | gS | Semiconductor – Slow |
| g – Full range fuses | gD | Fuse with Time Delay |
| g – Full range fuses | gN | Fuse without Time Delay |
|  |  |  |
| a – Partial range fuse | aM | Motors |
| a – Partial range fuse | aR | Semiconductors |
|  |  |  |

*Fuse Link Utilization category IEC60269*

Read the first letter as the breaking range. A **g** link covers its specified overload and short-circuit range. An **a** link interrupts only from its stated minimum breaking current upwards. For example, an aM motor fuse needs coordinated overload protection. Do not assume that two links with the same current rating are interchangeable.

For power electronics, gR is a full-range semiconductor fuse. The gS designation also covers line and cable protection. The table’s “fast” and “slow” descriptions alone cannot establish either fuse’s suitability. Read the time–current curve and the let-through data at the relevant voltage and duty.

## What is HRC Fuse ?

HRC – High Rupturing Capacity Fuse. HRC fuse wire element can carry rated current continiously and it can also carry Short Circuit current as per its trip curve characteristics.

## How HRC Fuse work ?

HRC fuse is made up of ceramic bottle with copper end cap at both ends to which fuse wire is welded. Bottle is fully filled with fillling powder which form high electrical resistance if fuse element is melted due to Short circuit, hence quenching the Arc inside the Fuse bottle.

During a fault, current heats the narrow sections of the fuse element until they melt. An arc forms at the breaks. The filler helps absorb heat and extinguish the arc. Current continues during that arcing interval, which is why melting time and total clearing time differ.

## What is Semiconductor fuse ?

Semiconductor fuse are special HRC fuse, which are ment for protection of Semiconductor load like, IGBT, Thyristor Switch, SCR, Rectifiers, UPS, VFDs, Soft Starter etc.

## How Semiconductor fuse work ?

Semiconductor fuse element has fast acting characteristics for Protection of Semiconductor loads. For Proper Protection of Semiconductor loads, thermal energy I<sup>2</sup>t of fuse should be less than I<sup>2</sup>t of Load. Resistance of Fule element wire of Semiconductor has a characteristics which reduces resistance of element drastically with increase of element temperatuer which is due to over load or short circuit of the load, hence acting very fast.

**Which I²t belongs in the comparison?** High-speed operation comes from the element geometry, material, filler and arc extinction. A falling element resistance with temperature is not the operating principle. I²t is the integral of current squared over time, expressed in A²s.

Eaton gives two I²t values for the **63LET**. **180 A²s pre-arcing** ends when the element melts. **2,200 A²s total clearing** includes the subsequent arc. Against an illustrative semiconductor limit of **1,500 A²s**, total clearing is **700 A²s over** under matching conditions. Verify voltage correction, waveform, device temperature and pulse duration with the actual component data.
