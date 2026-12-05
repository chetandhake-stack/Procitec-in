---
figures:
  - src: /figures/let-through-energy.jpg
    width: 1008
    height: 672
    alt: "A circuit-breaker beside the cut end of an insulated cable with its copper strands visible"
    caption: "AI illustration. Take the protective device’s clearing data from its catalogue and the conductor’s material and cross-section from the cable schedule."
editorialNotes: |-
  [Schneider Electric · Cable withstand factors and iC60N example](https://www.electrical-installation.org/enwiki/Verification_of_the_withstand_capabilities_of_cables_under_short-circuit_conditions) · [IEC 60364-4-43 · Overcurrent protection](https://webstore.iec.ch/en/publication/28432) · [Schneider Electric · Breaker coordination and selectivity](https://www.electrical-installation.org/enwiki/Coordination_between_circuit-breakers) · [Eaton · Fuse pre-arcing and total I²t](https://www.eaton.com/content/dam/eaton/products/low-voltage-power-distribution-controls-systems/low-voltage-switchgear/eaton-consulting-application-guide-for-low-voltage-switchgear-according-to-iec-standards-en-gb.pdf)
---

## I<sup>2</sup>t = Let Through Energy.

### I<sup>2</sup>t – Let through Energy is available thermal energy resulting from Current Flow during circuit opening in Fuse, MCCB, MCB.Unit is A<sup>2</sup>S (Ampere<sup>2</sup> Second)

A breaker can interrupt the available fault current, but will a 4 mm² cable survive until it clears? The cable schedule and the breaker’s total clearing curve provide the two numbers to compare.

### What does the protective device let through?

During a fault, a current-limiting breaker or fuse can interrupt the current before it reaches the peak available from the supply. Two catalogue curves answer different questions. The <strong>peak let-through current</strong>, in kA peak, helps assess the mechanical loading on conductors and supports. The <strong>total clearing I²t</strong>, in A²s, helps assess conductor heating.

I²t is the integral of the square of the <em>actual</em> current over the time taken to clear the fault. It has units of energy per ohm. For a constant resistance R, the heat dissipated in joules is R × I²t. Simply squaring the prospective fault current and multiplying by a nominal trip time can misrepresent a current-limiting device. For a fuse, select total clearing I²t, which includes the arcing interval after the element melts.

Circuit Breakers with current limiting charestristics due to their operating principle neither have current based selectivity nor time based selectivity. Selectivity = Discrimination.

- Current Limiting Breakers, drastically reduce the prospective short circuit Ipk Peak
- Current.Current Limiting Breakers, drastically reduce the let through energy.

### Due reduced Ipk and reduced let through,

- System Eletrodynamic stresses are reduced.
- Thremal Stresses are reduced.Reduction in Cable and Busbar size.

## **Let through energy and Cables**

Major Cable Selection Criteria :

1. Type of Cable Installation
2. Thermal withstand capablity
3. Short Circuit withstand capability

### Due to Copper/Aluminium resistance, when cable carryes current, Cable Temperature increases, and the same also related to Cable installation type considering heat dissipation. Hence Cable Installation type and Cable Thermal withstand are inter related.

## For Selecting Cable size, Short Circuit withstand capability of cable ( K<sup>2</sup>S<sup>2</sup>) also need to be considered. Cable Short Circuit Energy withstand = K<sup>2</sup>S<sup>2</sup>

- Cable Short Circuit Energy withstand = K<sup>2</sup>S<sup>2</sup>
- K=Factor of cable Insulation and Conducting material.
- S=Cross Section of Cable in mm<sup>2</sup>
- In case of multiple parallel cables, Cross Section of only one cable Or Cross Section of Smallest cable to be considered.

### Check a 4 mm² copper conductor

For a short fault within the adiabatic method’s range, the conductor’s thermal withstand is <strong>k²S²</strong>. S is its cross-section in mm². The factor k depends on the conductor, insulation and permitted initial and final temperatures. Schneider Electric’s worked iC60N example uses a 4 mm² copper conductor with XLPE insulation. For the 90 °C to 250 °C temperature range, k is 143 A√s/mm².

<table>
<thead>
<tr><th scope="col">Quantity</th><th scope="col">Worked value</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Cable withstand</th><td>(143 × 4)² = 327,184 A²s.</td>
</tr>
<tr><th scope="row">Breaker let-through</th><td>Below 100,000 A²s in the manufacturer’s published example.</td>
</tr>
<tr><th scope="row">Thermal result</th><td>The maximum let-through energy in the example is below the cable withstand. The short-circuit heating check passes.</td>
</tr>
</tbody></table>

*Cable thermal withstand compared with breaker let-through*

At the fault conditions used for the breaker curve, compare **less than 100,000 A²s total let-through** with **327,184 A²s conductor withstand**. The illustrated 4 mm² conductor meets this thermal check. Check the device’s breaking capacity and its response to the minimum fault current separately.

## For Proper Cable Protection, Let through energy I<sup>2</sup>t of upstreal SCPD device – Fuse, MCCB or MCB, must be lower than Short Circuit withstand capability of cable. I<sup>2</sup>t &lt; K<sup>2</sup>S<sup>2</sup>

## I<sup>2</sup>t <strong>(of circuit breaker)</strong> <strong>&lt;</strong> K<sup>2</sup>S<sup>2</sup> <strong>(of cable)</strong>

### Apply the result to an actual feeder

Establish the prospective fault current at the device, then read the upper clearing curve for the exact device, rating and system voltage. Check the range of credible faults: a lower fault current farther down the cable can take longer to clear. Confirm breaking capacity, disconnection time, cable current-carrying capacity and voltage drop separately. <a href="/short-circuit-current-factors/after/">Trace the source and feeder impedances</a>.

For parallel conductors, trace the current through the faulted conductor, including any contribution from the far end. A single “smallest cable” or total cross-section rule cannot establish the sharing or clearing time. If continuity of supply requires only the downstream breaker to open, use the manufacturer’s selectivity data for the exact pair. Current limitation alone does not establish or rule out selectivity.
