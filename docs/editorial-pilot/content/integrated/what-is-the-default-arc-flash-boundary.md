---
figures:
  - src: /figures/arc-flash-boundary.jpg
    width: 1008
    height: 672
    alt: "Portable access barricade across the approach to a row of closed switchboard doors"
    caption: "AI illustration of access control in a switchroom. A barricade communicates the limit selected for the job. Its position in this image gives no scale or boundary value."
scopeNote: "The four-foot figure came from a conditional provision in the 2004 edition of NFPA 70E. Use the applicable equipment and operating-mode assessment to establish the boundary for a task."
editorialNotes: |-
  The 2008 OSHA letter quotes the older provision. The US Tri-Service Electrical Working Group traces its removal in 2012. OSHA’s boundary fact sheet and NFPA 70E describe present-day terminology. Use the edition and electrical safety rules applicable at the site.

  [OSHA · Historical four-foot provision](https://www.osha.gov/laws-regs/standardinterpretations/2008-02-29) · [Tri-Service Electrical Working Group · Edition comparison, p. 15](https://stg.wbdg.org/FFC/DOD/STC/tsewg_tp15.pdf) · [OSHA · Arc-flash and shock boundaries](https://www.osha.gov/sites/default/files/publications/OSHA4474.pdf) · [NFPA 70E · Electrical safety in the workplace](https://www.nfpa.org/codes-and-standards/7-0-codes-and-standards/70E)
---

There is no universal four-foot arc-flash boundary for low-voltage equipment. Use the boundary established for the equipment and operating conditions. An old floor stripe or the voltage on the nameplate cannot supply that distance.

## Where did the four-foot figure come from?

The archived post repeats a conditional rule from the 2004 edition of NFPA 70E for systems at 600 V or below. Its example used a bolted fault current of 50,000 A and a clearing time of 0.1 s, giving 5,000 A·s. The 2009 edition changed the conditions. The 2012 edition removed the default. Multiplying amperes by seconds gives neither incident energy in cal/cm² nor a present-day boundary distance.

NFPA 70E establishes the default arc flash boundary at 4 feet for low voltage (&lt; 600V) systems where the total fault exposure is less than 5000 amperes-seconds (fault current in amperes multiplied by the upstream device clearing time in seconds).

## How is the boundary established today?

The <strong>arc-flash boundary</strong> is the distance from a prospective arc source at which the incident thermal energy reaches <strong>1.2 cal/cm²</strong>, about 5 J/cm². This is a burn-injury reference for exposed skin. A qualified assessment can calculate the distance using the equipment geometry, available fault current and clearing time. Where the relevant NFPA 70E table applies, use the boundary from that entry after checking its conditions, including the equipment type, fault current, clearing time and working distance.

## What is default Arc Flash Boundary ?

NFPA 70E establishes the default arc flash boundary at 4 feet for low voltage (&lt; 600V) systems where the total fault exposure is less than 5000 amperes-seconds (fault current in amperes multiplied by the upstream device clearing time in seconds).

### Which distance is the job briefing referring to?

<ul>
<li><strong>Working distance.</strong> This is the distance used in the assessment from the arc source to the worker’s face and torso for the task. It belongs with the incident-energy value on the label or in the study.</li>
<li><strong>Arc-flash boundary.</strong> This is the distance to the thermal exposure threshold. Two adjacent 415 V boards can have different boundaries if their protective devices clear an arcing fault at different times.</li>
<li><strong>Shock approach boundaries.</strong> The limited and restricted approach boundaries address electric shock around exposed energised parts. Their positions relative to the arc-flash boundary can vary. The job plan must account for each applicable restriction.</li>
</ul>

A four-foot stripe on two boards gives the crew no equipment-specific basis for setting an access boundary. Identify each board, its active supply and its protective settings, then obtain the applicable assessed boundary for the task. Record which assessment and operating mode the briefing used. [Read the related guide to reviewing an arc-flash assessment before a job](/arc-flash-assessment/after/).
