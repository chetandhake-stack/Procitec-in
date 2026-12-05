---
figures:
  - src: /figures/fault-withstand-limits.jpg
    width: 1008
    height: 672
    alt: "Section of a single-core power cable showing copper strands, insulation and outer sheath"
    caption: "AI illustration. Conductor material, metal cross-section and insulation temperature limits determine the cable thermal check. The outside diameter includes insulation and sheath."
scopeNote: "These historical time and current examples cannot serve as equipment ratings or trip settings. Obtain the withstand evidence for the actual transformer, generator or cable and compare it with total clearing time."
editorialNotes: |-
  - [IEC 60076-5 · Power transformer short-circuit withstand](https://webstore.iec.ch/en/publication/603)
  - [STAMFORD | AvK · AGN 035, Overload and Fault Protection](https://www.stamford-avk.com/sites/stamfordavk/files/AGNs/AGN-035_B-Overload-and-Fault-Protection.pdf)
  - [Schneider Electric · Cable short-circuit thermal withstand and k factors](https://www.electrical-installation.org/enwiki/Verification_of_the_withstand_capabilities_of_cables_under_short-circuit_conditions)
---

Following are the Typical safe ability of Transformer, Generator and Cable to withstand Isc – short circuit fault current in multiple of its In – rated current, without damage to the equipment.

**Do not use the archived current–time pairs as trip settings or equipment withstand ratings.** Obtain the transformer’s short-circuit withstand evidence, the generator’s damage curve and the cable’s thermal withstand for its size and insulation. Compare each with the fault current and total clearing time at its own location.

| <strong>Device /</strong><br><strong>Equipment</strong> | <strong>Isc Fault Current</strong><br><strong>as multiple of In</strong> | <strong>Safe Withstand Duration</strong><br><strong>without damage</strong> |
| :---: | :---: | :---: |
| Transformer | Isc = 25 x In | 300 Sec |
| Generator | Isc = 30 x In | 5 Sec |
| Cable | Isc = 25 x In | 1000 Sec |

*Trafo, Genset and cable, fault current withstand durations without damage*

### What establishes the transformer’s through-fault duty?

For an external short circuit, check both winding heating and the mechanical forces from the peak current. IEC 60076-5:2006, clause 4.1.3, uses **2 s** for calculating thermal withstand unless a different duration is specified. This is a design calculation condition. A protection delay for a particular transformer depends on its data and the system study. Request the manufacturer’s withstand evidence for the winding, tap, fault current and duration being evaluated.

### What happens as generator fault current decays?

An alternator’s **decrement curve** shows the current it can supply over time under the stated fault and excitation conditions. Its **thermal damage curve** describes a different limit. Use the decrement curve to check whether the protection will still pick up as current falls, then compare the complete clearing characteristic with the alternator’s damage limit. The archived 30 × rated current for 5 s establishes neither for a specific machine.

### Can a 35 mm² copper cable withstand this fault until the breaker clears?

For a copper XLPE conductor starting at 90 °C with a permitted short-circuit temperature of 250 °C, take **k = 143 A·√s/mm²**. With a 35 mm² conductor, the adiabatic thermal limit is (kS)² = (143 × 35)² ≈ **25.05 million A²s**. This short-duration model is used for faults up to 5 s under the specified conditions.

Suppose a near-constant symmetrical 10 kA RMS fault clears in **0.20 s**. Its thermal duty is 10,000² × 0.20 = **20 million A²s**, within that conductor limit. At **0.40 s**, the same current produces **40 million A²s**, exceeding it. Use the device’s maximum total clearing time. For current-limiting protection, compare the manufacturer’s total let-through I²t at the applicable prospective current and voltage with the conductor limit.
