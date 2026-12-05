---
figures:
  - src: /figures/lightning-and-surge-protection.jpg
    width: 1008
    height: 672
    alt: "Modular low-voltage surge protective device in the foreground and a rooftop air terminal visible through the window"
    caption: "AI illustration. The roof terminal belongs to the building’s lightning protection system. The panel device limits transient voltage between the conductors connected to it."
editorialNotes: |-
  [IEC 62305-3 · Physical lightning protection](https://webstore.iec.ch/en/publication/33680) · [IEC 60099-4 · AC metal-oxide arresters](https://webstore.iec.ch/en/publication/735) · [IEC 61643-11:2025 · Low-voltage AC SPDs](https://webstore.iec.ch/en/publication/65314) · [Schneider Electric · SPD types and waveforms](https://www.electrical-installation.org/enwiki/The_Surge_Protection_Device_%28SPD%29) · [Schneider Electric · Connection length and installed protection level](https://www.electrical-installation.org/enwiki/Connection_of_Surge_Protection_Device)
---

## What is Lightning ?

Lightning is electrostatic discharge during which electrically charged regions in the atmosphere and ground temporarily equalize/neutralize, causing the instantaneous release of energy.

During the Thunderstorm, Clouds are charged like giant capacitors, where upper side of Cloud is positive charged and bottom side is negative charged.\
As the Strength of Electric Field in the clouds increases during thunderstorm, negative charge at the bottom of the clouds pushes earth surface electrons in the deep bottom in the earth hence earth surface acquire strong positive charge.

Now, strong electric field in the thunder storm region pushes break down of air, that is ionization of Air happens – Plasma is created, which forms conductive path between clouds and earth surface and allow current flow to neutralize the charge separation.

Lightning energy is in Giga Joules.

A plant has a rooftop air terminal, yet its control electronics still see damaging transients. Follow the incoming service to the low-voltage panel and check the voltage the installed surge protector lets through.

### Trace the path from roof to control cabinet

Lightning is an electrical discharge between charged regions in the atmosphere or between cloud and ground. A strike can drive current into the structure or incoming services. Its changing electromagnetic field can also induce a transient in wiring. Switching an inductive load is another source of transients inside a plant.

<table>
<thead>
<tr><th scope="col">Equipment</th><th scope="col">Protection it provides</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">External lightning protection system</th><td>Air terminals intercept strikes. Down conductors and earth terminations provide a path for lightning current. Bonding and separation are part of the design.</td>
</tr>
<tr><th scope="row">Surge arrester on the supply network</th><td>IEC 60099-4 covers gapless metal-oxide arresters on AC systems above 1 kV. These devices limit voltage at equipment such as transformer terminals.</td>
</tr>
<tr><th scope="row">Low-voltage AC surge protective device (SPD)</th><td>IEC 61643-11 covers devices on AC circuits up to and including 1,000 V RMS. A nonlinear element limits transient voltage and diverts surge current between the connected conductors. The path depends on the protection mode and earthing system.</td>
</tr>
</tbody></table>

*Equipment for lightning protection and surge limitation*

## What are common causes of Voltage Surge ?

Thunderstorm Lightning.\
Switching of high Inductive loads.

## What is the purpose of Surge Arrester ?

The purpose of surge arrester is to protect equipment from high DV/DT peak instantaneous Voltage surge, which is more than Uimp Impulse withstand voltage of the equipment.

The purpose of a surge arrester is to protect insulation/components from high DV/DT that peak at instantaneous values that are in excess of the breakdown of the insulation or component.

### Choose the SPD for its position and duty

Where lightning current can enter the installation, assess a <strong>Type 1</strong> or combined Type 1+2 device at the origin. Type 1 uses the 10/350 µs impulse-current test. <strong>Type 2</strong> devices address induced and switching surges and use an 8/20 µs current waveform. <strong>Type 3</strong> devices provide coordinated protection close to sensitive equipment and use a combination-wave test.

Record the earthing arrangement and protection modes, maximum continuous operating voltage Uc, voltage protection level Up, discharge-current rating and required backup protection. Coordinate stages using the manufacturer’s data. Check the resulting voltage at the equipment against its <a href="/insulation-coordination/after/">rated impulse withstand</a>.

## Difference between Lightning Arrester and Surge Protection Devices SPD/TVSS ?

Lightning Arrester u003e 1000 V AC Operating Voltage Ue.

Surge Protection Devices SPD u003c 1000 V AC Operating Voltage Ue.

## How Lightning Arrester work ?

Lightning arrester diverts Lightning surge to ground without impacting on supplies of power frequency voltages.\
Lightning arrester does not absorb the lightning, nor it stops lightning. It limits the Voltage produced by lightning and diverts the lightning current to the ground. It protects the equipments in parallel to the Arrester.\
Lightning arrester has MOV-metal oxide veristor like material, which acts as insulator for normal operating voltage however it acts as conductor for lightning higher voltages.

## What is Difference between Lightning Protection and Surge Protection ?

Lightning Protection system, Protects from direct lightning strike on the building or on the transmission lines.\
Surge Protection system, Protects electrical Network and electrical Equipment from surges

### Why can lead length matter as much as the device rating?

The example SPD declares **Uₚ = 1.5 kV**. Under Schneider Electric’s illustrative **8 kA, 8/20 µs** surge, the connection path adds about 1 kV per metre. At the **protected equipment terminals**, 0.5 m gives an estimated **2.0 kV** and 1 m gives **2.5 kV**. Use the total relevant connection path and the actual device and installation data.
