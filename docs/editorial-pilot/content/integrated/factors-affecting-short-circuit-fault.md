---
figures:
  - src: /figures/short-circuit-current-factors.jpg
    width: 1008
    height: 672
    alt: "Enclosed busduct connects a transformer housing to an adjacent lineup of low-voltage feeder cubicles"
    caption: "AI illustration. A fault at the transformer terminals and one at the far end of an outgoing feeder see different impedances. Name the location before quoting a current."
editorialNotes: |-
  [IEC 60909-0:2026 · Short-circuit currents in three-phase AC systems](https://webstore.iec.ch/en/publication/68454) · [Schneider Electric · Transformer-terminal approximation](https://www.electrical-installation.org/enwiki/Short-circuit_current_at_the_secondary_terminals_of_a_MV/LV_distribution_transformer) · [Schneider Electric · Fault-path impedance and motors](https://www.electrical-installation.org/enwiki/3-phase_short-circuit_current_(Isc)_at_any_point_within_a_LV_installation) · [Schneider Electric · Minimum short-circuit current](https://www.electrical-installation.org/enwiki/Calculation_of_minimum_levels_of_short-circuit_current)
---

## What is Short Circuit ?

Short Circuit is a fault which allows the current to flow through its unintended path with very low impedance, which results into excessive current flow through the path.

A transformer calculation gives 23.1 kA at its secondary terminals. What changes when the utility gives you its actual fault level, or the point of interest moves down a feeder?

### Which point in the network are you studying?

Prospective short-circuit current is the current the system could supply at a specified fault location and under specified conditions. For a balanced three-phase fault, a first estimate uses the line-to-line voltage divided by √3 times the magnitude of the equivalent per-phase impedance seen from that point. A single line-to-earth fault needs a different model that accounts for the earthing arrangement and return path.

## On what factors Short Circuit depends ?

a) Supply Source capacity, eg, Transformer, Generator\
b) Supply Source Impedance\
c) Fault Impedance\
d) Distance of Fault from Source to determine loop impedance.\
e) Motor Contribution

## Short Circuit Fault Considerations

Common Assumption is there is Infinite source to Transformer and the only Impedance limiting the fault current is Transformer Impedance.

## Short Circuit Fault of Transformer, Rule of Thumb

### Where does the 16-times estimate come from?

Take a 1,000 kVA, 400 V three-phase transformer with 6.25% short-circuit impedance. The first case is a bolted three-phase fault at the LV terminals with a single stiff supply at nominal voltage. The rated secondary current is 1,000,000 ÷ (√3 × 400) ≈ 1,443 A. At those terminals, 100 ÷ 6.25 = 16, so the estimated symmetrical RMS current is <strong>23.1 kA</strong>.

<table>
<caption>Same transformer, nominal voltage and fault location</caption>
<thead>
<tr><th scope="col">Upstream supply</th><th scope="col">Equivalent impedance at 400 V</th><th scope="col">Estimated RMS current</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Infinite-source approximation</th><td>Transformer alone, 10.00 mΩ</td><td>23.1 kA</td>
</tr>
<tr><th scope="row">250 MVA utility fault level</th><td>Transformer 10.00 mΩ plus source 0.64 mΩ</td><td>21.7 kA</td>
</tr>
</tbody></table>

At the transformer terminals the stiff-source estimate uses only the transformer impedance. A 250 MVA utility adds **0.64 mΩ** referred to 400 V, giving about **21.7 kA** at the same terminals. For a fault at the outgoing feeder end, include the feeder impedance as well.

For Tranfo 1000KVA to 2500KVA with 6.25% Impedance, Short Circuit Fault is 16 times of full load current.

## What is Motor Contribution in Short Circuit Fault ?

Motor contribution is the Current feed back by Motor into System during short Circuit condition. Due to Rotor innirtia, it keeps on running for sum time, even if there is a deep in supply voltage, and now motor becomes soruce and feeds back in to network. This Amount of Current is dependent on the Motor Impedance. Duration of this condition is normally up to 4 to 5 Cycles.

## What are very conservative assumption to calculate Short Circuit Fault in System ?

To calculate highest value of Short Circuit Fault at the main PCC Level, If we consider Infinite utility source to Transformer primary Plus 4 times Full load current of Motor as Motor Contribution to short Circuit fault, this will be highest possible Short Circuit Current that system will be able to feed for a Short Circuit Fault at any point in the electrical network.

### What changes between the main board and a feeder?

<ul>
<li><strong>Source configuration.</strong> Parallel transformers, a closed bus tie or a generator can change the available current. Record the operating configuration and use the source characteristics for the time of interest.</li>
<li><strong>Fault path.</strong> Cable length, conductor section, temperature, busduct and the fault itself affect impedance. Trace all supply and return paths for the fault type under study.</li>
<li><strong>Running motors.</strong> A rotating induction motor can briefly feed current into a fault. Its contribution changes with time and depends on its characteristics and electrical distance. A fixed multiple of aggregate motor full-load current cannot establish the maximum at every point.</li>
</ul>

Use maximum prospective current to check equipment duties, distinguishing RMS breaking duty from peak making and withstand duties. Also evaluate minimum fault current in the weakest supply configuration to check protective-device operation. Neither tabulated value above establishes arc-flash incident energy. <a href="/arc-flash-assessment/after/">See how the operating scenario enters an arc-flash assessment</a>.
