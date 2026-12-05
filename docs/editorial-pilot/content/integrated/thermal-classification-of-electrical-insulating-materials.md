---
figures:
  - src: /figures/insulation-thermal-classes.jpg
    width: 1008
    height: 672
    alt: "A motor stator with varnished copper end windings, pale slot insulation and a small sensor lead"
    caption: "AI illustration. A local sensor samples the winding at its own position. A winding temperature inferred from electrical resistance represents an average."
editorialNotes: |-
  - [IEC 60085 · Thermal evaluation of materials and systems](https://webstore.iec.ch/en/publication/666)

  - [IEC 60085:2007 preview · Table 1 thermal classes and letter designations](https://cdn.standards.iteh.ai/samples/15118/43856e92340a47dbb8ee823ac6b0a73c/IEC-60085-2007.pdf)

  - [ABB Low Voltage Motors, Motor Guide · Insulation and temperature rise](https://library.e.abb.com/public/1fd380f8ca8b4934ae3fa609d764fd33/21043_ABB_Motor_Guide_REV_D.pdf)
---

A motor is specified with class F insulation and class B temperature rise. Those two markings describe different properties. Read them together before judging the temperature recorded during a load test.

## Read the class number as a temperature in degrees Celsius

The archived table puts **60** beside class A and **75** beside class E. Those numbers describe rises in that example. IEC 60085 gives **105 (A)** and **120 (E)** as thermal class designations. Assess the complete insulation system and use the equipment standard for permissible winding rise. Keep the ambient, average winding temperature and hot-spot allowance separate.

<table>
<caption>Reading the class designations in IEC 60085:2007, Table 1</caption>
<thead>
<tr><th scope="col">Designation</th><th scope="col">How it relates to the archived table</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">90 (Y), 105 (A), 120 (E)</th><td>The archived A and E entries of 60 and 75 are temperature rises in that example. The corresponding class numbers are 105 and 120.</td>
</tr>
<tr><th scope="row">130 (B), 155 (F), 180 (H)</th><td>These are insulation thermal classes. Equipment-specific rise limits also depend on the applicable product standard and measurement method.</td>
</tr>
<tr><th scope="row">200 (N), 220 (R), 250</th><td>The IEC table gives 250 numerically and continues in 25 °C increments above it. The G/225, S/240 and C/&gt;240 entries in the archive do not occur in this table.</td>
</tr>
</tbody></table>

| Thermal<br>Insulation | Thermal<br>Insulation | Ambient <br>Temp | Permissible <br>Temp Rise | Normal <br>Total Temp | Max Permissible <br>Hotspot Temp |
| --- | :---: | :---: | :---: | :---: | :---: |
| Class A | Class 60 | 40 ºC | 60 ºC | 100 ºC | 105 ºC |
| Class E | Class 75 | 40 ºC | 75 ºC | 115 ºC | 120 ºC |
| Class B | Class 130 | 40 ºC | 80 ºC | 120 ºC | 130 ºC |
| Class F | Class 155 | 40 ºC | 100 ºC | 140 ºC | 155 ºC |
| Class H | Class 180 | 40 ºC | 125 ºC | 165 ºC | 180 ºC |
| Class N | Class 200 | 40 ºC |  |  | 200 ºC |
| Class R | Class 220 | 40 ºC |  |  | 220 ºC |
| Class G | Class 225 | 40 ºC | 170 ºC | 210 ºC | 225 ºC |
| Class S | Class 240 | 40 ºC |  |  | 240 ºC |
| Class C | Class &gt;240 | 40 ºC |  |  | &gt;240 ºC |

*Insulation Class*

## What is Electrical Insulating Materials ?

Electrical Insulating Meterials are Nonconducting material that provides electric isolation of two objects at different voltages.

## What is Thermal Classification ?

Electrical Insulating Meterials are classified into different class depending on Ambient Temperature, Permissible Temperature Rise and maximum permissible hot spot Temperature is callsed as Thermal Classification.

## What is <strong>Permissible Temperature Rise</strong> ?

Current Flow through conductor/busbar causes Temperature Rise of the Assembly/Object. Tmperature Rise is Average Temperature Rise of the Object above Ambient Temperature When the Object is loaded to its Name Plate Rating. Permissible Temperature Rise is, Rise upto which Properties of Insulating material will not be detoriated.

### Does a class F motor satisfy a class B rise requirement?

Consider a motor specified with class 155 (F) insulation and a maximum average winding rise of 80 K by resistance at rated duty, as in ABB’s class B rise example. In an illustrative factory run the cooling air is 40 °C and the average winding temperature by resistance is 122 °C. The rise is <strong>122 − 40 = 82 K</strong>, which exceeds the specified rise by <strong>2 K</strong>. Record the discrepancy even though the average winding temperature is below 155 °C.

In this design example, adding a 10 K hot-spot allowance to the average winding limit gives 40 °C + 80 K + 10 K = 130 °C. That leaves 25 K to the class F designation. The test measured the winding average. The hottest point depends on the winding design. For acceptance, record duty, cooling conditions, the specified measurement method and its uncertainty.

## What is Hotspot ?

Hotspot is high energy density spot. Hotspot is the Point of the Conductor/Object where Temperatue is higher than rest of the conductor/Object, Since that is not cooled similarly Or that spot is generating more heat as compared to other parts of the conductor/object. And due to which Temperature of the Hotspot will be much higher than other Parts of Conductor/Object, upto 15 point higher.

## What is <strong>Max Permissible Hotspot Temp</strong>erature ?

Max permissible Hostspot Temperatue of Insulating material is, Hotspot Temperatute upto which Properties of Insulating material will not be detoriated.
