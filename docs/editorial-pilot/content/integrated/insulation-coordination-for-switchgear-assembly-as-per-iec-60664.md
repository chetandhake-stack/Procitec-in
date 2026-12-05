---
figures:
  - src: /figures/insulation-coordination.jpg
    width: 1008
    height: 672
    alt: "Two bolted copper terminals separated by a raised rib on a moulded insulating support"
    caption: "AI illustration. Follow the shortest route through air between conductive parts, then the shortest route along the insulating surface. A rib can affect the two measurements differently."
editorialNotes: |-
  [IEC 60664-1 including the 2025 amendment · Insulation coordination](https://webstore.iec.ch/en/publication/107319) · [ABB · Equipment impulse withstand by supply voltage and category](https://library.e.abb.com/public/f1d312ec7475f837c1256ef5003024fb/FRSOX_0201_04-GB.pdf) · [Phoenix Contact · Terminal block insulation, clearance and creepage tests](https://www.phoenixcontact.com/en-de/quality-tests/quality-tests-for-terminal-blocks/electrical-tests-terminal-blocks)
---

Two terminal blocks are both rated for a 400 V circuit. One withstands a 2.5 kV impulse and the other 4 kV. The installation point determines whether the substitution is acceptable.

## Start with the supply system and installation point

Insulation coordination matches an equipment insulation system to the voltages it can encounter in service. The rated impulse withstand voltage, <strong>Uimp</strong>, describes the equipment’s ability to withstand a specified transient. To select it, establish the supply system, its earthing arrangement, the installation point and the applicable equipment standard.

<table>
<caption>Example for a 230/400 V three-phase earthed system, 230 V line to neutral</caption>
<thead>
<tr><th scope="col">Overvoltage category</th><th scope="col">Typical application</th><th scope="col">Impulse withstand</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">I</th><td>Circuits where measures limit transient overvoltages to the required level.</td><td>1.5 kV</td>
</tr>
<tr><th scope="row">II</th><td>Appliances or portable equipment supplied from the installation.</td><td>2.5 kV</td>
</tr>
<tr><th scope="row">III</th><td>Equipment in the fixed installation, such as a distribution board.</td><td>4 kV</td>
</tr>
<tr><th scope="row">IV</th><td>Equipment at the origin of the installation, such as service-entrance equipment.</td><td>6 kV</td>
</tr>
</tbody></table>

The example uses the up-to-300 V line-to-neutral row. Using 400 V line-to-line in its place would select the wrong row. A sensitive electronic device does not automatically qualify for Category I. Identify how transients are limited at its terminals and check the rating of any mains-connected input stage.

## Rated Impulse Voltage (Uimp) for Overvoltage category — I, II, III, IV at various nominal Voltage (Ue)

| Nominal Voltage <br>Ue<br>Line to Neutral | Uimp for <br>Overvoltage <br>category — I | Uimp for <br>Overvoltage <br>category — II | Uimp for <br>Overvoltage <br>category — III | Uimp for <br>Overvoltage <br>category — IV |
| --- | --- | --- | --- | --- |
| Vph – 50 | 330 V | 500 V | 800 V | 1500 V |
| Vph – 100 | 500 V | 800 V | 1500 V | 2500 V |
| Vph – 150 | 800 V | 1500 V | 2500 V | 4000 V |
| Vph – 300 | 1500 V | 2500 V | 4000 V | 6000 V |
| Vph – 600 | 2500 V | 4000 V | 6000 V | 8000 V |
| Vph – 1000 | 4000 V | 6000 V | 8000 V | 12000 V |

*Insulation coordination*

### Check clearance and creepage separately

<ul>
<li><strong>Clearance</strong> is the shortest distance through air. Assess the impulse requirement, field conditions and altitude using the applicable rules. IEC 60664-1 gives its base conditions up to 2,000 m and guidance for greater altitudes.</li>
<li><strong>Creepage</strong> is the shortest distance along the insulating surface. Check the working voltage across that surface, the pollution degree of the local environment and the insulating material group. Use the measurement rules for grooves and ribs.</li>
<li><strong>Solid insulation</strong> has its own withstand requirements. A drawing showing generous external spacing alone does not verify insulation through the material.</li>
</ul>

## Min Impulse Withstand Voltage for Rated Operatonal Voltage of 230VAC

| Impulse<br>withstand<br>category | Required <br>Impulse<br>withstand voltage | Equipment <br>in category |
| --- | --- | --- |
| Cat – I<br>(low impulse<br>voltage) | 1.5 KV | Sensitive electronic equipment – <br>Eg: TV, Laptop, Electronic Equipments |
| Cat – II<br>(normal impulse<br>voltage) | 2.5 KV | Domestic appliances – <br>Eg : Washing Machine, Fridge, |
| Cat – III<br>(high impulse<br>voltage) | 4 KV | Main Distribution Boards |
| Cat – IV<br>(very high impulse<br>voltage) | 6 KV | Near the Energy Meter |

*Min Impulse Withstand Voltage for Rated Operatonal Voltage of 230VAC*

### Would a 2.5 kV terminal block work in this board?

The replacement terminal block is marked **400 V operating voltage** and **2.5 kV impulse withstand**. The installed position requires **4 kV impulse withstand**. Enter those three fields separately on the substitution record. The marked impulse rating leaves a 1.5 kV shortfall even if the operating voltage matches. [Check how CTI determines the insulating material group](/comparative-tracking-index/after/).
