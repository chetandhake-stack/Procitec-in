---
figures:
  - src: /figures/lv-switchboard-verification.jpg
    width: 1008
    height: 672
    alt: "Open switchboard cubicle at a factory inspection station with an assembly drawing and a continuity meter"
    caption: "AI illustration. The drawing identifies the intended construction. The factory record should identify the individual board inspected against it."
editorialNotes: |-
  [IEC 61439-1 · Assembly general rules](https://webstore.iec.ch/en/publication/32338) · [IEC 61439-2 · Power assemblies and voltage scope](https://webstore.iec.ch/en/publication/30043) · [IEC 62208 · Empty enclosures](https://webstore.iec.ch/en/publication/67906) · [ABB · Design verification, changes and routine verification](https://library.e.abb.com/public/ede8a9e207224c16a62dcfb912877a52/2CPC000339L0201.pdf)
---

A factory handover pack contains an enclosure certificate and a passed functional test. The feeder breaker differs from the drawing. What evidence does the buyer still need for the board being delivered?

## What did the supplier actually verify?

A cabinet, a circuit-breaker and an assembled switchboard are three different items. The empty enclosure may have evidence under IEC 62208. The breaker has product ratings. The complete low-voltage assembly also includes busbars, connections, supports, protective circuits, ventilation and wiring. Its manufacturer must show how those items perform together.

For an industrial power switchboard, IEC 61439-2 covers assemblies within its scope rated up to and including 1,000 V AC or 1,500 V DC, and works with the general rules in IEC 61439-1. Other assembly applications have their own product parts. <a href="/iec-61439-assembly-standards/after/">Find the part that matches the installation</a>.

## <strong>What is Type Tested Panels?</strong> – old IEC60439

Type tested Panel Means, a Panel Design is similar to the one which is tested for Series of particular test Defined by IEC xx439, where design criteria are kept same as that of Type Tested Design.

## <strong>What is TTA?</strong> – old IEC60439

TTA = Type Tested Assembly. Here Panels are Manufactured keeping Design criteria same as that of Certified Type Tested Panel design. Where Results care Verified by Calculations or Design Rules.

### Read “type tested” on an old specification

IEC 60439 used TTA for a type-tested assembly and PTTA for a partially type-tested assembly. PTTA allowed some arrangements to be derived from tested arrangements. IEC 61439 replaced those categories with design verification for the applicable characteristics and routine verification on each completed assembly. Ask for the applicable edition, verified design and evidence that covers the proposed configuration.

<table>
<caption>Two records to match to a board before release</caption>
<thead>
<tr><th scope="col">Record</th><th scope="col">What the reviewer should be able to trace</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Design verification</th><td>The original manufacturer’s evidence for the design. Check characteristics such as short-circuit withstand, temperature rise, protective-circuit integrity and enclosure protection. Each characteristic has permitted verification methods and conditions.</td>
</tr>
<tr><th scope="row">Routine verification</th><td>The assembly manufacturer’s record for the delivered board. Match its serial or job number and drawing revision. Look for the applicable inspections and tests of protective circuits, connections, dielectric properties, wiring and operation.</td>
</tr>
</tbody></table>

## <strong>What is PTTA?</strong> – old IEC60439

PTTA = Partial Type Tested Assembly.

## IEC 61439 applicable for which Panels ?

The new IEC 61439 standard applies to enclosures for which the rated voltage is under 1000 V AC (at frequencies not exceeding 1000 Hz) or 1500 V DC.

The standard defines the design verified ASSEMBLIES and eliminates completely the categories TTA and PTTA.

### Resolve a substituted feeder before handover

The specified feeder breaker and its as-built replacement both read **250 A**. Enter both model references on the discrepancy record. Compare losses and installation clearances for temperature rise, then compare breaking capacity and coordination for the installed fault duty. Close the discrepancy against the manufacturer’s verified instructions or the evidence for the changed design.

If the substitution is already within the original manufacturer’s verified instructions, record that reference against the as-built drawing. If it falls outside those instructions, the builder assumes original-manufacturer responsibility for the change and must verify the affected characteristics by permitted methods. A successful functional test on the shop floor cannot demonstrate the short-circuit withstand or temperature rise of the altered design.
