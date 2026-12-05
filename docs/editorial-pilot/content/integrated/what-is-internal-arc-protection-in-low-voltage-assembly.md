---
figures:
  - src: /figures/lv-internal-arc-protection.jpg
    width: 1008
    height: 672
    alt: "Cutaway of a low-voltage switchboard showing closed front doors and the metal partition between internal sections"
    caption: "AI illustration of an assembly cutaway. The partition between bays and the latches on the front address different effects of an internal fault. The manufacturer’s verification establishes what the installed design can withstand."
editorialNotes: |-
  The IEC publication summaries establish the scope and the change of edition. The two-pump board is an illustrative purchase scenario. A conformity claim for a particular assembly requires its own verification evidence.

  [IEC TS 61641:2026 · Internal arc-fault protection](https://webstore.iec.ch/en/publication/83393) · [IEC TR 61641:2014 · Earlier test guide](https://webstore.iec.ch/en/publication/5680) · [Siemens · Example of model-specific installation and relief-path instructions](https://support.industry.siemens.com/cs/attachments/109774353/SIE_IM_WLArcResistantLVS.pdf)
---

## Arc Flash is light and heat produced as a result of Arc Fault, due to low impedance path, which causes electrical explosion or discharge.

Internal Arc Protection in Low voltage Assembly Provides following

Two pumps share a switchboard. If an arc starts in one feeder, what could reach someone in the aisle? Could the other feeder return to service? Each question calls for different evidence from the manufacturer.

### What does the assembly protect?

An internal arc can rapidly raise the pressure in a compartment and eject hot gases and particles. IEC TS 61641:2026 addresses how a manufacturer verifies three outcomes for a low-voltage switchgear or controlgear assembly. A procurement specification should identify which outcomes matter for the plant.

<ul>
<li><strong>People near the assembly.</strong> Ask which accessible sides and installation arrangements the verification covers. Doors, covers and latches must be in the condition specified for that design. Evidence for operation with the doors secured does not establish protection during open-door maintenance.</li>
<li><strong>Damage within the assembly.</strong> Ask where the arc was assessed and how far damage is allowed to extend. On the pump board, a claim for a feeder zone needs to identify whether the adjacent feeder and shared bus lie outside that zone.</li>
<li><strong>Power availability after a fault.</strong> Ask which healthy circuits could return to service and what isolation, inspection or repair is required first. Even if a partition contains the damage, both pumps can stop when their common upstream breaker trips.</li>
</ul>

## Personal protection under arcing conditions

It is Ability of an ASSEMBLY to limit the risk of personal injury caused by the mechanical and thermal effects of an internal arcing fault.

- This applies to enclosed low-voltage switchgear and controlgear assemblies when doors and covers are closed and correctly secured
- It does not cover all effects which may constitute a risk, such as toxic gases.

### Which protection method was verified?

<strong>Passive protection</strong> uses features such as barriers, secured doors and pressure relief to manage the fault’s effects. <strong>Active protection</strong> detects the event and operates an integrated system to reduce its duration or effects. Verification covers how those devices function together in the assembly. An <strong>arc-ignition-protected zone</strong> uses construction intended to make ignition extremely unlikely within that defined zone.

## ASSEMBLY protection under arcing conditions

It is Ability of an assembly to limit the effects of an internal arcing fault on the operation to a defined area inside the ASSEMBLY.

### What should the buyer request for the two-pump board?

For the two-pump board, match the offered arrangement drawing to the report. For personnel protection, check the assessed sides, door condition and discharge route. For assembly protection, check the assessed zone, fault current, duration and protective devices. Ask which feeder can be isolated and what the report says about restoring its neighbour before assuming the second pump can return to service.

IEC TS 61641:2026 supersedes IEC TR 61641:2014 and IEC TS 63107:2020. Keep the edition on an older report visible when comparing its claims. The 2026 specification excludes maintenance conditions, PPE selection, toxic gas, intense light and noise from its scope. <a href="/arc-blast/after/">See how a relief path affects an arc blast inside switchgear</a>.
