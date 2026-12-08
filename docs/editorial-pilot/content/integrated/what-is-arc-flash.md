---
figures:
  - src: /figures/arc-flash.jpg
    width: 1008
    height: 672
    alt: "Bright arc spanning the air gap between two separated copper conductor tips"
    caption: "AI illustration of a conducting path through gas. The gap and the light make the path visible. The image gives no measure of the current or the heat reaching a worker."
metaDescription: "Learn how an electrical arc releases heat and light, how arcing and bolted faults differ, and why fault duration matters to incident energy."
editorialNotes: |-
  [OSHA · Protecting employees from electric-arc flash hazards](https://www.osha.gov/sites/default/files/publications/OSHA4472.pdf) · [IEEE 1584-2018 · Arc-flash hazard calculations](https://standards.ieee.org/ieee/1584/5802/) · [Schneider Electric · Selectivity categories and current limitation](https://www.electrical-installation.org/enwiki/Other_characteristics_of_a_circuit-breaker) · [Schneider Electric · Reading current-limitation curves](https://www.se.com/sa/en/faqs/FA228045/)
---

## Arc Flash is light and heat produced as a result of Arc Fault, due to low impedance path, which causes electrical explosion or discharge.

A short-circuit study gives the available fault current in kiloamperes. To understand the burns an arc could cause at a switchboard, the engineer also needs to know how the arc conducts, how long it lasts and where the worker is positioned.

### How can an arc burn someone without contact?

An electrical arc carries current through ionised gas across a gap. An arc flash is the release of energy from that arc, including intense light and heat. A nearby worker can receive a burn without touching a conductor. Electric shock is a separate hazard involving current through the body. The same incident can also produce a pressure wave and eject hot material.

## What is Arc Flash ?

Arc Flash is light and heat produced as a result of Arc Fault, due to low impedance path, which causes electrical explosion or discharge.

As per NFPA 70E, arc flash is a “dangerous condition associated with the release of energy caused by an electrical arc.” It is measured in terms of arc flash incident energy (AFIE), which is used to determine the level of personal protection equipment (PPE), and in terms of an arc flash protection boundary.

## What is Arcing Fault ?

Arcing faults occur when electrical clearance is compromised.\
Causes of Clearance reduction/Compromise can be:\
Insulation Deterioration\
Screwdriver/conductor/wrenc fall/drop\
Inshort conducting path is temperory/accidental.

## What is Bolted Fault ?

Bolted faults are caused due to mistakes done during installation or maintenance. In this case by mistake opposite phases or phase-to-ground are connected together (bolted). Switchgear upstream of the fault opens to protect the system, While doing so Arcing occurs inside the protection device as contacts inside Switchgear opens.

### Why does the study distinguish two fault currents?

<ul>
<li><strong>Available bolted fault current (kA).</strong> A bolted fault is a connection of negligible impedance between the faulted points.</li>
<li><strong>Arcing current (kA).</strong> An arc introduces impedance. For the same supply and fault location, the current through that path can be lower. The engineer checks how the protective device responds at the estimated arcing current.</li>
<li><strong>Incident energy (cal/cm²).</strong> This is the thermal energy reaching a unit area at a specified working distance. The calculation also accounts for arc duration and equipment geometry. An available fault current on a drawing cannot by itself give this exposure.</li>
</ul>

## What are Arc Energy Release dependency ?

The amount of energy released during an arcing fault is a function of the available fault current (Fault Feeding Capacity of Trafo/DG) at the point in the system reduced by the dynamic impedance of the arc and the time the arc persists.

### Can a lower fault current still mean a serious burn hazard?

Use **bolted-fault current** to characterise the available short-circuit current at the feeder. Use the **calculated arcing current** to read the protective device’s clearing characteristic for the exposure study. If the arcing current falls below instantaneous pickup, use the longer clearing time from the applicable part of the curve.

An IEC 60947-2 <strong>Category A</strong> designation describes the breaker’s selectivity characteristics. To establish current-limiting performance, check the manufacturer’s peak let-through current and energy curves for the exact device and fault level. The let-through quantity I²t is expressed in A²s. A worker’s thermal exposure is a separate calculation.

<a href="/arc-flash-duration/after/">See how a protection record distinguishes a trip command from the end of an arc</a>.

## Circuit Breakers choice : Category A or B

In Order to limit the avaibale fault current, current limiting breakers are better equped to limit Arc Flash Energy.\
The Current Limiting Circuit Breakers limit the let-through current and Arc Flash incident energy.\
Category A Breakers are Current Limiting.
