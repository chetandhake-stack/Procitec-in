---
title: "Factors affecting short circuit fault"
description: "Short-Circuit fault allows the current to flow through unintended path with very low impedance, which results into excessive current flow through the path."
category: "Switchgear"
tags: [asset-records]
related:
  label: "Short Circuit"
  href: /enghub/guides/tags/original/short-circuit/
source:
  post_id: 1284
  published_at: "2020-06-07T07:26:26Z"
  author: "EnergyNetwork"
  tags: ["Short Circuit"]
---

## What is Short Circuit ?

Short Circuit is a fault which allows the current to flow through its unintended path with very low impedance, which results into excessive current flow through the path.

## On what factors Short Circuit depends ?

a) Supply Source capacity, eg, Transformer, Generator\
b) Supply Source Impedance\
c) Fault Impedance\
d) Distance of Fault from Source to determine loop impedance.\
e) Motor Contribution

## Short Circuit Fault Considerations

Common Assumption is there is Infinite source to Transformer and the only Impedance limiting the fault current is Transformer Impedance.

## Short Circuit Fault of Transformer, Rule of Thumb

For Tranfo 1000KVA to 2500KVA with 6.25% Impedance, Short Circuit Fault is 16 times of full load current.

## What is Motor Contribution in Short Circuit Fault ?

Motor contribution is the Current feed back by Motor into System during short Circuit condition. Due to Rotor innirtia, it keeps on running for sum time, even if there is a deep in supply voltage, and now motor becomes soruce and feeds back in to network. This Amount of Current is dependent on the Motor Impedance. Duration of this condition is normally up to 4 to 5 Cycles.

## What are very conservative assumption to calculate Short Circuit Fault in System ?

To calculate highest value of Short Circuit Fault at the main PCC Level, If we consider Infinite utility source to Transformer primary Plus 4 times Full load current of Motor as Motor Contribution to short Circuit fault, this will be highest possible Short Circuit Current that system will be able to feed for a Short Circuit Fault at any point in the electrical network.

## Related Posts

- [What is MicroGrid ?](https://procitec.in/enghub/guides/microgrid-basics/)
- [How MicroGrid Work ?](https://procitec.in/enghub/guides/microgrid-operation/)
- [Transformer Prospective Short Circuit Current](https://procitec.in/enghub/guides/transformer-fault-current/)
- [Generator Prospective Short Circuit Current](https://procitec.in/enghub/guides/generator-fault-current/)
- [Important Technical Standards for Power Quality](https://procitec.in/enghub/guides/power-quality-standards/)

## Post Tags

[Short Circuit](https://procitec.in/enghub/guides/tags/original/short-circuit/)
