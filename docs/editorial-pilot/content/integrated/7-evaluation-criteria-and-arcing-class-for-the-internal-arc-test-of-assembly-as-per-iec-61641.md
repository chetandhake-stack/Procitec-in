---
figures:
  - src: /figures/iec-61641-arc-test.jpg
    width: 1008
    height: 672
    alt: "Separate black cotton indicators on a metal grid in front of closed switchgear in a test hall"
    caption: "AI illustration of the cotton indicators used to assess thermal effects on an accessible side. Their position in a laboratory test does not establish a worker’s arc-flash boundary."
editorialNotes: |-
  IEC identifies the editions and the change in scope. Section 4.1 of the 2014 report defines the historical classes. EAE’s technical guide summarises the seven evaluation criteria. Use the applicable edition and the manufacturer’s report for a contractual acceptance decision.

  [IEC TR 61641:2014 · Historical report](https://webstore.iec.ch/en/publication/5680) · [IEC · 2014 sample, section 4.1](https://cdn.standards.iteh.ai/samples/20878/7b33d13411fa4be6a5afa2ddbe04dcc9/IEC-TR-61641-2014.pdf) · [EAE · Internal arc criteria, printed p. 9](https://eaegermany.com/storage/downloads/01J7JY135TD0Y6R1BD6FTQ5M33.pdf) · [IEC TS 61641:2026 · Scope and revisions](https://webstore.iec.ch/en/publication/83393) · [Eaton · 2026 zone C, D and E comparison](https://www.eaton.com/tr/en-gb/products/electrical-circuit-protection/arc-flash-reduction-maintenance-system/active-arc-mitigation.html)
---

A switchboard supplier presents a Class B test report. Can the plant count on the next feeder after a fault? Start with the edition, the compartment covered by the test and the criteria the assembly met.

## Which edition does the test report cite?

Read the archived criteria and the A, B, C and I class descriptions below as **IEC TR 61641:2014** terminology. For a report to **IEC TS 61641:2026**, identify the assessed arcing class zone and the protection claimed for it. A class letter carried over from the old table cannot establish the coverage of the new report.

| Criteria | Evaluation Criteria Term Description | Arcing<br>Class<br>A | Arcing<br>Class<br>B | Arcing<br>Class<br>C |
| :---: | --- | :---: | :---: | :---: |
|  | **Criteria to assess personal protection from ASSEMBLY under Arc Fault :** |  |  |  |
| 1 | Correctly secured doors &amp; covers of ASSEMBLY. | A | B | C |
| 2 | Any Parts of the ASSEMBLY, which may cause a hazard, do not fly off. Parts less than 90 gram wight are allowed to flyoff. | A | B | C |
| 3 | The Arc does not cause holes to develop in the external parts of the ASSEMBLY bellow 2 meters on the accessible side of ASSEMBLY. | A | B | C |
| 4 | The indicators – Cotton Grid, placed vertically at a distance not more than 1 feet, do not ignite. | A | B | C |
| 5 | The protective circuit for ASSEMBLY to remain effective, as per IEC61439 -1 &amp; 2. | A | B | C |
|  | **Criteria to assess ASSEMBLY protection from internal Arc fault :** |  |  |  |
| 6 | The ASSEMBLY to be capable of confining the arc to the defined area where it was ignited, and there is no propagation of the arc to other areas within the ASSEMBLY. |  | B | C |
| 7 | After clearing of the fault or after isolation or disassembly of the affected functional units in the affected area, emergency operation of the remaining ASSEMBLY should be possible. |  |  | C |
|  |  |  |  |  |

*7 Evaluation criteria for the internal arc test results*

## What did the seven 2014 criteria assess?

<ol>
<li><strong>Doors and covers.</strong> Secured closures must stay in place. Even after deformation the enclosure must still provide at least IP1X protection.</li>
<li><strong>Ejected parts.</strong> The assembly fails this criterion if a part heavier than 60 g is ejected, except where a dislodged part falls between the assembly and the indicators.</li>
<li><strong>Burn-through.</strong> Check the declared accessible sides for holes burned through the enclosure below a height of 2 m.</li>
<li><strong>Thermal effects outside.</strong> Assess whether the prescribed cotton indicators ignite. The applicable access conditions determine the test arrangement.</li>
<li><strong>Protective circuit.</strong> Check that the protective circuit serving accessible enclosure parts still performs its function.</li>
<li><strong>Confinement.</strong> Establish whether the arc stayed within the area defined for the test or propagated to another part of the assembly.</li>
<li><strong>Limited operation afterwards.</strong> Assess whether the remaining assembly can support emergency operation once the fault is cleared and the affected units are isolated or removed as necessary. This includes a dielectric check.</li>
</ol>

The following A, B, C and I class table uses **IEC TR 61641:2014**. Read the class together with the protection criteria and the sides accessible during that test.

| Arcing Class | Arcing Class Description |
| --- | --- |
| Arcing<br>Class A | personnel protection.<br>(Criteria 1 to 5) |
| Arcing<br>Class B | personnel protection plus arcing restricted to a defined area within the assembly.<br>(Criteria 1 to 6) |
| Arcing<br>Class C | personnel protection plus arcing restricted to a defined area within the assembly. <br>Limited operation after the fault is possible. (Criteria 1 to 7) |
| Arcing<br>Class I | Assembly providing protection by means of arc ignition protected zones. |

*Classification of ASSEMBLY according to internal arc tests*

## What did a 2014 class claim cover?

<table>
<caption>Reading a class on a report to IEC TR 61641:2014</caption>
<thead>
<tr><th scope="col">Class</th><th scope="col">Claim to look for in the report</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">A</th><td>Criteria 1–5 address effects on people at the declared accessible sides.</td>
</tr>
<tr><th scope="row">B</th><td>Criteria 1–6 also establish confinement to the defined area.</td>
</tr>
<tr><th scope="row">C</th><td>Criteria 1–7 add evidence for limited operation of the remaining assembly.</td>
</tr>
<tr><th scope="row">I</th><td>Protection relies on arc-ignition-protected zones throughout the assembly. This is a distinct design claim. Classes A, B and C can also incorporate such zones.</td>
</tr>
</tbody></table>

## What changes on a 2026 report?

Look for the manufacturer’s <strong>arcing class zone</strong>. It can cover a single defined space or the entire assembly. The 2026 specification distinguishes standard and enhanced assembly protection. Its new D and E zones address enhanced protection with an internal arc-fault mitigation system. Zone D includes verification for normal operation after the test fault. Zone E also addresses unintended operation of the mitigation system. Tables 102 and 103 of the specification connect each zone to the protection level and assessment required.

## Could an adjacent feeder return to service?

A supplier offers a 2014 Class B report for a feeder compartment. It gives evidence about containment under the reported conditions. It does not establish criterion 7 for an adjacent feeder. If continuity matters, ask which functional units the evidence covers and what inspection, isolation and verification the manufacturer requires after a fault. Re-energisation after an actual event needs a decision based on the damaged assembly.

For a new purchase, match the report to the offered construction, specified edition, declared zones and accessible sides. Compare the test voltage, prospective current, duration and installation arrangement with the project specification. An older class letter alone cannot establish a 2026 protection claim. <a href="/lv-internal-arc-protection/after/">Review the assembly-level protection claim</a>.
