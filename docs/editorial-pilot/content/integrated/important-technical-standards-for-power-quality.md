---
figures:
  - src: /figures/pq-sag-test.jpg
    width: 1152
    height: 768
    alt: "A field recorder at a distribution cabinet and a separate laboratory AC source with equipment under test"
    caption: "AI-generated comparison. The field recorder captures the disturbance that reached a site. The laboratory source lets a test engineer apply a specified disturbance and observe how the equipment responds."
  - src: /figures/voltage-dip-duration.svg
    width: 500
    height: 239
    alt: "Voltage magnitude drops from 230 V to 161 V for 200 ms, leaving 70% of nominal voltage for ten cycles at 50 Hz."
    caption: "The vertical change gives the residual voltage. The horizontal span gives the duration. The drawing shows an idealized RMS envelope."
editorialNotes: |-
  - Monitoring and measurement. [IEEE 1159-2019](https://standards.ieee.org/ieee/1159/6124/) · [IEC 61000-4-30:2025](https://webstore.iec.ch/en/publication/71611) · [IEC 61000-4-7 with Amendment 1](https://webstore.iec.ch/en/publication/4228)

  - Supply characteristics and harmonic control. [BSI · EN 50160:2022+A1:2025](https://knowledge.bsigroup.com/products/voltage-characteristics-of-electricity-supplied-by-public-electricity-networks-2) · [IEEE 519-2022](https://standards.ieee.org/ieee/519/10677/)

  - Equipment performance. [SEMI F47](https://store-us.semi.org/products/f04700-semi-f47-specification-for-semiconductor-processing-equipment-voltage-sag-immunity) · [ITI Technical Committee 3 · ITI (CBEMA) Curve Application Note](https://users.etown.edu/w/wunderjt/PACKET%2034%20CLEAN%20POWER.PDF)
---

A controller restarts during a voltage dip. The event recorder can tell you what arrived at the terminals. A supply agreement and an equipment immunity test answer two different questions about that same event.

## Start with the event record

The [voltage-dip diagram](#article-figure-2) shows the depth and duration of the event.

Suppose a recorder at a machine’s input reports a dip from 230 V to 161 V RMS for 200 ms on a 50 Hz supply. The residual voltage is <strong>70% of nominal</strong> (161 ÷ 230). The drop is 30%, and the event lasts 10 cycles (0.20 s × 50 Hz). Stating which percentage is the remaining voltage avoids reversing the meaning when reading a tolerance curve.

**What did the recorder see?** The voltage and duration describe the dip at the monitored phase. Record its timestamp, reference voltage and measurement method, then compare it with the machine’s restart log.

**What can the machine tolerate?** Use the applicable equipment immunity specification and its test conditions. A single plant event cannot establish immunity over the full test envelope.

| Standard | Standard Description |
| --- | --- |
| IEEE 519 | Recommended Practice and Requirements for Harmonic Control in Electric Power Systems |
| IEE 1159 | Recommended Practice for Monitoring Electric Power Quality |
| IEC 61000-4 | Electromagnetic compatibility |
| IEC 61000-4-30 | Power quality measurement methods |
| IEC 61000-4-7 | Testing and measurement techniques – General guide on harmonics and interharmonics measurements andinstrumentation, for power supply systems andequipment connected |
| EN 50160 | Voltage characteristics of electricity supplied by public electricity networks |
| SEMI F47 | The Voltage Sag Immunity Standard as per association for the semiconductor industry |
| CBEMA PQ Graph | CBEMA Power Quality Graph, power quality graph plots the depth of voltage sags on the vertical axis against<br>the duration of voltage sags on the horizontal axis. |

*Important Technical Standards for Power Quality*

## Choose the reference by the question it answers

<dl>
<dt><strong>How should we describe and measure the disturbance?</strong>
</dt>
<dd>IEEE 1159-2019 gives monitoring terminology and guidance for interpreting events. IEC 61000-4 is a family of testing and measurement documents. Part 4-30:2025 defines in-situ power quality measurement methods, including dips, and specifies Class A and Class S methods. For a harmonic or interharmonic spectrum, Part 4-7 covers the relevant instrumentation and grouping of frequency components.</dd>
<dt><strong>Which supply characteristics or harmonic limits apply?</strong>
</dt>
<dd>EN 50160 describes voltage characteristics at users’ supply terminals on public European AC networks under normal operating conditions. Its scope excludes industrial networks. For a plant in India, first check the applicable supply requirements and connection agreement. IEEE 519 addresses steady-state voltage and current harmonics at the PCC. Its harmonic table cannot answer whether a controller should ride through a 200 ms dip.</dd>
<dt><strong>Should this equipment have kept operating?</strong>
</dt>
<dd>SEMI F47 specifies voltage-sag immunity for semiconductor processing equipment within its scope. Compare a relevant equipment test report with the required residual voltage, duration and performance criteria. The ITI (CBEMA) curve describes a typical tolerance envelope for information technology equipment on specified 120 V, 60 Hz systems. It provides context for that equipment class. It supplies no acceptance criterion for the example 230 V, 50 Hz controller.</dd>
</dl>

## What can the plant conclude?

The recorder establishes that the machine terminals saw 70% residual voltage for 200 ms. To assess the incoming supply, obtain a record at the agreed supply point and identify the governing requirement. To assess the machine, obtain its operating-state log and the manufacturer’s applicable immunity specification or test evidence.
