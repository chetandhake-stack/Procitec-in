---
figures:
  - src: /figures/assembly-temperature-rise.jpg
    width: 1008
    height: 672
    alt: "Closed switchboard in a test bay with thermocouple leads routed to a data logger and a separate ambient sensor"
    caption: "AI illustration. Internal measurement points and the surrounding air are logged separately. The report should identify each sensor, its position and the corresponding current."
editorialNotes: |-
  The example uses a hypothetical manufacturer’s 60 K limit. For an actual design, use the component instructions, applicable product part, and the conditions and notes to table 6 and clause 10.10 of IEC 61439-1.

  [IEC 61439-1:2020 · General rules](https://webstore.iec.ch/en/publication/32338) · [IEC 61439-2:2020 · Power assemblies](https://webstore.iec.ch/en/publication/30043) · [ABB · Assembly temperature-rise limits and terminal examples, section 7](https://library.e.abb.com/public/851c5f31e1c142e89adc271788b45bbb/1SDC007110G0203.pdf) · [IEC TR 60890:2022 · Calculation method and scope](https://webstore.iec.ch/en/publication/66007)
---

## Before you start

## To Verify Temperature Rise of Assembly, following are the ways, as per IEC 61439 :

- Testing with Current
- Derivation from Tested design
- Calculation

Here we will see, Testing with Current :

A breaker terminal reaches 94 °C in a test bay at 31 °C. Whether it passes depends on what is connected there and the limit the component manufacturer permits.

### Which assembly and service conditions does the evidence cover?

Temperature-rise verification establishes whether a low-voltage assembly stays within the applicable thermal limits at its declared loading. Identify the assembly type, circuit and group rated currents, simultaneous loading, enclosure, partitions, ventilation and external connections. IEC 61439-1 gives the general rules. Use it with the relevant assembly part, such as IEC 61439-2 for a power switchgear and controlgear assembly.

<table>
<caption>Three verification routes to check in the design file</caption>
<thead>
<tr><th scope="col">Route</th><th scope="col">Evidence to request</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Test with current</th><td>The representative arrangement, actual simultaneous circuit currents, conductor sizes, sensor positions, ambient references and temperature record to stabilisation.</td>
</tr>
<tr><th scope="row">Comparison with a tested reference design</th><td>The reference test and a documented comparison showing the variant meets the applicable derivation criteria. Examine device losses, conductor arrangement, ventilation and enclosure changes.</td>
</tr>
<tr><th scope="row">Assessment by calculation</th><td>The permitted method, its scope and input losses. IEC TR 60890 estimates air temperature rise within its stated conditions. Critical component and connection limits still need to be addressed.</td>
</tr>
</tbody></table>

## Steps

1. **Select the Arrangement as in normal use**

   The Test shall be done on Switchgear and Panel arrangement which is as in normal use for load combinations choosen with highest possible Temperatuer rise. Including all the Covers, Doors etc closed as in normal use.

2. **Select Busbar with greatest cross section shall be selected as in normal use**

   Busbar arrangement in HBB, VBB may be consisting of single or multiple busbar sections.

3. **Select Functional Unit Switchgear as in normal use.**

   Various Functional Units with Switchgear complete with all power and control connection to be selected as in normal use. Switchgear power loss palys important factor in this test.

4. **Temperature Rise test on various circuits shall be made with their intented rated current.**

   Incoming and outgoin Feeders shall be loaded with their rated currents. Temperature Rise test need to be made till the Temperature rise reach a constant value, 1 °K/hour. Generally it takes 8 to 9 hours.

5. **Temperature Measurement**

   Temperature shall be measured at various points in Assembly, including Switchgear, busbar and Joints.

### What should the temperature record show?

Test the representative assembly configured for normal use, with the appropriate covers, partitions and cooling arrangement. Choose the thermally demanding permitted combination of circuits and loading. A larger busbar cross-section by itself cannot establish that the chosen arrangement represents the worst case.

Calculate rise as <strong>measured part temperature minus reference ambient temperature</strong>. A difference of 1 °C equals 1 K. Use concurrent ambient measurements from the test setup. The 35 °C daily mean and 40 °C upper value associated with normal service are distinct from the actual room temperature during a test. IEC 61439-1 treats the result as stable in practice when the variation at every measured point, including ambient, is at most 1 K per hour. A fixed eight-hour run cannot prove stabilisation.

6. **Ambient Air Temperature**

   Ambient Air Temperature in the Room where test Assembly is put, shall be measured at 1 meter from Assembly and the same shall be +40 °C.

### Can a 63 K terminal rise fail?

The stabilised terminal reads **94 °C** at a reference ambient of **31 °C**, giving **63 K rise**. The example terminal accepts an external insulated conductor. For this example, the manufacturer’s limit is **60 K**, below the applicable 70 K ceiling. The manufacturer’s limit governs, so this terminal is **3 K over**.

Evaluate each point against its own criterion. Busbar acceptance depends on conductor strength, connected apparatus and the insulation or supports nearby. An accessible metal handle has a different limit from an insulating handle or an enclosure wall. Record the failed point, the corrective change and how the revised configuration was verified. If the proposed board will stand outdoors, include the site’s thermal conditions. <a href="/outdoor-enclosure-solar-gain/after/">Check how solar gain affects an outdoor enclosure</a>.

7. **Temperature Rise Limits**

   At the End, Temperature rise above Ambient Temperature(35 °C-24 hour meam) shall not exceed following :

   1\) Switchgear Temperature Rise as per Switchgear Manufacturer.\
   2\) Terminals for Incoming/Outcoing Cable : u003c 70 °K Rise

   3\) Temperature Rise of Busbar is limited by mechnical Strength of busbar material, permissible temperature rise of Insulating Busbar supports, and effect of Switchger connected to Busbar.\
   At Switchgear Terminals u003c 85 °K Rise\
   At Busbar Joints u003c 90 °K Rise\
   Above Are max Limits, Actual Rise are to be defined by Manufacturer.

   4\) Insulated Operating Hangle u003c 25 °K Rise\
   5\) Assembly External Metal Surface u003c 30 °K Rise
