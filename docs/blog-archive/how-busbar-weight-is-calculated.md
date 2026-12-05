---
title: "How busbar weight is calculated ?"
description: "Busbar used in Switchboard Assemblies are Al or Cu, they have specific Weight basis size and Density of Atoms for given volume."
category: "Switchgear"
tags: [asset-records]
related:
  label: "Busbar"
  href: /enghub/guides/tags/original/busbar/
source:
  post_id: 1133
  published_at: "2021-10-16T01:43:25Z"
  author: "EnergyNetwork"
  tags: ["Aluminium", "Assembly", "Busbar", "Copper"]
---

## Before you start

To calculate Busbar Weight, First we need to define to Busbar Size.

Busbar Size depends on various factor namely, Current Rating, Fault Current, Voltage, Opeating Temperature, Assembly Size-Volume, Assembly type Indoor/Outdoor, IP, etc.

Basis all these Factors, once we define to size of the Busbar, following can be used to arrive to Weight of the Busbars :

## The formula for weight calculation is:

## Weight = (L / 1000) x (W / 1000) x ( t ) x ( ρ )

- Weight in Kg
- L = length in mm
- W = width in mm
- t = thickness in mm
- ρ = Specific material density in kg / dm<strong><sup>3</sup></strong>

## Steps

1. **Define Lenth in mm**

   Busbar Straight Lengh in mm. Basis 3-Phase 3-Wire OR 3-Phase 4-wire system with Neutral 100% or 50%.

2. **Define width in mm**

   Basis Standard Available sizes, Width to be arrived.

3. **Define thickness in mm**

   Basis Standard Available sizes, thickness to be arrived.

4. **Define Specific material density**

   Basis busbar Material type, Aluminium OR Copper, Specific Material density to be defined.\
   For Copper – ρ Specific material density = <strong>8.96</strong> kg / dm<sup>3</sup>\
   For Aluminium – ρ Specific material density = <strong>2.7</strong> kg / dm<sup>3</sup>

5. **Now, basis above 2 details, use apply formula.**

   Weight = (L / 1000) x (W / 1000) x ( t ) x ( ρ )

## Aluminium &amp; Copper Busbar Weight Chart :

| Length (mm) | Width (mm) | Thickness (mm) | Weight (Kg) Al | Weight (Kg) Cu |
| :---: | :---: | :---: | :---: | :---: |
| 1000 | 50 | 10 | 1.35 | 4.48 |
| 1000 | 60 | 10 | 1.62 | 5.38 |
| 1000 | 75 | 10 | 2.03 | 6.72 |
| 1000 | 80 | 10 | 2.16 | 7.17 |
| **1000** | **100** | **10** | **2.7** | **8.96** |
| 1000 | 120 | 10 | 3.24 | 10.75 |
| 1000 | 125 | 10 | 3.38 | 11.20 |
| 1000 | 150 | 10 | 4.05 | 13.44 |
| 1000 | 160 | 10 | 4.32 | 14.34 |
| 1000 | 200 | 10 | 5.4 | 17.92 |

*Aluminium &amp; Copper Busbar Weight Chart*

## Related Posts

- [What is MicroGrid ?](https://procitec.in/enghub/guides/microgrid-basics/)
- [How MicroGrid Work ?](https://procitec.in/enghub/guides/microgrid-operation/)
- [Transformer Prospective Short Circuit Current](https://procitec.in/enghub/guides/transformer-fault-current/)
- [Generator Prospective Short Circuit Current](https://procitec.in/enghub/guides/generator-fault-current/)
- [Important Technical Standards for Power Quality](https://procitec.in/enghub/guides/power-quality-standards/)

## Post Tags

[Aluminium](https://procitec.in/enghub/guides/tags/original/aluminium/), [Assembly](https://procitec.in/enghub/guides/tags/original/assembly/), [Busbar](https://procitec.in/enghub/guides/tags/original/busbar/), [Copper](https://procitec.in/enghub/guides/tags/original/copper/)
