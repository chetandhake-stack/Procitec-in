---
figures:
  - src: /figures/sequence-current-phasors.svg
    width: 640
    height: 420
    alt: "Positive sequence has B at −120° and C at +120°. Negative sequence exchanges B and C. All three zero-sequence phasors coincide."
    caption: "Each arrow represents 30 A RMS. Adding corresponding phases across the three sets gives 90 A on phase A and zero on phases B and C."
  - src: /figures/sequence-components.jpg
    width: 1008
    height: 672
    alt: "Protection relay and secondary-injection test equipment on a laboratory bench."
    caption: "AI illustration. Phase currents acquired on a common time reference can be resolved into the three sequences."
editorialNotes: |-
  - [MIT, Introduction to Symmetrical Components](https://ocw.mit.edu/courses/6-061-introduction-to-electric-power-systems-spring-2011/resources/mit6_061s11_ch4/)
  - [SEL, Introduction to Symmetrical Components](https://selinc.com/api/download/2470/?lang=en)
  - [SEL, reconstructing the phase currents, Figure 4](https://cdn.selinc.com/assets/Literature/Publications/Technical%20Papers/6066_IntroSymmetrical_SZ_20110510_Web.pdf#page=4)
---

## Unbalanced three phase system can be resolved into three balanced systems in the sinusoidal steady state, it is called Symmetrical components.

## What is Symmetrical components ?

Any set of unbalanced three phase Phasors can be expressed as the sum of three symmetrical sets of balanced phasors. With this concept, unbalanced system conditions which are caused by fault types like Unbalnce Load, Earth Fault, Short Circuit can be visualized and analyzed.

Start with three RMS phasors at the same frequency, measured with a common time and current-direction reference. Take A–B–C as the normal phase order and phase A as the angle reference. A sequence describes the relative phase angles. Whether a drawing appears clockwise depends on the convention used.

## What is Voltage and Current Sequence Components ?

In any three phase system, there are three sets of independent components positive, negative and zero for both Voltage and Current

## Positive sequence :

## Positive Sequence components, Balanced Phasors of Voltage or Current are rotating in Clockwise direction and are displaced 120 \* degree apart and it will have equal magnitude of Current.

### Positive Sequence components are generated because of load.

### Balanced System will have Positive sequence Voltage and Current.

With phase A at 0°, a positive-sequence set has phase B at −120° and phase C at +120°. A balanced source can have positive-sequence voltage at open circuit, before any load current flows. A balanced load on this source draws positive-sequence current.

## Negative sequence :

## Negative Sequence components, Balanced Phasors of Voltage or Current are rotating in Anti Clockwise direction and are displaced 120 \* degree apart.

### Negative Sequence components generated because of unbalance load.

In a negative-sequence set, B and C exchange angles. A relay can therefore see negative-sequence current during a phase-to-phase fault or with an unbalanced load. A negative-sequence reading alone does not tell the engineer which event occurred.

## Zero sequence :

## Zero Sequence components, Phasors are equal in Magnitude and are in Phase with each other. Since there is no Rotation of Phasors it is called Zero Sequence components.

- Zero Sequence current flows in Neutral or Ground.
- Zero Sequence currents generated because of earthfault/earthleakage.
- Zero Sequence is also known as DC component of the fault current.

**Zero sequence is an AC quantity at the frequency being analysed.** The three phase currents have the same angle, so their phasor sum (residual current) is **3I₀ = Iₐ + Iᵦ + I꜀**. A decaying DC offset on a fault waveform is a separate transient. Zero-sequence current needs a return path. A single-phase load returning through the neutral can produce a residual even without an earth fault.

For an A–B–C four-wire feeder with neutral return, take phase A as the angle reference. The relay’s three A-phase sequence components are each **30 A at 0°**. Recombining them gives **A = 90 A at 0°, B = 0 A, C = 0 A**. The B and C phasors cancel. The residual display (3I₀) reads 90 A and the zero-sequence display (I₀) reads 30 A.

## Sequence Network

### Positive, Negative and Zero Sequence Components combined to form the sequence networks. The sequence networks for the positive, negative and zero sequences are formed separately by combining the sequence circuits of all the individual elements.

For a fault study, the network connections depend on the fault type and the transformer connections and grounding. A residual current measurement is a starting point for that study. Keep the phase currents, CT polarity, neutral path and relay quantity with the event record so another engineer can reproduce the interpretation.
