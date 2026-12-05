---
figures:
  - src: /figures/ct-phase-displacement.jpg
    width: 1008
    height: 672
    alt: "Two ring current transformers on a comparison bench with a common primary conductor"
    caption: "AI illustration of a current-transformer comparison bench. Read the accuracy class at the primary current and burden used for the measurement."
editorialNotes: |-
  Scope: inductive measuring CTs, IEC 61869-2:2012, tables 201 and 202. IEC’s catalogue identifies the edition and its January 2022 interpretation sheet. All six ratio-error rows were checked against ALCE’s published measuring-CT table. Protection classes require different criteria.

  [IEC publication record](https://webstore.iec.ch/en/publication/6050) · [ALCE limits, printed page 3](https://www.alce-elektrik.com/wp-content/uploads/2024/07/132_ALCE_Cable_Type_Current_Transformers_12R03.pdf) · [Socomec on measuring-chain accuracy](https://www.socomec.nl/sites/default/files/2025-04/Overall-accuracy---Technical-Note_TECHNICAL-NOTE_2025-04-17-10-59-17_DOT03013_English_PLURI.pdf)
---

A class 0.5 current transformer has a ±0.5% ratio-error limit at rated current. At 5% of rated current, that limit widens to ±1.5%. Use the operating current as well as the class marking to read the table.

## Locate the operating point

Read the rated primary current from the CT nameplate. Divide the actual primary current by that rating and multiply by 100. This gives the column to use when the load matches one of the listed test points.

<div class="callout"><strong>A 200/5 A CT carrying 10 A is at 5% of rated primary current.</strong>
<p>The first number on the nameplate is the primary rating. The 5 A secondary rating describes the nominal output at rated primary current.</p></div>

<table>
<caption>Maximum ratio error (±%) at each percentage of rated primary current</caption>
<thead>
<tr><th scope="col">Metering class</th><th scope="col">1%</th><th scope="col">5%</th><th scope="col">20%</th><th scope="col">100%</th><th scope="col">120%</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">0.1</th><td>—</td><td>0.4</td><td>0.2</td><td>0.1</td><td>0.1</td>
</tr>
<tr><th scope="row">0.2</th><td>—</td><td>0.75</td><td>0.35</td><td>0.2</td><td>0.2</td>
</tr>
<tr><th scope="row">0.2S</th><td>0.75</td><td>0.35</td><td>0.2</td><td>0.2</td><td>0.2</td>
</tr>
<tr><th scope="row">0.5</th><td>—</td><td>1.5</td><td>0.75</td><td>0.5</td><td>0.5</td>
</tr>
<tr><th scope="row">0.5S</th><td>1.5</td><td>0.75</td><td>0.5</td><td>0.5</td><td>0.5</td>
</tr>
<tr><th scope="row">1</th><td>—</td><td>3</td><td>1.5</td><td>1</td><td>1</td>
</tr>
</tbody></table>

<strong>—</strong> means this class has no ratio-error limit specified at that test point in the table. It gives no basis for assigning zero error. For an intermediate load, consult the manufacturer’s performance data.

## Current transformer Accuracy class is highest permissible percentage error at rated current for that accuracy class, as per IEC 61869-2 and IS 2705.

| Accuracy Class | Allowed Error at 1% of Rated Current | Allowed Error at 5 % of Rated Current | Allowed Error at 20 % of Rated Current | Allowed Error at 100 % of Rated Current | Allowed Error at 120 % of Rated Current |
| --- | :---: | :---: | :---: | :---: | :---: |
| Class 1 | | 3 % | 1.5 % | 1 % | 1 % |
| Class 0.5 | | 1.5 % | 0.75 % | 0.5 % | 0.5 % |
| Class 0.5s | 1.5 % | 0.75 % | 0.5 % | 0.5 % | 0.5 % |
| Class 0.2 | | 0.75 % | 0.35 % | 0.2 % | 0.2 % |
| Class 0.2s | 0.75 % | 0.35 % | 0.2 % | 0.2 % | 0.2 % |
| Class 0.1 | | 0.4 % | 0.2 % | 0.1 % | 0.1 % |

*Current Transformer Accuracy Class*

### Compare two classes at the same load

<figure><div class="ct-bars" aria-label="At 5% of rated primary current"><b>Class 0.5</b><i aria-hidden="true"></i><b>±1.50%</b><b>Class 0.5S</b><i class="short" aria-hidden="true"></i><b>±0.75%</b></div><figcaption>At the 10 A operating point above, the 0.5S ratio-error allowance is half the 0.5 allowance.</figcaption></figure>

At **10 A primary (5% of 200 A)**, the permissible primary-current error is **±0.15 A for class 0.5** and **±0.075 A for class 0.5S** under the specified conditions. To estimate the error in recorded energy, also obtain the CT’s signed calibration results at the connected burden, its phase displacement and the meter’s accuracy data.

## Energy Meter or Load Manager Accuracy is defined in IEC 62053.

### Accuracy of Energy Measurement is addition of all the components used for measurement, that is CT and Meter both, which is called System Accuracy.

### What the class tells you about the installation

<ul>
<li><strong>Load range.</strong> The S classes shown have a limit at 1% of rated current. That matters on a feeder that spends time at light load.</li>
<li><strong>Burden and frequency.</strong> Check the rated frequency and the burden range on the CT data sheet. Include the meter input and the secondary leads when evaluating connected burden.</li>
<li><strong>Energy measurement.</strong> A measuring CT also has a phase-displacement limit. For active power and energy, phase displacement, power factor and meter performance all affect the result. Adding the two nameplate class numbers cannot establish the accuracy of the installed chain.</li>
</ul>
