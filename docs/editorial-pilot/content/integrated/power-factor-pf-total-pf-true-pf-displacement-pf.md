---
figures:
  - src: /figures/pf-current-distortion.svg
    width: 500
    height: 312
    alt: "With displacement power factor fixed at 1.00, true power factor falls from 1.00 at zero current THD to 0.80 at 75% current THD."
    caption: "Calculated for a sinusoidal supply and an in-phase fundamental current. Moving along the curve adds harmonic current while the fundamental current and active power stay constant."
  - src: /figures/pf-load-input.jpg
    width: 1152
    height: 768
    alt: "Close view of a rectifier module and reservoir capacitors on a power supply circuit board"
    caption: "AI-generated illustration of a rectifier input stage. A bridge feeding a reservoir capacitor can draw current in pulses as the capacitor recharges. The table uses illustrative readings."
editorialNotes: |-
  Schneider Electric documents true and displacement PF, the three-phase display options, and the relationship to current THD under sinusoidal voltage. Texas Instruments describes the pulsed current of capacitor-input rectifiers.

  [Schneider Electric · MicroLogic harmonic measurements, printed p. 41](https://download.se.com/files?p_Doc_Ref=04443728AA) · [PowerLogic PM5300 · Meter displays](https://productinfo.se.com/pm5300/viewer?docidentity=DataDisplayScreens-BA1E249F&extension=xml&lang=en&manualidentity=PowerLogicPM5300series-AABF9A47) · [Texas Instruments · High power factor preregulators](https://e2e.ti.com/cfs-file/__key/communityserver-discussions-components-files/171/2308.Dixon_5F00_HighPF_5F00_slup087.pdf)
---

In Electrical distribution network, type of load causes difference in power dissipated in load against actual power supplied by the source, this is due to resistance, inductance &amp; capacitance components of the load. These components either dissipate energy or store energy while doing the work. Due to this there is a phase shift caused at the load compared to the source, this is called as Power Factor.\
In Today’s world, there many non linear loads added into distribution network, these further distorts the voltage and current of that circuit. With this symptom we need to calculate Power Factor for Fundamental components and all other Harmonic order of components. By measurement and mitigation of these symptoms one can take right decision and improve efficiency of the Network. Power Factor is indicator of quality of design and quality management of electrical assets.\
Following are various Power Factors effective in Electrical Network: Power Factor (PF), Total PF, True PF, Displacement PF. Analysis of these and mitigation based these PF can help increase Efficiency of Network.

## Power Factor (PF):

Power Factor (PF) is the Degree to which voltage &amp; Current to load are out of phase.

A single-phase load draws 1.84 kW from a 230 V supply. Its fundamental current is in phase with the voltage, yet the meter reads 2.30 kVA. The difference is in the shape of the current.

### Which power factor is the meter displaying?

<strong>True power factor</strong> uses the complete measured waveforms. It is active power in kW divided by apparent power in kVA. For a single-phase circuit, apparent power is RMS voltage multiplied by RMS current. In discussions of waveform distortion, <em>total PF</em> often means this same full-waveform measurement. On a three-phase meter, <em>total</em> can also mean an aggregate across phases. Check both the measurement mode and the phase selection.

<strong>Displacement power factor</strong> is the cosine of the phase angle between the fundamental voltage and fundamental current. An in-phase pair gives 1.00. A lead or lag can reduce its magnitude even with perfectly sinusoidal signals. Harmonics can raise the RMS current without changing that fundamental angle.

## Total PF:

Total Power Factor is the difference between total power delivered by utility and the portion of total power which has does useful work.

## True PF:

True Power Factor is the ratio of real power (KW) to apparent power (KVA) including complete harmonic contents.

## Displacement PF:

Displacement power factor is the cosine of angle between fundamental component of Current and voltage, it gives time lag between fundamental components of Voltage and current.\
Power Factor is measure of how effectively load consumes electrical energy to produce effective work. Higher the power factor, more the work produced for given current and voltage. Most Utilities charge (given Incentive/Penalty) consumers for average Power Factor maintained throughout the billing cycle.

### Reconcile the kW, kVA and RMS current

Use the [power-factor curve](#article-figure-1) to relate this example to the current distortion.

In this example a sinusoidal 230 V RMS source supplies a single-phase load. Its current consists of an 8 A RMS fundamental at 50 Hz, in phase with the voltage, and higher harmonics with a combined RMS current of 6 A.

<table>
<caption>Two conditions at the same active power</caption>
<thead>
<tr><th scope="col">Meter quantity</th><th scope="col">Fundamental only</th><th scope="col">With harmonics</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">RMS current</th><td>8 A</td><td>10 A</td>
</tr>
<tr><th scope="row">Active power</th><td>1.84 kW</td><td>1.84 kW</td>
</tr>
<tr><th scope="row">Apparent power</th><td>1.84 kVA</td><td>2.30 kVA</td>
</tr>
<tr><th scope="row">Displacement PF</th><td>1.00</td><td>1.00</td>
</tr>
<tr><th scope="row">True PF</th><td>1.00</td><td>0.80</td>
</tr>
</tbody></table>

For this single-phase sinusoidal supply, the meter reads **1.84 kW, 2.30 kVA, true PF 0.80 and displacement PF 1.00**. Only the in-phase 8 A fundamental supplies active power. The additional 6 A harmonic component raises RMS current to √(8² + 6²) = 10 A and current THD to 6 ÷ 8 = 75%.

## What is Power Factor (PF) ?

Power Factor (PF) is the Degree to which voltage u0026amp; Current to load are out of phase.

## What is Total PF ?

Total Power Factor is the difference between total power delivered by utility and the portion of total power which has does useful work.

## What is True PF ?

True Power Factor is the ratio of real power (KW) to apparent power (KVA) including complete harmonic contents.

## What is Displacement PF ?

Displacement power factor is the cosine of angle between fundamental component of Current and voltage, it gives time lag between fundamental components of Voltage and current.\
Power Factor is measure of how effectively load consumes electrical energy to produce effective work. Higher the power factor, more the work produced for given current and voltage. Most Utilities charge (given Incentive/Penalty) consumers for average Power Factor maintained throughout the billing cycle.

### How does this change the investigation?

If both readings are low and current distortion is small, check the fundamental phase angle and whether the load is inductive or capacitive. If displacement PF is close to unity and true PF is appreciably lower, inspect the current spectrum and voltage waveform at the same point and load. A capacitor chosen solely from the true-PF reading could compensate a fundamental reactive demand that the load does not have.

For the sinusoidal-voltage case, true PF = displacement PF ÷ √(1 + THDi²), with THDi entered as a fraction. With distorted voltage, corresponding voltage and current harmonics can also carry active power. Use measured full-waveform kW and kVA for that case. PF describes electrical loading. To calculate equipment efficiency, measure useful output as well as active input power.
