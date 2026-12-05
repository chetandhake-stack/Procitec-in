---
title: Check meter readings before shift handover
description: Verify the meter ID, register, unit, and timestamp before handing the reading to the next shift.
category: Energy monitoring
related:
  label: Calculate energy use across a shift
  href: /enghub/guides/shift-energy/
---

## Before you start

Have the shift log, the meter ID and location, and the last accepted reading for the same register. Use the approved display or monitoring screen for that meter.

## Steps

1. **Match the meter to the log.** Confirm the meter ID and the line or panel it serves.
2. **Check the register and unit.** For shift energy, use the cumulative energy register in kWh. A display in kW shows power at the time of the reading.
3. **Record the reading and time.** Enter the displayed value, unit, and actual reading date and time. If the reading was taken after the scheduled handover, record the delay.
4. **Compare with the previous reading.** Use the same meter and register. If the value dropped, jumped unexpectedly, or came from a stale display, flag it in the log and tell the next shift what needs checking.

## Worked example

The shift log shows 4,200.0 kWh at 14:00 for meter M-17. At 22:00, the same register shows 4,272.5 kWh. Record 4,272.5 kWh as the closing reading. The difference is 72.5 kWh over the eight-hour interval.

## Common mistakes

- **Copying the adjacent meter or register.** Read the meter ID and unit back against the log before saving.
- **Carrying forward a missing reading.** Mark it as missing and record who will follow up. An old value entered as a new reading can make the interval appear to have used zero energy.
