---
figures:
  - src: /figures/internal-arc-terminology.jpg
    width: 1008
    height: 672
    alt: "Closed switchboard cubicles with latched doors and a roof-mounted exhaust duct in a laboratory aisle"
    caption: "AI illustration. The doors, covers, exhaust arrangement and side facing the aisle are features to match against the tested configuration."
metaDescription: "Interpret an assembly’s internal-arc test report using its stated current, test duration, accessible sides and protected zones."
editorialNotes: |-
  - [IEC TR 61641:2014 · Historical terminology and replacement status](https://webstore.iec.ch/en/publication/5680)

  - [IEC TS 61641:2026 · Assembly and zone protection](https://webstore.iec.ch/en/publication/83393)

  - [IEC TS 61641:2026 preview · Current and time quantities in clause 3.8](https://cdn.standards.iteh.ai/sist-preview/iec/iec-ts-61641-2026/e9e5d750893f41ff86173d818cde15d9/iec-ts-61641-2026.pdf)

  - [OSHA · Arc-flash and shock boundaries](https://www.osha.gov/sites/default/files/publications/OSHA4474.pdf)
---

A switchboard report names a current, a duration and an accessible side. Find what those entries establish about the assembly and what a worker exposure assessment still needs.

## Start with the edition and the part of the board assessed

The vocabulary has changed since the original glossary was published. The 2014 technical report used <em>arc ignition protected zone</em> for the concept earlier called an <em>arc free zone</em>. IEC TS 61641:2026 assesses an assembly or defined zones and distinguishes passive protection, active mitigation and protection against ignition. For a quotation that says “arc proof”, ask for the edition, named zones, accessible sides and installation conditions in the supporting report.

| Terms | Term Description |
| --- | --- |
| Arc | Short-circuit inside the ASSEMBLY, resulting in a free burning arc within an ASSEMBLY. |
| Arc Free Zone | Zone within the ASSEMBLY where it is not possible to apply an ignition wire without <br>destroying the insulation on the conductors. |
| Arc Proof Zone | Zone where an ignition wire can be applied and fulfilling all relevant criteria for <br>the assessment of the test. |
| Arc Proof<br>ASSEMBLY | Assembly consisting of arc free zones and/or arc proof zones. |
| Ip Arc | Permissible current under arcing conditions |
| t Arc | Permissible ac duration |
| Ipc Arc | Permissible conditional short circuit current under arcing conditions |
| Personal<br>Protection | Ability of ASSEMBLY to provide Personal protection there by limiting risk of personal injury, <br>which may be caused due to mechnical and thermal effects of Internal Arcing fault of ASSEMBLY. |
| 1st condition <br>for personal<br>Protection | Personal Protection due to Arcing fault inside ASSEMBLY, <br>applies when doors and covers are closed and correctly secured. |
| ASSEMBLY<br>Protection | ASSEMBLY Protection from Arcing fault is ability of Assembly to limit effects of Internal Arcing fault <br>to the zone/Compartment where the Arc fault began, there by ensuring protection to other <br>healthy Assembly zones. |
| Incident Energy <br>Arc Flash Energy | The amount of thermal energy impressed on a surface, at certain distance from the source, <br>generated during an electrical arc event |
| Arc Flash <br>boundary | The distance from the source of the arc flash blast where the incident energy equals 1.2 cal/cm2 |

*Terms used in Internal Arc Flash in context for ASSEMBLIES*

## Which current and which duration?

<table>
<caption>Four quantities to distinguish on a 2026 report</caption>
<thead>
<tr><th scope="col">Symbol</th><th scope="col">How to read it</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">I<sub>cp arc</sub></th><td>The prospective fault-current level associated with the assembly’s verified performance under the specified arcing conditions.</td>
</tr>
<tr><th scope="row">I<sub>arc</sub></th><td>The current that actually flowed through the arc, averaged over its burning time on the basis specified for AC or DC.</td>
</tr>
<tr><th scope="row">t<sub>cp arc</sub></th><td>The interval for which the test supply is applied at the stated prospective current.</td>
</tr>
<tr><th scope="row">t<sub>b</sub></th><td>The accumulated time the arc burns. For a multiphase test, the burning time is reported by phase.</td>
</tr>
</tbody></table>

Consider a supplier submission listing 50 kA prospective current and 300 ms supply duration. Those two entries describe the test duty. To establish actual arcing current and burning time, read the measured results. If a declaration depends on a particular protective device, check its identity and settings against the installation.

## Does a front-access claim cover work at the rear?

The example report covers **front access with doors closed and secured**. The proposed layout has a rear maintenance aisle. The rear is outside the stated evidence. Record that mismatch on the layout and resolve rear access with the manufacturer before accepting the claim. An open-cover task also needs its own assessment.

The 1.2 cal/cm² entry in the archived glossary is a <strong>thermal incident-energy criterion</strong> for an arc-flash boundary. Blast pressure has different units. Establish worker exposure using the task, working distance, equipment configuration and clearing behaviour. A current and time pair on a switchboard report cannot yield that boundary by itself.
