# FSM image sources

This library contains photographs generated with ImageGen for the [FSM overview](../../components/sections/products/FsmPage.astro) and its supporting content. They illustrate field service scenarios. The overview and [topic pages](../../pages/apps/fsm/%5Btopic%5D.astro) select photos from the library. The overview's installed-base diagram is an original SVG in the same asset directory.

## Demo panels

The overview and four topic pages share the [COMP-01 digital handover photo](comp-01-digital-handover.webp) in their demo panels. It also illustrates the Integrators & EPC teams case on Use Cases. The built-in ImageGen tool edited the [original compressor handover photo](project-handover.jpg), replacing the binder with an illustrative FSM tablet record while preserving the engineers and setting.

<details>
<summary>COMP-01 digital handover artwork prompt</summary>

Use case: precise-object-edit. The supplied photo is the edit target.
Replace only the black paper binder between the two engineers with a single rugged landscape tablet showing the digital handover for the compressor in the photo. Keep the original 3:2 image, framing, camera angle, lighting, people, faces, clothes, helmets, positions, gaze, compressor, yellow safety cage, utility-room background, piping, and color as close to the input as possible. Retain the man in the lime safety vest and white hard hat on the left and the man in the gray shirt and yellow hard hat on the right. Adjust only the fingers and wrists immediately around the device as needed, so the service engineer supports it and the customer's engineer can look down at the record. Replace every visible page of the binder. The tablet should have a believable narrow black bezel and the original handover position, but be tilted upright enough to see its screen from the existing camera angle. Keep the full screen in the middle of the frame and make it as large as naturally fits between the engineers' hands, with no fingers covering the words. The complete screen must fit inside an eventual centered 16:9 website crop.
The realistic tablet screen shows a clean illustrative digital handover record in a teal and white interface. Use large, crisp, high-contrast sans-serif lettering. The teal header reads exactly "Procitec FSM". The three display lines below, with this exact text and punctuation, read "COMP-01 · Compressor", "Commissioning report · Available", and "Warranty & AMC · Coverage details". Use subtle natural reflection, readable lettering, no other screen copy, no floating graphics, no external text, and no watermark. Preserve the rest of the original photograph.

</details>

## Mobile Field Service

The [P-02 pump inspection photo](p-02-pump-inspection-tablet.webp) shows a supervisor briefing a field technician from an illustrative FSM inspection card. The built-in ImageGen tool used the [EAM pump photo](../eam/brief/service-pump.webp) as its reference. The square composition fits the Mobile Field Service section on desktop and phone.

<details>
<summary>P-02 pump inspection artwork prompt</summary>

Use case: precise-object-edit with a new square composition.
Reference image: the supplied EAM pump photograph. Preserve the recognizable blue centrifugal pump, yellow coupling guard, steel pipework, Indian plant setting, and technician in navy workwear, white hard hat and safety glasses. Recompose this as a single 1:1 industrial editorial photograph for the Mobile Field Service section of the Procitec FSM website.
Replace the working pose with a brief pre-job handoff beside the stationary, guarded pump. Add a service supervisor in navy workwear and appropriate PPE who holds a rugged landscape tablet and gestures to the inspection assignment. The original technician pauses and looks at the tablet. Neither person touches the pump. The guarded blue pump and pipework remain visible in the same frame. Use a tight waist-up or shoulder-level three-quarter angle so both people are recognisable, both are looking at the assignment and the viewer can see the screen. The tablet should sit near the center and fill roughly half the image width, with a complete, nearly front-facing screen and no hand over the text. Place the pump low to one side, faces above or beside the tablet, and keep all three key subjects inside the square with breathing room. Natural factory light, believable hands, neutral blue workwear and restrained industrial color.
On the tablet only, show a simple illustrative FSM inspection card with a slim teal header and big dark sans-serif type on white. Use these exact four lines, one per row: "Procitec FSM", "P-02 · Pump inspection", "Nashik plant", "Record bearing vibration". Make the asset identification and instruction highly legible at small website size. No floating interfaces, extra screen text, clipboard, paper, printed caption or watermark.

</details>

## Pump vibration inspection

The [corrected pump inspection photo](pump-vibration-inspection.webp) appears in the Pumps, Compressors & HVAC case on Use Cases. The built-in ImageGen tool edited the [original preventive maintenance photo](preventive-maintenance.jpg) to show a technician holding the meter in one hand and the probe in the other.

<details>
<summary>Pump inspection correction prompt</summary>

Use case: precise-object-edit. Edit the uploaded 3:2 industrial photograph. Correct only the technician's arms and hands, preserving the same technician, PPE, crouched pose, framing, lighting, pump, piping, yellow guard, vibration meter and sensor.
There must be exactly TWO hands, both wearing the existing gray work gloves. One gloved hand holds the handheld vibration meter near the technician's torso. The other gloved hand holds the wired metal vibration probe against the blue pump's bearing housing. Trace both hands naturally back to their own sleeves and shoulders. The sleeve closest to the camera should bend and continue toward the probe hand, rather than resting on the knee. Remove the duplicate bare hand on the thigh in the lower center-left and its entire stray forearm/sleeve continuation. The trouser leg or the background should be visible in its former location. Make the pose physically coherent, with only two arms and two hands and no hand or cuff at the knee. Keep the meter-to-probe cable and all machinery intact. No new people, text, or added objects.

</details>

## Approved hero

`relay-switchgear.jpg`

> Create a realistic editorial photograph for an industrial field service website. In a switchgear room at an Indian manufacturing plant, a field engineer and a site maintenance supervisor review a service visit together on a tablet beside closed electrical panels. Use natural industrial lighting, credible PPE, and unbranded machinery. Frame both people and the equipment for a landscape image that also crops well on mobile. Use a 3:2 landscape composition. Keep both faces and the tablet within the central area. The panel doors are closed, and the two people are focused on their conversation and the tablet. No overlaid text or watermark.

## Supporting photographs

Each prompt combines the following style direction with the composition and scene in its row.

> Create ONE original photorealistic editorial photograph for Procitec Field Service Management. It is part of a cohesive photographic series set in contemporary Indian industry: natural industrial light, neutral steel and slate, restrained safety colours, accurate materials, practical site-appropriate clothing/PPE, and quiet candid moments. Eye-level documentary perspective, normal lens, realistic exposure, believable equipment. Every machine, vehicle and device is unbranded. No advertising copy, legible text, logos, watermark, montage or graphic border. Make the subject clear in the central crop.

| File | Composition | Scene |
| --- | --- | --- |
| `commissioning.jpg` | Landscape 3:2 | A commissioning engineer at a portable test trolley records an initial test result on a laptop beside a newly installed closed grey motor control center. A second engineer quietly watches the indicator panel. Side view, the trolley and panel are central. |
| `corrective-maintenance.jpg` | Landscape 3:2 | Inside a service workshop bay, a technician examines a removed, damaged pump coupling on the bench under a task lamp while a colleague checks the matching replacement part. Close documentary framing, stopped equipment in the background, focus on the two distinct mechanical parts. |
| `preventive-maintenance.jpg` | Landscape 3:2 | A maintenance technician takes a handheld vibration reading on the bearing housing of a blue centrifugal pump set in a factory pump room. The rotating coupling is enclosed by a fixed yellow guard. Low three-quarter view, precise hands and instrument. |
| `transformer-inspection.jpg` | Landscape 3:2 | From over a field inspector's shoulder, a handheld thermal imager is directed towards a fenced outdoor distribution transformer in a plant yard. A restrained thermal heat pattern is visible on the imager, natural clouded daylight, safe separation from equipment. |
| `service-contracts.jpg` | Landscape 3:2 | A service coordinator and a customer maintenance supervisor sit together at a small meeting table adjacent to the workshop, comparing a maintenance agreement folder and a paper service calendar. Candid close medium view from the end of the table; writing incidental and indistinct. |
| `retrofit-modernisation.jpg` | Landscape 3:2 | In a de-energised industrial controls workshop, an engineer in safety glasses compares an older grey motor drive module with its compact replacement on a clean workbench, backed by a closed equipment cabinet. Hands and the two devices are the focus. |
| `project-handover.jpg` | Landscape 3:2 | In a finished manufacturing utility room, a commissioning lead hands a slim equipment documentation binder to the customer's site engineer beside a newly installed guarded compressor skid. Spontaneous exchange of the binder, no staged handshake. |
| `oem-manufacturing.jpg` | Square 1:1, subject centred for thumbnail use | A mechanical assembler checking the fit of a compact unbranded industrial machine frame on an OEM assembly line. A second partially assembled machine is out of focus behind. Gearbox and assembler centered, machine visibly being built. |
| `switchboard-manufacturing.jpg` | Square 1:1, subject centred for thumbnail use | In a switchboard assembly bay, a technician in safety glasses checks the alignment of three parallel copper busbars in a freestanding unfinished and unpowered switchboard enclosure on the factory floor. Visible orderly insulator mounts, no live connections. Center the copper assembly. |
| `transformer-manufacturing.jpg` | Square 1:1, subject centred for thumbnail use | A large copper coil winding on a transformer core in a clean Indian transformer manufacturing hall. A worker in PPE observes it from the floor, not touching moving parts. Tight mid-distance view with copper and laminated steel clearly distinguishable. |
| `automation-integration.jpg` | Square 1:1, subject centred for thumbnail use | A controls integrator in safety glasses seated at a commissioning bench, working on a laptop beside a small industrial PLC training rack with neat wiring. Camera at bench height, the controls rig and integrator in the center. |
| `hvac-refrigeration.jpg` | Square 1:1, subject centred for thumbnail use | An industrial water-cooled chiller, its insulated chilled-water headers and flanged valves in a well-maintained plant mechanical room. Equipment-forward frame, one HVAC technician in the middle distance for scale, no posing. |
| `solar-energy.jpg` | Square 1:1, subject centred for thumbnail use | A field technician checking the back of a fixed-tilt photovoltaic panel table at a ground-mounted solar plant in India, long rows of panels receding behind, clear morning light. Feature the panel module as the main subject. |
| `motors-pumps.jpg` | Square 1:1, subject centred for thumbnail use | A coherent blue end-suction centrifugal pump and finned electric motor assembly on a common steel base, guarded coupling and connected flanged piping in a water plant. Tight three-quarter mechanical portrait, no people needed. |
| `service-contractors.jpg` | Square 1:1, subject centred for thumbnail use | Two visiting maintenance contractors unload a compact tool case beside their unmarked service van at the entrance to an industrial utility building, hard hats and practical workwear. Focus on crew arrival and tools in one clear moment. |
| `facility-management.jpg` | Square 1:1, subject centred for thumbnail use | A building-services engineer makes a round in a commercial facility plant room, inspecting a pressure gauge on the central chilled-water riser among insulated pipes. Distinct building-service context, frame the engineer and gauge together. |
| `epc-engineering.jpg` | Square 1:1, subject centred for thumbnail use | Two EPC engineers comparing a rolled site drawing to the installation of a finished industrial pipe rack at a customer's industrial construction site. Open yard, orderly steel columns, natural afternoon light. Pipe rack and rolled plan visible together. |
| `critical-infrastructure.jpg` | Square 1:1, subject centred for thumbnail use | An electrical specialist conducts a visual inspection of closed uninterruptible power supply cabinets in a clean data-centre electrical room. Short aisle with matching cabinets and tidy overhead cable trays. Central cabinet and specialist in focus. |
| `fire-safety.jpg` | Square 1:1, subject centred for thumbnail use | A fire protection service engineer checks the gauge on a red fire pump discharge header in a dedicated sprinkler pump house. A red centrifugal fire pump, grooved fittings and electric motor are visible. Center the red equipment as the unmistakable subject. |
| `business-owners.jpg` | Landscape 3:2 | An Indian manufacturing business owner and operations lead, in everyday office attire, discuss an after-sales service portfolio at a window overlooking their workshop. Unposed medium view, papers on table, background hints of active manufacturing. |
| `service-managers.jpg` | Landscape 3:2 | A service manager in a dispatch office talks into a headset while consulting a visit-planning board and a notebook at her desk. Through the glass a field team prepares for the day. One natural candid moment, no legible board data. |
| `field-technicians.jpg` | Landscape 3:2 | A field technician in workwear and safety glasses compares an equipment nameplate on a stopped compressor with a rugged handheld device. Low three-quarter view where the nameplate, device and technician are in the center; no readable interface. |
| `customers.jpg` | Landscape 3:2 | A customer-site maintenance coordinator sits at a workstation in a small plant office, logging an equipment service request while a colleague indicates the asset on a maintenance record. Machinery visible beyond an interior window, screen angled away. |
| `mobile-service.jpg` | Portrait 2:3 | A close field-level view of an Indian service engineer using a rugged smartphone beside a closed electrical distribution panel. One hand steadies the phone, the other selects a checklist on its screen. Natural side light, expressive real hands, understated PPE, blurred equipment in the background; keep any words indistinct. Vertical portrait 2:3 framing for a mobile field service feature. |
