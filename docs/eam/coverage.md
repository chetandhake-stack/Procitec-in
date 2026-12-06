# EAM website content and artwork

The EAM overview and four linked topic pages cover the two supplied briefs. This record identifies where their material appears and how to check claims before revising the public copy. The existing pricing page has its own content and route.

## Content map

| Source material | Public destination |
| --- | --- |
| Product introduction, EAM at a glance, six positioning pillars, business benefits, operating lifecycle, reasons to choose EAM, demo and application entry | EAM overview, CNC-01 example, topic buttons and lifecycle |
| Asset register, digital identity, nameplates, photos, technical specifications, hierarchy, relationships, electrical SLD, documents, QR access and traceable asset history | Asset records & relationships |
| Asset-linked Support Requests with priority, register status, preventive and breakdown work orders, shutdown preparation, spares, tools, recurring maintenance, calendar, inspections, templates, evidence, SOP knowledge, assignment notices and drawn acknowledgement | Maintenance & inspections |
| Manual meters, custom parameters, condition monitoring, warning and alert limits, dashboards, historical trends, digital reports, downtime, adoption and QR use | Equipment readings & reporting |
| Eight asset categories, industry examples, intended organisations, six practical scenarios, fifteen role perspectives, traditional and digital workflows, multi-site access, cloud and mobile PWA | Applications, industries & teams |
| EAM and CMMS, EAM and FSM, non-commercial buyer FAQs | Overview with a link to FSM, plus specific FAQs on each topic page |
| SEO, illustrations, suggested navigation and calls to action | Canonical URLs under the existing EAM route, descriptive titles, page-specific FAQs, breadcrumbs, responsive local images, contextual buttons and both existing sitemaps |

The second brief contains multiple drafts. A capability repeated across drafts has one primary explanation. Earlier and later variants of the sample dashboards appear separately. Original headlines, alternate slogans and draft navigation are editorial options. The site uses the approved project vocabulary and route structure.

Sources are the [asset-lifecycle brief](https://chatgpt.com/s/t_6b129fb59158819193e318a34ccaf668) and [detailed webpage and visual brief](https://chatgpt.com/share/6b12a05b-caf8-83ee-8b53-145ab5da6194).

## Illustration record

The overview’s “Explore Procitec EAM” section uses one [CNC-01 production-cell illustration](../../src/assets/eam/details/cnc-01-production-cell.webp) for all four topic links. The built-in ImageGen tool used the walkthrough’s [CNC-01 tag image](../../src/assets/eam/details/cnc-tag.jpg) as a reference.

<details>
<summary>Production-cell illustration prompt</summary>

Create a wide landscape technical editorial illustration of CNC-01, an enclosed grey CNC milling machine, in one continuous isometric cutaway of an industrial machining cell. Use the supplied nameplate photo as the machine reference. Show the navy CNC-01 tag on the closed front guard, a closed electrical supply cabinet with visible conduit to the machine, a technician in safety glasses checking a handheld tablet outside the guard, and a small trend line on a panel meter. Include the adjacent production aisle for context. Clean, realistic industrial illustration with restrained blue and grey colours, soft shadows, a pale background and generous margins. Keep the machine, technician and cabinet within the central horizontal band for a shallow mobile crop. Only legible text: CNC-01 on the equipment tag. No floating labels, titles, icons, frames or collages.

</details>

The three generated source files from the detailed brief are preserved at their original resolution in [source-artwork](source-artwork/). The website uses responsive crops, illustrated indexes and HTML descriptions so that the mockups’ headers, painted buttons, fictitious screens and unverified claims do not become product controls or promises.

| Original | Public treatment |
| --- | --- |
| [Overview concept](source-artwork/overview.png) | Plant engineer on the overview, spare parts on Maintenance, supported feature and industry scenes in the illustrated indexes |
| [Feature collection](source-artwork/features.png) | All sixteen original tiles in the pages. Row 1 has field engineer, identity, hierarchy, QR. Row 2 has request, assignment, planned service, inspection. Row 3 has SOP, dependencies, meter entry, documentation. Row 4 has calendar, analytics, mobile work, multi-site. |
| [Product concept](source-artwork/product.png) | Feature scenes, SLD, history, notifications, access roles, cross-device illustration, eight equipment and industry thumbnails, site illustrations and the process-plant closing banner. Core functions, benefits, role icons and calls to action are expressed as accessible page content. |

The Use Cases hero uses a retouched four-site photographic collage with vector location pins and connectors in EAM blue. The full asset hierarchy diagram uses lossless artwork to preserve its location, category and relationship colors.

The mobile hero uses a dedicated 4:5 image. The desktop hero shows the same CNC-01 tag in landscape. Applications pairs its paper-to-digital comparison with a two-scene pump illustration. Asset records includes eleven captioned QR examples in source order. The [asset-specific SOP form](../../src/assets/eam/details/asset-specific-sop-form.png) on Maintenance is an unmodified product screenshot from the EAM repository, `tests/snapshots/asset_sop_layout/asset-sop-edit-form-create-1024.png`. The matching `tests/test_asset_sop_layout_playwright.py` captures the actual form after opening it in Asset Details. The QR walkthrough and dashboards are illustrations.

The [reference-image inventory](image-references.md) records the first brief’s third-party search photos and software examples, including all eleven items in its QR gallery. The website represents their subjects with the supplied generated imagery, existing project-generated scenes or new generated equivalents. None of those third-party photos or interfaces is embedded.

| First-brief reference group | Reference subjects represented | Public illustrations |
| --- | --- | --- |
| Hero, digital identity and QR | Supervisor at switchgear, equipment profile, work at the machine, tag, phone and job form | CNC-01 hero and sequence, switchboard QR example, asset record illustrations |
| Applications | Switchgear and protective relays, planning/KPIs, thermography, energy meters, chillers, fire inspection, electrical documentation, project planning, analytics | Six operational scenarios, technical-document image, calendar and dashboard illustrations |
| Asset categories | Electrical, rotating, machine tools, utilities/water treatment, instrumentation, conveying and lifting, civil infrastructure, maintenance tools | Eight individual generated equipment portraits and original category strip |
| Organisations and industries | Manufacturing, automotive, data centres, pharma, food, process, steel, cement, renewables, power, commercial facilities, hospitals, logistics, transport, electronics | Industry examples on Applications. Additional examples cover water and wastewater, institutions and hospitality. |
| Team roles | Business management, plant supervision, planners, reliability engineers, operators, inspection and utility teams | Role and task examples on Applications |
| SOP, condition and mobile | Switchgear inspection, equipment-side information and maintenance dashboard | Inspection checklist and SOP examples, device illustration, reading chart and illustrated dashboard |

Two new ImageGen collections fill the industry and category subjects. The industrial scenes show sixteen settings. The eight equipment portraits use a white background and consistent viewing angle. They are illustrative and do not depict customer deployments. The public site uses local WebP assets and no remote image services.

<details>
<summary>Image prompts for the QR walkthrough and maintenance comparison</summary>

The built-in ImageGen tool produced the following artwork in [the EAM detail assets](../../src/assets/eam/details/).

**cnc-qr-landscape.webp** (previous CNC-01 desktop hero as reference)

Edit the supplied CNC-01 hero photograph into a realistic 3:2 landscape industrial editorial photograph, composed for both a desktop hero and a tight 4:5 mobile crop of the same moment. Move the camera just behind and to the left of the technician’s right shoulder. A portion of his navy shoulder, white hard hat and safety glasses frames the right edge. Keep the grey enclosed CNC milling machine, navy nameplate and natural factory light. The worker holds a normal thin black touchscreen smartphone vertically at arm’s length, one hand around the edges, aiming its rear camera at the QR tag on the closed machine door. The observer clearly sees the bright FRONT screen of the phone, almost straight on. Show a convincing live camera view of the SAME machine door and the SAME black-and-white QR code, with four simple scan brackets around the code. The phone is offset to the right of the physical QR label so BOTH codes are plainly visible side by side. Place a prominent navy plate reading exactly “CNC-01” directly above the physical QR tag. Make all three subjects large and sharp at web thumbnail size: phone display, printed QR code, CNC-01 nameplate. Keep all three together in the central half of the wide photo with some breathing room; the shoulder enters from the right. Natural proportions, crisp industrial photography. No dashboard, text overlays, beam effects, watermark or website framing.

**cnc-qr-portrait.webp** (updated landscape hero as reference)

Adapt the supplied over-the-shoulder CNC-01 scanning photo into one tight PORTRAIT editorial photograph for a 4:5 smartphone website hero. Reframe the SAME moment, technician, hand, thin modern black smartphone, neutral grey CNC enclosure, blue CNC-01 plate and QR tag under it. Use the reference as the continuity guide. The viewer looks over the technician’s shoulder; the edge of his white hard hat and safety glasses is visible at the upper right, with his navy shoulder at the lower right. Make this composition fit by bringing him close to the camera at the right edge. On the left-middle, show the whole printed physical black-and-white QR tag and the whole navy nameplate above it reading exactly “CNC-01”. Beside the tag on the right-middle, show the whole front touchscreen of his upright smartphone. Its live camera preview shows the machine’s printed QR tag between four scan brackets. The phone’s rear camera points at the machine. Keep enough separation so the phone does not cover the physical label. The physical QR, nameplate and illuminated phone screen must be large enough to read together on a 320px phone display. Keep all essential elements inside the middle 75 percent of frame height, with spare headroom and footroom for a 4:5 crop. Natural light and authentic factory photography, no website framing, dashboard, watermarks or editorial overlays.

**reactive-planned-maintenance.webp**

Wide landscape 16:9 paired industrial editorial illustration, two equal adjacent scenes of the same blue industrial pump and electric motor with closed coupling guard. Left, a technician in safety glasses responding to a stopped pump, consulting a paper call-out sheet beside the machine. Right, a technician in safety glasses doing a planned visual inspection of the same pump with a tablet and a neatly staged spare bearing on the cart. Both technicians are outside all guards. Realistic consistent industrial photography style, unobstructed assets, understated neutral plant lighting, no typography, labels, logos, captions, legible screen UI or graphical overlays.

**QR gallery crops** — qr-nameplate.webp, qr-documents.webp, qr-work-list.webp, qr-mcc.webp, qr-pump-valve.webp and qr-disconnect.webp.

One 3-column by 2-row contact sheet of SIX separate realistic landscape industrial equipment photographs, equal size, full bleed, aligned to an exact regular grid with no gutters, captions or labels. Row 1 left: a durable riveted QR asset nameplate close up on a weathered industrial machine housing. Row 1 centre: a technician holding a closed technical folder beside a tagged equipment cabinet; documents and tag together. Row 1 right: a technician comparing the physical tag on a machine to a work list on a clipboard. Row 2 left: a long low-voltage motor control centre line-up with closed cubicle doors and a small asset tag on one feeder. Row 2 centre: an industrial centrifugal pump with an adjacent handwheel valve and a small metallic identification tag. Row 2 right: close-up of a closed grey industrial electrical safety disconnect enclosure with an external red rotary handle and an asset label, no hands touching it. Industrial editorial photography, authentic hardware, restrained neutral colours, consistent light. Individual panels should crop cleanly on grid lines and have centred subjects. No vendor logos, watermarks, named software or readable text.

</details>

### Source diagrams and charts

Re-authored diagrams use text, HTML and SVG so the labels remain accessible. Repeated drafts of a diagram share a destination.

| Source | Figure in chat order | Destination or equivalent |
| --- | --- | --- |
| First | Eight-stage registration-to-improvement flow | Overview operational lifecycle |
| First | Eight information spokes around digital asset identity | Asset records, identity grid |
| First | Plant, shop, line, cell and asset hierarchy | Asset records, hierarchy and full plant diagram |
| First | Transformer, LT board and MCC, motor, pump and PLC dependency network | Asset records, single-line and pump dependency views |
| First | Seven-day transformer temperature with two thresholds, minimum, average and maximum | Readings, temperature trend |
| First | Six-month planned/completed chart and 100-work-order status chart | Readings, first illustrative dashboard |
| First | Equipment lifecycle joining EAM and FSM | Overview, equipment owner and service provider diagram |
| Second, first draft | Six steps from digitising to improvement, electrical feed from transformer to pump/motor/compressor | Applications, six-step site introduction. Asset records, transformer → switchboard → MCC → pump, motor and compressor. |
| Second, revised draft | Physical-to-digital switchboard, connected distribution/utility/control branches, two-shop hierarchy, register-to-retire lifecycle | Asset records, QR route, two-shop hierarchy, production line and cooling feeds, and control panel → process system. Overview, seven-stage physical lifecycle. Maintenance, seven-step routine from digitising to improvement. |
| Second, detailed draft | Multi-shop tree, branched single-line view, eight-stage operational cycle, electrical/utility/control network | Asset records, shop hierarchy and production-machine dependencies. Readings, the eight-stage operating cycle with an inspection after maintenance. |
| Second, detailed draft | Completed/pending monthly activity and work distribution by type | Readings, second maintenance review. July–November counts, the 55/30/15 sample and 94% illustrative PM completion are separate from the first dashboard. |
| Second, detailed draft | Desktop, tablet, phone; owner–supplier diagram; mobile equipment profile and actions | Applications, device and task comparison. Overview, EAM/FSM diagram. Asset records, QR and equipment actions. |

## Feature claim checks

The checks used the local EAM product repository. Paths below are relative to that repository. Report figures, equipment tags, threshold values and illustrative service records on the public pages are examples.

| Claim or proposed wording | Owning evidence | Public wording decision |
| --- | --- | --- |
| Digital identity, tenant and site boundaries, roles, documents, QR actions, mobile and PWA | `docs/IMPLEMENTATION_STATUS.md`, `app/templates/asset_qr_landing.html`, `app/models/asset.py`, `docs/EAM_IBM_MOBILE_PWA_IMPLEMENTATION_2026-09-12.md` | Authenticated access, scoped by role/site. Supported PWA devices. Decommissioned status. |
| Physical status and QR fault reporting | `app/static/ui.js`, `app/templates/asset_qr_landing.html`, `app/static/js/asset_details.js`, `app/static/js/eam_support_requests.js` | Active is the displayed asset status. Asset Details → Asset Context → Support opens the Support Request action. The form is New Support Request. The register filters are Open, In Progress and Closed (including cancelled requests). |
| Inspection observations and conclusions | `app/modules/inspections/schemas.py`, `app/templates/inspection_execution.html` | Needs Attention is an observation status. Inspection priority, conclusion and next action are separate fields. |
| Equipment links and SLD | `app/models/asset_relationship.py`, `app/services/asset_sld_service.py` | Recorded power/feed, compressed-air, control, dependency and monitoring links. Read-only electrical view. |
| Maintenance, job preparation, completion notes and signatures | `app/modules/work_orders/execution_service.py`, `app/modules/work_orders/template_service.py`, `app/modules/spare_parts/service.py`, `app/models/spare_part_stock_movement.py` | Planner arranges follow-up. Job tasks, spares, optional configured end-user signature and captured time. |
| SOPs and inspections | `app/services/global_sop_service.py`, `app/services/asset_sop_service.py`, `app/templates/inspection_templates.html`, `app/templates/inspection_execution.html` | Tenant-wide Global SOP creation, revision and approval, assignment to assets in the same category, asset-specific procedures, inspection templates, observations, evidence and findings. |
| Due work and notifications | `app/services/dashboard/activity_calendar_service.py`, `app/templates/inspection_schedule.html`, `app/services/dashboard/maintenance_due_service.py`, `app/services/notification_service.py` | Operations Calendar groups site records by last update. Maintenance Due and Inspection Schedule present planned dates. In-app events include work assignment, due inspections and critical inspections. |
| Manual meters, operating conditions and adoption | `app/services/component_meter_reading_service.py`, `app/models/meter_definition_parameter.py`, `app/static/js/asset_details.js`, `app/services/usage_service.py` | Component readings with configured numeric units, warning and alert limits. Scoped usage and QR analytics. |
| Reporting and comparison | `app/services/dashboard/`, `app/templates/analytics_reports.html`, `docs/IMPLEMENTATION_STATUS.md` | Site-scoped summary, status, trend and available exports. Sample dashboards are illustrative. |
| External integrations, automatic request conversion, automatic work generation, offline work execution, guaranteed savings or compliance | Generated mockup labels; local scope and remaining work in `docs/IMPLEMENTATION_STATUS.md` | Excluded as advertised features. Operational benefits describe what a person can do with the available records. |

The unchanged standalone pricing page has an independent route and remains in both sitemaps. The five editorial pages exclude pricing copy, buttons, FAQ entries and metadata.
