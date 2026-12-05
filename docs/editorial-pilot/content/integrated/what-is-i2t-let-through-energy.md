---
figures:
  - src: /figures/cable-protection-i2t.jpg
    width: 1008
    height: 672
    alt: "Ceramic blade fuse and cut end of an insulated copper conductor on a bench."
    caption: "AI illustration. A fuse’s clearing curve and the conductor’s cross-section supply different inputs to a cable protection check."
editorialNotes: |-
  - [Eaton, fuse technology and terminology](https://www.eaton.com/content/dam/eaton/products/electronic-components/resources/technical/eaton-fuse-technology-terminology-specifications-device-selection.pdf)
  - [Schneider Electric, current limitation](https://www.electrical-installation.org/enwiki/Other_characteristics_of_a_circuit-breaker)
  - [Schneider Electric, cable short-circuit withstand and k values](https://www.electrical-installation.org/enwiki/Verification_of_the_withstand_capabilities_of_cables_under_short-circuit_conditions)
  - [IEC 60364-4-43, protection against overcurrent](https://webstore.iec.ch/en/publication/28432)
---

## What is I2t – Let through Energy ?

I<sup>2</sup>t – Let through Energy is available thermal energy resulting from Current Flow during circuit opening in Fuse, MCCB, MCB.Unit is A<sup>2</sup>S (Ampere<sup>2</sup> Second)

I²t is the integral of the **actual current squared over the fault-clearing interval**, expressed in A²·s. It measures thermal stress. To calculate heat in joules for a section of conductor with approximately constant resistance, multiply I²t by that resistance. For a fuse, total clearing I²t includes both melting and arcing. Use the total when checking the cable.

## What is Current Limiting Circuit Breakers ?

Current limiting circuit breaker has ability break the circuit current lower than the prospective fault current in short-circuit\
conditions due breaker operating principle, where fix contact and moving contact in breaker observes current reversal and hence they oppose each other in opposite direction.

A current-limiting device can interrupt a high fault before the prospective current reaches its first peak. Its peak let-through curve gives amperes for a mechanical-stress check. Its I²t curve gives A²·s for a thermal check. Use the device reference, rated voltage and prospective short-circuit current specified for that curve. Squaring the prospective peak and multiplying by the trip time does not recover the integral of the limited waveform.

## How to properly select cable ?

For Proper Cable Protection, Let through energy I<sup>2</sup>t of upstreal SCPD device – Fuse, MCCB or MCB, must be lower than Short Circuit withstand capability of cable. I<sup>2</sup>t u003c K<sup>2</sup>S<sup>2</sup>

For a short fault within the adiabatic model’s range, the check is **total clearing I²t ≤ k²S²**. Here S is conductor area in mm². The factor k depends on the conductor material, insulation and initial temperature and final temperature limit. For a 6 mm² copper conductor with PVC insulation, using 70 °C initially and a 160 °C short-circuit limit gives k = 115 A·√s/mm². Its withstand is **(115 × 6)² = 476,100 A²·s**.

For the same **476,100 A²·s** cable withstand, compare the device’s maximum total clearing I²t at the assessed fault current.

- A device at **400,000 A²·s** passes the thermal check by **76,100 A²·s**.

- A device at **550,000 A²·s** exceeds withstand by **73,900 A²·s**.

These are illustrative device values. Verify breaking capacity, overload protection and disconnection time at the minimum fault current independently.
