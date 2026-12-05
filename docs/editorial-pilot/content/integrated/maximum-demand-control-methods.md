---
figures:
  - src: /figures/maximum-demand-control.jpg
    width: 1152
    height: 768
    alt: "Two enclosed batch mixers with electric drives in a factory production hall"
    caption: "AI-generated illustration of a batch line. A mixer with a flexible start time gives the operator a way to manage the plant’s demand."
editorialNotes: |-
  Schneider Electric documents the demand windows, synchronization options and thermal response in the PowerLogic manual’s power demand calculation section. The mixer powers and times are illustrative. The example assumes fixed kW blocks and makes no assumption about a particular utility’s billing rules.

  [Schneider Electric · PowerLogic PM5500 / PM5600 / PM5700 user manual](https://productinfo.se.com/pm5500/595e2aa946e0fb0001f715da/PM5500%20user%20manual/English/PM5500SeriesUserManualv02_0000044889.ditamap/%24/C_Measurements_PowerDemandCalcMethods_0000034251)
---

## The maximum demand in kW/kVA, mean average kW/kVA supplied during consecutive 30/15 minutes period of maximum use.

## MD : Maximum Power demand is the ratio of Accumulated energy during a specified period by Length of that period.

A 60 kW mixer runs for five minutes. How much does it add to the plant’s peak demand? Follow the run through two meter intervals to see when moving a batch can lower the peak.

### What does the meter record?

For a fixed block, divide the imported energy in kWh by the block length in hours to get average active power in kW. For example, 35 kWh in a quarter-hour gives 140 kW. The highest qualifying demand reading over the billing period is the measured peak. Before setting a control target, check the tariff’s demand unit, time bands and interval method. A kVA demand limit requires the meter’s apparent-power demand reading. Active energy in kWh alone cannot establish that value.

Diffenent Utility network follow different methods of Maximum Demand control methods. There are mainly 3 type of Power Demand Calculation methods :

- A : Block Interval Demand
- B : Synchronized Demand
- C : Thermal Demand

## A: Block Interval Demand

Block interval Demand method, a specified period of **time inteval – Block**, that is used for Demand calculation. Block Interval demand method to calculate Maximum Demand can be further classified into 3 sub method, depending on how that time Block can be handled.

- A.1 : Fixed Window – Timed Block method
- A.2 : Sliding Window – Timed Sliding Block method
- A.3 : Rolling Window – Timed Rolling Block method

### In all three methods, Maximum Demand value is the average demand for last comleted Block.

### A.1 : Fixed Window – Timed Block method

In this Method, Maximum Demand is calculated **at the end of each Fix Timed Block** generally 15 minute block. It may be different for different Utility ranging from (1 to 60 minutes).

### A.2 : Sliding Window – Timed Sliding Block method

In this Method, Maximum Demand is calculated at the end of each Interval defined for timed Block. A Timed Block keeps on sliding forward at the end of each interval defined. Maximum Demand is calculated and updated at the end of each Interval.

### A.3 : Rolling Window – Timed Rolling Block method

In this method, Block is further divided into equal sub blocks. Eg. 15 Minute Block is divided in to 5 minuites of sub blocks. Maximum Demand is updted at the end of each sub Blocks. And Maximum Demand is the Average of each sub blocks. In this case Block keeps rolling every defined sub block.

### What happens if the mixer starts five minutes later?

The example meter records demand in fixed 15-minute blocks. Other equipment averages 120 kW in the first block and 75 kW in the second. A batch needs five minutes of mixing at a constant electrical input of 60 kW. Starting at 14:10 puts the entire run in the first block. Starting at 14:15 puts it in the second.

<table>
<caption>Average site demand for two possible mixer starts</caption>
<thead>
<tr><th scope="col">Meter interval</th><th scope="col">14:10 start</th><th scope="col">14:15 start</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">14:00–14:15</th><td>140 kW</td><td>120 kW</td>
</tr>
<tr><th scope="row">14:15–14:30</th><td>75 kW</td><td>95 kW</td>
</tr>
</tbody></table>

Both starts use **5 kWh** for the batch (60 kW × 5/60 h). In a fixed quarter-hour that adds 20 kW of average demand. A 14:10 start gives successive readings of **140 and 75 kW**. A 14:15 start gives **120 and 95 kW**. The higher of these two readings falls by 20 kW. The billed peak still depends on the other intervals and the meter setting.

## B : Synchronized Demand

When Multiple Points of MD Calculations are there, or When MD Calculations in the Field are to be compared or varified with utility Meter, Blocks and Intervals defined in above mentioned methods of Maximum Demad calculation, further need to be Synchronized with each other, which can be done by following Ways:

- B.1 : Clock Synchronization Method.
- B.2 : Input Comand Synchronization Method.

### B.1 : Clock Synchronization method

In this, Real time clock in each Maximum Demand Control Meters or Relay can be Synchronized with each other, so that, when Maximum Demand is calculated and updated at Either Utility Meter or Meter at Sub Distribution level each are calculate with same Reference Time.

### B.2 : Input Comand Synchronization Method

In this method, each Maximum Demand Control Meters or Relay can be Synchronized by way of Either IO contact OR by Soft comand over Communication Bus on Modbus/Ethernet.

## C : Thermal Demand

This method uses same principle similar Thermal over load Relays, where Thermal Element deflects depending current flow, In this case Electro-Mechnical Maximum Demand Control Meters gives command for Demand Power at the end of defined time block. This method is not relavant now a days.

### Match the controller to the utility meter

<ul>
<li><b>Fixed block.</b> The meter closes one interval and starts the next. This is the method used in the mixer example.</li>
<li><b>Rolling or sliding window.</b> Successive readings overlap. A 15-minute rolling block with five-minute subintervals averages the latest three subintervals every five minutes. A sliding meter can update more often. On the PowerLogic PM5500, its timed sliding mode updates a 15-minute window every 15 seconds. Moving a start across 14:15 can still put it in a window that includes the earlier load.</li>
<li><b>Synchronization.</b> When comparing two meters, align their interval boundaries as well as their durations. Depending on the meter, a clock, external pulse or communications command can set those boundaries. For submeter comparisons, also account for which feeders each meter covers.</li>
<li><b>Thermal demand.</b> Some digital meters model the gradual response of a thermal demand meter. Use the same response method when checking the utility reading against a plant meter.</li>
</ul>

To try a schedule change, identify one batch with a flexible start, check its production deadline, and compare the interval records on both sides of the change. A demand controller can warn the operator as the block fills. Give it only loads that operations has cleared to defer.
