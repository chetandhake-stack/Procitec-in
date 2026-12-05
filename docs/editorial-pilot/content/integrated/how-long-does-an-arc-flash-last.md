---
figures:
  - src: /figures/arc-flash-duration.jpg
    width: 1008
    height: 672
    alt: "Panel-mounted protection relay beside a printed oscillography record showing current waveforms"
    caption: "A relay event log and a waveform record answer different timing questions. The AI-generated illustration depicts the equipment. The timestamps above are a worked example."
scopeNote: "Electrical duration is measured from arc inception to extinction. Eye symptoms can develop later and cannot establish the electrical event time."
editorialNotes: |-
  IEEE 1584-2018 addresses arcing current and duration in incident-energy studies. The engineering presentation discusses the exposure-time assumption, and the breaker manufacturer explains total clearing time. All times in the example are illustrative.

  [IEEE 1584-2018 · Arc-flash hazard calculations](https://standards.ieee.org/ieee/1584/5802/) · [IEEE PES/IAS presentation · Clearing time and exposure](https://r7.ieee.org/sas-pesias/wp-content/uploads/sites/47/2020/02/Introduction-to-the-2018-Edition-of-IEEE-1584.pdf) · [Schneider Electric · Maximum clearing time](https://www.se.com/us/en/faqs/FA328851/) · [Cleveland Clinic · Corneal flash burns](https://my.clevelandclinic.org/health/diseases/25230-corneal-flash-burns)
---

An electrical arc lasts while current sustains it. A relay can issue a trip command while the arc is still burning. A single-source feeder example shows which timestamp marks the end.

## What about the eye symptoms described in the original?

Ultraviolet exposure can injure the cornea, and symptoms can develop after the event. Eye pain, light sensitivity or a change in vision after a flash needs prompt medical assessment. Symptom onset and recovery cannot tell an investigator how long the electrical arc lasted.

Flash burns are like sunburn in the eye and can affect both your eyes. Your cornea can repair itself in one to two days, and usually heals without leaving a scar. However, if the flash burn is not treated, an infection may start.

## Read the end of current flow on the event record

Consider an illustrative 50 Hz feeder with one source. Its relay records the start of arcing and a trip output. On the same time base, the current trace shows the arc ending when the breaker interrupts the last contributing phase.

<table>
<caption>Illustrative elapsed time from arc initiation</caption>
<thead>
<tr><th scope="col">Time</th><th scope="col">Event</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">0 ms</th><td>Arcing current begins.</td>
</tr>
<tr><th scope="row">40 ms</th><td>The relay issues a trip command. Current is still flowing.</td>
</tr>
<tr><th scope="row">100 ms</th><td>The last contributing phase current ceases and the arc goes out.</td>
</tr>
</tbody></table>

The current trace shows inception at **0 ms** and final current interruption at **100 ms**, or five cycles at 50 Hz. The relay trip at 40 ms leaves another **60 ms** before interruption. With only the trip message available, the end of arcing would still be unknown.

## How long does an arc flash last?

Flash burns are like sunburn in the eye and can affect both your eyes. Your cornea can repair itself in one to two days, and usually heals without leaving a scar. However, if the flash burn is not treated, an infection may start.

### How does a study estimate duration before an incident?

The protection engineer identifies each source that can feed the fault and the device expected to clear it. For a relay-operated breaker, the calculation accounts for the relay’s operating time at the expected arcing current and the breaker’s interrupting time. A manufacturer’s total-clearing curve may already include opening and interruption. Check what the curve includes before adding a delay.

A lower arcing current can place a device in a slower part of its time-current curve. If two sources feed the fault, opening one breaker may leave the other source feeding the arc. An arc can also extinguish before a device operates. For an incident investigation, compare the phase-current traces, source configuration and event timestamps before assigning a duration.

### Does an arc always stop at two seconds?

No. For a particular incident-energy calculation, the engineer may justify a two-second exposure limit when a worker could move away. Restricted access or the task itself may prevent that movement. Record the exposure duration and device clearing time separately. An arc can continue after the worker moves away.
