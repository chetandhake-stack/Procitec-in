---
figures:
  - src: /figures/ansi-device-numbers.jpg
    width: 1008
    height: 672
    alt: "A panel-mounted digital protection relay beside a feeder drawing with separate 50 and 51 function circles"
    caption: "AI illustration. The two numbers on the drawing can describe elements in the same relay. The drawing legend and relay documentation identify the functions on an actual feeder."
editorialNotes: |-
  [IEEE C37.2-2022 · Device functions and designations](https://standards.ieee.org/ieee/C37.2/6043/) · [GE Vernova · Device numbers and common suffixes](https://www.gevernova.com/electrification/sites/default/files/2025-04/ansi_device_numbers.pdf) · [SEL-751 · Example of a multifunction feeder protection relay](https://selinc.com/products/751/)
---

## ANSI / IEEE C37.2 defines the standard device numbers for Protection provided by Intelligent Electronic Device – IED Protection Relays / microprocessor based controllers / Numeric Relay / Circuit Breaker.

A feeder drawing shows 50 and 51 beside one relay and 52 beside a breaker. Those three numbers describe different jobs. Use the drawing and the event record together to see which function acted.

### Read the function before counting the hardware

On a single-line diagram (SLD), an ANSI device number identifies a power-system function. IEEE C37.2 covers protective elements, switching devices and control functions. An intelligent electronic device (IED) can perform several of them in one enclosure.

In a SLD – single line diagram, ANSI devie code numbers are used to identify protections given by Relay/IED.

### What does 50/51 beside breaker 52 mean?

<table>
<caption>Three identifiers on a feeder drawing</caption>
<thead>
<tr><th scope="col">Code</th><th scope="col">How to read it</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">50</th><td>An instantaneous overcurrent element responds above its pickup without an intentional time delay. The relay and breaker still take time to operate.</td>
</tr>
<tr><th scope="row">51</th><td>An AC time-overcurrent element. For an inverse-time curve, greater current above pickup gives a shorter operating time. The selected curve and settings determine the response.</td>
</tr>
<tr><th scope="row">52</th><td>The AC circuit breaker that interrupts the current when its trip circuit operates.</td>
</tr>
</tbody></table>

On the pump feeder, **51** detected time overcurrent and **52** identifies the AC breaker. To report that 51 actually tripped 52, match the relay operate indication, trip output and breaker position change on the event record. For a suffix such as **32R**, check the drawing legend and the project’s reference direction before interpreting reverse power.

| ANSI <br>Device<br>Number | ANSI <br>Device <br>Description |
| --- | --- |
| ANSI# 1 | Master Element |
| ANSI# 2 | Time Delay Starting or Closing Relay |
| ANSI# 3 | Checking or Interlocking Realy |
| ANSI# 4 | Master Contactor |
| ANSI# 5 | Stopping Device |
| ANSI# 6 | Starting Circuit Breaker |
| ANSI# 7 | Rate of Change Relay |
| ANSI# 8 | Control Power Disconnecting Device |
| ANSI# 9 | Reversing Device |
| ANSI# 10 | Unit Sequence Switch |
| ANSI# 11 | Multifunction Device |
| ANSI# 12 | Overspeed Protection |
| ANSI# 13 | Synchronous-Speed Device |
| ANSI# 14 | Underspeed Device |
| ANSI# 15 | Speed or Frequency Matching Device |
| ANSI# 16 | Communication Networking Device |
| ANSI# 17 | Shunting or Discharge Switch |
| ANSI# 18 | Accelerating or Decelerating Device |
| ANSI# 19 | Motor Starter / Starting-to-Running Transition Contactor |
| ANSI# 20 | Electrically-Operated Valve |
| ANSI# 21 | Distance Relay |
| ANSI# 21G | Ground Distance |
| ANSI# 21P | Phase Distance |
| ANSI# 22 | Equalizer Circuit Breaker |
| ANSI# 23 | Temperature Control Device |
| ANSI# 24 | Volts-per-Hertz Relay / Overfluxing |
| ANSI# 25 | Synchronizing or Synchronism-Check Device |
| ANSI# 26 | Apparatus Thermal Device |
| ANSI# 27 | Undervoltage Relay |
| ANSI# 27P | Phase Undervoltage |
| ANSI# 27TN | Third Harmonic Neutral Undervoltage |
| ANSI# 27X | Auxiliary Undervoltage |
| ANSI# 27AUX | Undervoltage Auxiliary Input |
| ANSI# 28 | Flame Detector |
| ANSI# 29 | Isolating Contactor |
| ANSI# 30 | Annunciator Relay |
| ANSI# 31 | Separate Excitation Device |
| ANSI# 32 | Directional Power Relay |
| ANSI# 32L | Low Forward Power |
| ANSI# 32N | Wattmetric Zero-Sequence Directional |
| ANSI# 32P | Directional Power |
| ANSI# 32R | Reverse Power |
| ANSI# 33 | Position Switch |
| ANSI# 34 | Master Sequence Device |
|  |  |

*ANSI standard Device Numbers and Acronyms*

### How should you read the suffix?

Start with the base function. The GE Vernova reference gives 21 for distance protection, with 21P and 21G for phase and ground distance. It gives 27 for undervoltage and 32 for directional power, with 32R for reverse power. For a directional element, confirm the drawing’s reference direction. For a ground or neutral element, trace which measured or calculated quantity feeds it. Check the project legend and the manual for the precise suffix used.

For protection fed by a current transformer (CT), the CT ratio and accuracy also affect how the relay sees primary current. <a href="/ct-accuracy/after/">Read the guide to CT accuracy classes</a>.

<details>
<summary>Quick lookup for the archived numbers 1–34</summary>
<ul>
<li><strong>1–6 · Starting and stopping.</strong> 1 initiates a master control action, 2 delays a start or closure, 3 checks an interlock, 4 is the main contactor, 5 initiates stopping and 6 identifies a starting breaker.</li>
<li><strong>7–11 · Control functions.</strong> 7 responds to rate of change, 8 disconnects control power, 9 reverses operation, 10 selects unit sequence and 11 identifies a device performing multiple functions.</li>
<li><strong>12–16 · Speed and communications.</strong> 12 detects overspeed, 13 recognises synchronous speed, 14 detects underspeed, 15 matches speed or frequency and 16 identifies network communications equipment.</li>
<li><strong>17–20 · Switching and actuation.</strong> 17 switches a shunt or discharge path, 18 controls acceleration or deceleration, 19 transfers a motor from starting to running connections and 20 operates a valve electrically.</li>
<li><strong>21–27 · Measurement and supervision.</strong> 21 measures apparent impedance for distance protection, 22 identifies an equalising breaker, 23 controls temperature, 24 supervises volts per hertz, 25 synchronises or checks synchronism, 26 responds to apparatus temperature and 27 detects low voltage.</li>
<li><strong>28–34 · Indication and sequence.</strong> 28 detects flame, 29 isolates by contactor, 30 annunciates, 31 provides separate excitation, 32 responds to power direction, 33 detects position and 34 controls a master sequence.</li>
</ul></details>
