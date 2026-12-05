---
figures:
  - src: /figures/breaker-thermal-memory.jpg
    width: 1008
    height: 672
    alt: "Cutaway of a thermal-magnetic breaker showing a layered metal strip, a trip latch and a separate magnetic coil"
    caption: "AI illustration. In a thermal-magnetic trip unit, the bimetal bends as it warms. The separate magnetic mechanism responds to high short-circuit current."
editorialNotes: |-
  [Schneider Electric · Thermal and magnetic trip mechanisms](https://www.se.com/us/en/faqs/FA90910/) · [MicroLogic X user guide · Long-time thermal memory and time constants, page 182](https://productinfo.se.com/micrologicxuserguide/doca0102-micrologic-x/English/BM_MasterPact%20MTZ%20MicroLogic%20X_b5effd44_T001599214.xml/%24/TPC_SettingLong_TimeOvercurrent_b5effd44_T001599642) · [US OSHA 1910.334(b)(2) · Reclosing after protective device operation](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.334)
---

Thermal Memory is associated with Circuit Breaker tripping on Overload condition. Overload trip devices have inverse characteristics. ACB/MCCB/MCB/MPCB are used as protection switchgear for Cable and Load.

A feeder trips on overload twice. The recorded currents are similar, yet the second trip is faster. The load history and the cooling interval can explain the difference.

## Why can the same overload trip sooner the second time?

An overload heats the current path over time. If another overload follows a short interruption, some heat can remain. A breaker with thermal memory takes this earlier loading into account in its long-time protection. The same overload can therefore trip a warm breaker sooner than one starting cold.

### Thermal Memory Feature of a breaker helps it to remember previous fault till the conductor cools and comes to Ambient temperature, if in case this breaker is closed before this time duration it will enable breaker to trip faster than the previous fault.

## What does the breaker remember?

<table>
<thead>
<tr><th scope="col">Trip unit</th><th scope="col">How earlier load affects the next trip</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Thermal-magnetic</th><td>Overload current heats a bimetal. Its deflection operates the latch. After current stops, the bimetal cools over time. Ambient temperature, earlier loading and the particular release affect its response.</td>
</tr>
<tr><th scope="row">Electronic with thermal memory</th><td>The trip unit measures current and updates a heating and cooling model. Residual heat in the model affects the remaining time to a long-time trip. Check how the particular unit treats interrupted current and loss of auxiliary power.</td>
</tr>
</tbody></table>

*How trip units account for previous loading*

The electronic model estimates thermal state from its inputs. A recorded trip or a reset handle shows that the breaker operated. Neither gives the measured temperature of the cable, its joints or the load.

When Circuit Breaker trips on overload, as per standard Electrical Operating Process, Operator must rectify the fault which caused this trip, post that Operator can again close the Circuit Breaker. Due to any reason Operator fails to do so, Operator may close the Circuit Breaker on fault and this second fault may badly damage the Cables and Load. To avoid this, the Circuit Breaker should trip in less time compared to first trip which can reduce the risk.

To facilitate this, Bimetals have the natural characteristics, for example, 250A Circuit Breaker equipped with Bimetal Thermal release, if that feeder trips on overload, Bimetal in the Circuit Breaker would have taken 10 Seconds to bend by 5mm after this trip this Bimetal would again take 25 seconds to return to original place. Now, if due to any reason operator closes Circuit Breaker before this 20 seconds, Circuit Breaker will take lesser time to trip. This phenomenon increases operator and Asset safety.

## Read a cooling time constant correctly

For the **MasterPacT MTZ MicroLogic X long-time protection function**, Schneider Electric specifies a five-minute cooling time constant with the control unit de-energised. The percentages below describe the model’s remaining thermal state starting at 100%. Conductor temperature would require its own measurement.

<ul>
<li><strong>After five minutes:</strong> 100 × exp(−1) ≈ 37%.</li>
<li><strong>After ten minutes:</strong> 100 × exp(−2) ≈ 14%.</li>
</ul>

Those percentages describe a model, and the five-minute value belongs to the named unit under the stated condition. It supplies neither a universal restart delay nor a permissible number of restarts. The guide also lists different energised time constants for different long-time delay settings.

Thermal Memory cam be achieved either my Bimetal Strip in trip units Or by following the same algorithm in Microprocessor Based trip units.

## What belongs in the trip investigation?

Identify which protection function operated, collect the pre-trip loading and interruption times, and read the time-current curve for the actual trip unit and settings. A long-time overload and an instantaneous short-circuit trip call for different investigations. Determine that the circuit and equipment can be safely energised before an authorised return to service. Repeated manual reclosing is unsafe. <a href="/short-circuit-current-factors/after/">Trace the factors that determine short-circuit current</a>.
