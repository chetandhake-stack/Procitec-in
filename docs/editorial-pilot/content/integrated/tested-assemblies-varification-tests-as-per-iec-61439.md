---
figures:
  - src: /figures/assembly-verification-matrix.jpg
    width: 1008
    height: 672
    alt: "A switchboard door fitted with an inspection window next to a solid door and an engineering drawing"
    caption: "AI illustration. A window introduces a new opening, seal and mounting interface. The design record should identify the door configuration it covers."
editorialNotes: |-
  - [IEC 61439-1:2020 · General rules](https://webstore.iec.ch/en/publication/32338) and [IEC 61439-2:2020 · Power switchgear and controlgear assemblies](https://webstore.iec.ch/en/publication/30043)

  - [ABB · 2020 design verification matrix and worked training examples](https://library.e.abb.com/public/278516e3bd514747973d1ceeb505524b/Low%20Voltage%20Switchgear%20and%20IEC61439_Presentation.pdf)

  - [Schneider Electric · Design and routine verification responsibilities](https://www.electrical-installation.org/enwiki/Distribution_switchboards)
---

A viewing window replaces part of a solid switchboard door. Trace the change from the specification to the design evidence and the record for the individual board.

## Read each row against the edition specified for the board

The archived matrix uses the headings “calculation” and “design-rules”. For a power switchgear assembly specified to IEC 61439-1:2020 and IEC 61439-2:2020, start with the characteristic and its clause. Table D.1 of Part 1 identifies three possible routes across the standard: testing, comparison with a reference design and assessment. Each row permits specific routes, and the clause gives the conditions for using them.

<table>
<caption>Selected design checks from IEC 61439-1:2020, Table D.1</caption>
<thead>
<tr><th scope="col">Characteristic</th><th scope="col">Available route</th><th scope="col">Evidence to identify</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Enclosure IP, 10.3</th><td>Test or assessment</td><td>Record covering the fitted window, seals and orientation for the required IP code.</td>
</tr>
<tr><th scope="row">Clearances and creepage, 10.4</th><td>Test</td><td>Verification of the air and surface paths using the methods specified in the clause. Check each characteristic separately.</td>
</tr>
<tr><th scope="row">External conductor terminals, 10.8</th><td>Assessment</td><td>Terminal selection and arrangement against conductor sizes, material and connection requirements.</td>
</tr>
<tr><th scope="row">Temperature rise, 10.10</th><td>Test, comparison or assessment</td><td>Identify the applicable method and show that its conditions cover the proposed configuration.</td>
</tr>
</tbody></table>

The original row for 10.4 shows three “Yes” entries. The 2020 matrix lists testing for clearances and creepage. Here “test” includes the dimensional checks required by the clause. A drawing calculation alone does not verify the installed spacing.

| Srl | Design <br>Verification<br>Characteristic | IEC 61439 <br>Clause | Verification by <br>TESTING | Verification <br>by<br>CALCULATION | <strong>Verification by</strong> <br>DESIGN-RULES |
| --- | --- | --- | --- | --- | --- |
|  | **Construction** |  |  |  |  |
| 1 | Strength of materials and parts | 10.2 |  |  |  |
|  | Resistance to corrosion | 10.2.2 | Yes | No | No |
|  | Properties of insulating materials | 10.2.3 |  |  |  |
|  | Thermal stability | 10.2.3.1 | Yes | No | No |
|  | Resistance of insulating materials to normal heat | 10.2.3.2 | Yes | No | No |
|  | Resistance to abnormal heat and fire due to internal electric<br>effects | 10.2.3.3 | Yes | No | No |
|  | Resistance to ultra-violet (UV) radiation | 10.2.4 | Yes | No | No |
|  | Lifting | 10.2.5 | Yes | No | No |
|  | Mechanical impact | 10.2.6 | Yes | No | NO |
|  | Marking | 10.2.7 | Yes | No | No |
| 2 | Protection category of enclosures | 10.3 | Yes | No | Yes |
| 3 | Clearances and Creepage distances | 10.4 | Yes | Yes | Yes |
| 4 | Protection against electric shock and integrity of protective circuits | 10.5 |  |  |  |
|  | Effective continuity between the exposed conductive parts of the ASSEMBLY and the protective circuit | 10.5.2 | Yes | No | No |
|  | Effectiveness of the assembly for external faults | 10.5.3 | Yes | Yes | Yes |
| 5 | Incorporation of switching devices and components | 10.6 | No | No | Yes |
| 6 | Internal electrical circuits and connections | 10.7 | No | No | Yes |
| 7 | Terminals for external conductors | 10.8 |  |  | Y |
|  | **Performance** |  |  |  |  |
| 8 | Dielectric properties | 10.9 |  |  |  |
|  | Power-frequency withstand voltage | 10.9.2 | Yes | No | No |
|  | Impulse withstand voltage | 10.9.3 | Yes | No | Yes |
| 9 | Temperature-rise limits | 10.10 | Yes | Yes | Yes |
| 10 | Short-circuit withstand strength | 10.11 | Yes | Yes | Yes |
| 11 | Electromagnetic compatibility (EMC) | 10.12 | Yes | No | Yes |
| 12 | Mechanical operation | 10.13 | Yes | No | No |

*Tested Assemblies Varification Tests as per IEC61439*

## Follow a door change through the handover pack

<ol>
<li><strong>Identify the change.</strong> The purchase specification calls for IP55. The design file shows a solid door, while the delivered board has a viewing window. Record the drawing revision, window kit and gasket arrangement.</li>
<li><strong>Resolve the design evidence.</strong> Ask the original manufacturer which test or permitted assessment supports IP55 for the modified enclosure. A component marking alone leaves the assembled interface unverified. Consider other affected characteristics, such as impact resistance where specified.</li>
<li><strong>Close the record for the individual assembly.</strong> Once design coverage is established, the assembly manufacturer checks the supplied unit against the verified configuration and completes its routine verification. Link the board identifier, drawing and results in the handover file.</li>
</ol>

For the **degree-of-protection** row, the design record describes a solid IP55 door. The delivered door includes a window. Identify the window, seal, mounting arrangement and revised drawing. Record the applicable edition and supporting verification for that construction against the same row before closing the change.
