---
figures:
  - src: /figures/breaker-nameplate-ratings.jpg
    width: 1008
    height: 672
    alt: "A moulded-case circuit breaker and three miniature breakers on a short DIN rail"
    caption: "AI illustration. Read the marking on the installed device and match its exact catalogue reference. The housing size and handle position cannot establish the fault rating."
editorialNotes: |-
  - [Schneider Electric · C10F42D100 ratings](https://shop.se.com/pro/ae/en/product/c10f42d100-circuit-breaker-compact-nsx100f-36ka-415vac-4-poles-micrologic-2-2-trip-unit-100a/)
  - [Schneider Electric · Selectivity categories and withstand ratings](https://www.electrical-installation.org/enwiki/Other_characteristics_of_a_circuit-breaker)
  - [ABB · MCB tripping characteristics](https://library.e.abb.com/public/e8cda48862fb424898627405b0276986/B_ELSB_Catalogue-Technical_2024_1st_Edition.pdf)
  - [IEC 60898-1 · Household and similar circuit breakers](https://webstore.iec.ch/en/publication/66269)
---

## For ACB / MCCBs :

Read the **device standard and operational voltage** before comparing kA ratings. A plant record that says only “100 A, 36 kA” omits two essential details: which short-circuit rating is quoted and the voltage at which it applies.

| Parameter | Symbol | Description |
| --- | --- | --- |
| Voltage | Ue | Rated operational voltage |
|  | Ui | Rated insulation voltage |
|  | Uimp | Rated impulse withstand voltage |
| Current | In | Rated Current |
|  | Ith | Conventional free air thermal current |
|  | Ithe | Conventional enclosed thermal current |
| Short Circuit | Icm | Rated short-circuit making capacity |
|  | Icu | Rated ultimate short-circuit breaking capacity |
|  | Ics | Rated service short-circuit breaking capacity |
|  | Icw | Rated short-time withstand current |
| Utilization | Category A | Circuit Breaker wihout short Time withstand Icw capacity are Calassified as Category A.<br><strong>Utilization Category A breakers are Current Limiting.</strong> |
|  | Category B | Circuit Breaker with Short Time withstand Icw capacity are Calassified as Category B.<br><strong>Utilization Category B breakers are Selective (non current limiting)</strong> |
| Trip Unit | In | Rated Current of Breaker |
|  | Ir | ANSI 49 – Long time<br>Adjustable overload setting current |
|  | 1.05 x Ir | Conventional non-tripping current |
|  | 1.30 x Ir | Conventional tripping current |
|  | tr | Long time delay setting |
|  | Isd | ANSI 51<br>Short time delay tripping setting current |
|  | tsd | Short time delay setting |
|  | Ii | ANSI 50<br>Instantaneous tripping setting current |
|  | Ig | ANSI 51N<br>Earth fault tripping setting current |
|  | tg | Earth fault time delay setting |
|  | Igl | ANSI 51G<br>Earth Leakage tripping setting current |

*Archived industrial circuit-breaker nameplate quantities*

### Read the voltage row before the kA value

For Schneider Electric’s ComPacT NSX100F, reference **C10F42D100**, the published ultimate breaking capacity Icu is **36 kA at 380/415 V AC** and **8 kA at 660/690 V AC**. At a prospective current of 22 kA, the first value meets the stand-alone Icu comparison at 415 V. The same device falls below 22 kA at 690 V. Check the service breaking capacity Ics at the project voltage separately. Icm is a **peak making** rating, while Icw is a **withstand** rating quoted for a stated duration.

The category A/B marking describes the provision for short-time selectivity under IEC 60947-2. Category B has a declared short-time withstand rating and an associated delay. The letter by itself cannot establish how much peak current passes or whether a particular pair of breakers is selective. Use the manufacturer’s limitation curves and tested selectivity tables for the two devices and their settings. The trip-unit settings in the original table also depend on the exact release fitted.

## For MCB :

For an AC miniature breaker marked to IEC 60898-1, read B, C and D as magnetic operating **bands**. The standard bands are 3–5, 5–10 and 10–20 times rated current respectively. Treat the 4×, 8× and 12× values in the table as points within bands. A manufacturer may specify a narrower operating range for a product.

| Parameter | Symbol | Description |
| --- | --- | --- |
| Voltage | Ue | Rated operational voltage |
|  | Ui | Rated insulation voltage |
|  | Uimp | Rated impulse withstand voltage |
| Current | In | Rated Current |
| Magnetic tripping | B curve | 4 x In |
|  | C curve | 8 x In |
|  | D curve | 12 x In |
| Utilization | Category A | Circuit Breaker wihout short Time withstand Icw capacity are Calassified as Category A.<br><strong>Utilization Category A breakers are Current Limiting.</strong> |
| Limitation class | 3<br>B Curve | I<sup>2</sup>t – A<sup>2</sup>S, 70000 upto 16Amps<br>I<sup>2</sup>t – A<sup>2</sup>S, 90000 upto 16 to 32Amps |
|  | 3<br>C Curve | I<sup>2</sup>t – A<sup>2</sup>S, 84000 upto 16Amps<br>I<sup>2</sup>t – A<sup>2</sup>S, 110000 upto 16 to 32Amps |
| Pollution degree | 3 | Conductive and<br>non-conductive pollution present.<br>Condensation frequent. |
| Over Voltage Category | IV | Uimp=6KV,<br>Ue Line to Neultal = 300V |
|  |  |  |
|  |  |  |

*Archived miniature circuit-breaker markings and trip curves*

For a **C16 breaker**, 5–10 × 16 A gives a magnetic operating band of **80–160 A**. A 128 A pulse lies within that band. Only its duration and the model’s time–current curve can resolve whether it will trip. Check the short-circuit breaking capacity at the service voltage separately, using the rating for the applicable standard on a dual-marked device.
