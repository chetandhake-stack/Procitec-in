---
figures:
  - src: /figures/comparative-tracking-index.jpg
    width: 1008
    height: 672
    alt: "Two electrode tips rest on a polymer specimen with a clear droplet suspended above the gap"
    caption: "AI illustration of the surface examined in a tracking test. The relevant path runs across the specimen between the electrode tips. A change in the material grade or surface finish can affect the result."
editorialNotes: |-
  [IEC 60112:2025 · Tracking indices, including the February 2026 correction](https://webstore.iec.ch/en/publication/79781) · [IEC 60664-1:2020 · Insulation coordination](https://webstore.iec.ch/en/publication/59671) · [IEC 60664-1 · Amendment 1:2025](https://webstore.iec.ch/en/publication/80714) · [Texas Instruments · Material groups, creepage and clearance](https://www.ti.com/lit/an/sdaa268/sdaa268.pdf)
---

A supplier offers a replacement terminal support with identical dimensions and a lower CTI. Check the material group and the surface path between terminals before accepting the substitution.

## What does the test measure?

Tracking is the progressive formation of a conductive path along an insulating surface under electrical stress and contamination. IEC 60112 compares solid materials by applying AC voltage and a specified electrolyte to specimens under controlled conditions. The <strong>comparative tracking index (CTI)</strong> characterises the tested surface. The <strong>proof tracking index (PTI)</strong> checks performance at a specified proof voltage and is used for acceptance or quality control.

IEC’s CTI determination considers five specimens at the 50-drop test condition, tracking failure and persistent flame, as well as the material’s behaviour at 100 drops. The method covers test voltages up to 600 V AC. A data sheet marked CTI 600 therefore gives material-test evidence. It does not establish the service voltage of a connector made from that material.

## CTI is max voltage which material can withstands 50 drops of water contaminated with ammonium chloride etc, without tracking, i.e without formation of conductive path, due to Humidity, Contamination or Electrical stress.

| Material <br>Group | Comparative Tracking Index <br>(CTI) – in Volts |
| --- | :---: |
| Insulating Material <br>group – I | 600V and above |
| Insulating Material <br>group – II | 400V to 599V |
| Insulating Material <br>group – IIIa | 175V to 399V |
| Insulating Material <br>group – IIIb | 100V to 174V |

*Comparative Tracking Index (CTI) – Material group – IEC 60112*

### Which material group applies?

<table>
<caption>CTI groups used in IEC insulation coordination</caption>
<thead>
<tr><th scope="col">Material group</th><th scope="col">CTI range in volts</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">I</th><td>600 or higher</td>
</tr>
<tr><th scope="row">II</th><td>400 up to, but below, 600</td>
</tr>
<tr><th scope="row">IIIa</th><td>175 up to, but below, 400</td>
</tr>
<tr><th scope="row">IIIb</th><td>100 up to, but below, 175</td>
</tr>
</tbody></table>

### Can you substitute a different moulding compound?

For the original support, the compound data give **CTI 400, group II**. The proposed material gives **CTI 375, group IIIa**. Record both supplier compound references, then recheck the measured surface path for group IIIa at the working voltage and pollution degree. Matching the terminal outline cannot establish the replacement’s creepage performance.

<strong>Creepage</strong> follows the surface. <strong>Clearance</strong> is the shortest path through air. A better CTI group may help satisfy a creepage requirement. Clearance calls for a separate check, including the relevant impulse withstand requirement and altitude. Keep the exact material designation and test evidence with the assembly design record. <a href="/lv-internal-arc-protection/after/">See the separate evidence used for an assembly’s internal arc protection</a>.
