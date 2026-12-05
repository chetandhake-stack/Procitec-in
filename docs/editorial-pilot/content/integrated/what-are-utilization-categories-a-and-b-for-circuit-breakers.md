---
figures:
  - src: /figures/breaker-selectivity.jpg
    width: 1008
    height: 672
    alt: "Large draw-out air circuit breaker and smaller moulded-case feeder breaker side by side on a bench."
    caption: "AI illustration. The two breakers illustrate a possible incomer and feeder pairing. The manufacturer’s coordination table identifies the combinations and settings it has verified."
editorialNotes: |-
  - [IEC 60947-2, circuit-breakers](https://webstore.iec.ch/en/publication/66277)
  - [Schneider Electric, circuit-breaker characteristics](https://www.electrical-installation.org/enwiki/Other_characteristics_of_a_circuit-breaker)
  - [ABB, selectivity and short-time withstand](https://new.abb.com/low-voltage/el/our-solutions/selectivity/focus-on/standard-requirements)
---

## Utilization categories A and B in Circuit Breaker classification.

According to IEC 60947-2, Utilization category of a circuit breaker shall be stated with reference to whether or not it is specifically intended for selectivity by means of an intentional time delay with respect to other circuit breakers in series on the load side under short-circuits conditions. The utilization category of a circuit-breaker shall be stated with reference to whether or not it is specifically intended for selectivity by means of an intentional time delay with respect to other circuit-breakers in series on the load side, under short-circuit conditions.

## Circuit Breaker with Short Time withstand Icw capacity are Calassified as Category B (eg. ACB), and without Icw are Category A (eg. MCCB, MCB).

On a switchboard, selectivity means a fault on one outgoing feeder can be cleared by that feeder’s protective device while the incomer continues to supply the healthy feeders. For an IEC 60947-2 breaker, read the declared category of the exact model and trip unit. The frame designation alone cannot establish how the two devices coordinate.

## Utilization category A :

- Without an intentional short-time delay for selectivity under short-circuit condition and therefore without a short-time withstand current rating.
- Circuit-breakers not specifically intended for selectivity under shortcircuit conditions with respect to other short-circuit protective devices in series on the load side,
- i.e. without an intentional short-time delay provided for selectivity under short-circuit conditions, and therefore without a short-time withstand current rating.
- eg: MCCBs, MCBs., (Some MCCBs are Cat B, with Icw)
- <strong>Utilization Category A breakers are Current Limiting.</strong>

Current limitation and selectivity answer different questions. To find the peak current and energy a breaker lets through, read its peak let-through and I²t curves for the applicable voltage and prospective current. Category A describes the absence of a specified short-time withstand rating for intentional delay. A manufacturer can still demonstrate selectivity for a particular category A pairing.

## Utilization Category B

- With an intentional short-time delay (which may be adjustable) provided for selectivity under short-circuit conditions.
- Such circuit-breakers have a short-time withstand current rating.
- Circuit-breakers specifically intended for selectivity under short-circuit conditions with respect to other short-circuit protective devices in series on the load side,
- i.e. with an intentional short-time delay (which may be adjustable), provided for selectivity under short-circuit conditions.
- Such circuit-breakers have a short-time withstand current rating.
- eg: ACBs. (Some ACBs are Cat A, current limiting)
- <strong>Utilization Category B breakers are Selective (non current limiting)</strong>

Read a category B breaker’s **Icw** together with its stated duration. That rating gives the current the breaker can withstand while closed for the stated time. **Icu** gives its ultimate short-circuit breaking capacity at a stated voltage. To establish which device opens, find the selectivity limit for the exact upstream and downstream combination.

For this example, the incomer and outgoing feeder have a selectivity limit of **18 kA** at **415 V** and the selected trip settings. A **14 kA** feeder fault is 4 kA inside that range. At **22 kA**, the table leaves 4 kA outside its selectivity claim. On a real schedule, enter both catalogue references, the actual settings and the manufacturer’s table number and revision alongside the calculation.
