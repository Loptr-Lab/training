# Merchandise & Hardware Design

Turn a character or brand brief into useful, repairable physical goods. Begin with a functional requirement, then design the form, source components, cost the prototype and document exactly what the owner receives. This new career track is separate from gameplay programming; it welcomes fashion, industrial design and fabrication learners.

## Choose your level

- Level 1 — Creator OS personal handheld enclosure design (lesson below): industrial design, visual identity, accessible controls, cost and repair literacy.
- Level 2 — Creator OS tablet integration (planned separate lesson): larger display and case design, Linux/creator-shell integration, touch and assistive input, power and recoverable software; no device compatibility presumed.
- Level 3 — GerryLand venue rental and equipment stewardship (planned separate lesson): fleet management, durable rental shells, onboarding, sanitation, battery/repair logistics, offline venue networking, privacy and operating-cost modeling; no venue or legacy radio partnership presumed.
- Merchandise studio (planned parallel design exercises): wearable and accessory concepts, upcycling, sourcing, sample fitting, rights, unit-cost and manufacturing handoff.

## Design your own hardware · Creator OS handheld alpha

Level 1 · Design challenge: make a personal device someone actually wants to carry, without turning ownership into a subscription. Allow 2–4 hours for the free concept exercise and another 6–10 hours for CAD and iteration if you choose to fabricate. The Creator OS browser pre-alpha already supports My Studio → Prepare → Share, explicit local export/import and a manual handoff. A dedicated handheld companion is proposed, not implemented or physically tested. This is the design and enclosure lesson, not a game rules change or a new operating system.

Two character-led briefs (proposed form assignments, not new story canon):

- Socialite — the Grad Student: LILYGO T-Embed (standard model, not CC1101). The compact display and clickable rotary control lend themselves to a stylish invitation, source-card selection and consent review. Design a hand-friendly shell with a distinctive dial; an example is a polished obsidian body with a silver-toned rim and light engraved labels, plus one gold signal. Do not make navigation depend on tiny printed legends.
- Curator — PIXIE: M5Stack Cardputer ADV. The compact keyboard and display suggest a pocket archive console: inspect a source, enter a short annotation and prepare a draft receipt. Design a clean, repairable case with uncluttered key access: an example is matte obsidian with clear ivory legends and one small amber status accent. Do not bury the USB-C port, power control or speaker.

Use the [Loptr Lab Design Bible](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/main/docs/design/DESIGN_BIBLE.md) and its Obsidian Realm language: the near-black void, restrained grey/ivory typography and amber-gold as a signal rather than a broad fill. The [Grad Student scene direction](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/main/docs/GUEST_KINGDOM_CYPHER_CODEX.md#violets-revenge-the-candle-reforms) distinguishes her expressive wardrobe and perspective; the [existing PIXIE guidance mark](https://loptrlab.com/mayhem/#adaptive-participation) belongs to the Curator. Read these as role references, not permission to reuse a logo or copy a character. The sketch is one possible interpretation, not a mandatory look. Bring your own material, silhouette and original emblem; use only cleared assets in a public portfolio.

![Two proposed case silhouettes: the Socialite has a compact rotary control and the Curator has a keyboard; conceptual shells leave control areas exposed.](../assets/creator-os-handheld-concept.svg)
Original interface silhouette study. Not a measured enclosure, product photograph or printable geometry.

Both concepts should communicate their role at a glance through proportion, material, silhouette and tactile cues. Distinctive appearance is welcome; neither role is assigned by a purchase or someone's ability to use a small screen. A larger accessible Creator OS interface remains a route for the learning exercise and virtual experience. It does not complete a physical-only equipment task: that requires the specified actual device, rented, owned or gifted.

### Start with real mechanical references

- [LILYGO T-Embed source and shell files](https://github.com/Xinyuan-LilyGO/T-Embed) — identify the exact board and revision first. [FroggLeo's printable protective case](https://www.printables.com/model/1312376-lilygo-t-embed-case/related) is a reference; verify standard-model fit and the individual file license before any adaptation.
- [M5Stack Cardputer ADV structure files](https://docs.m5stack.com/en/core/Cardputer-Adv#structure) — use the ADV geometry, not the older Cardputer. [Yageek's FreeCAD case study with actual build photographs](https://yageek.net/case-for-cardputer-adv/) shows why a case for one revision cannot be assumed to fit another. [Unbranded replacement shell example](https://cults3d.com/en/3d-model/gadget/replacement-shells-for-m5stack-cardputer-adv-original-unbranded) has its own paid/personal-use terms.
- [FreeCAD](https://www.freecad.org/) or paper and a ruler — start with the real envelope and measured clearances; an iPad-only learner may submit an annotated sketch or use a supervised makerspace. No paid CAD app, account or hardware purchase is required for the first exercise.

### Your design assignment

1. Choose one role. Sketch two alternatives: a reversible protective cover and a replacement shell. Show front, back and side; identify screen, control reach, USB-C, power, fasteners, antenna clearance, ventilation and battery access. Mark dimensions as measured, source-specified or unknown. Do not draw a port or mechanism that the board does not have.
2. Make a paper/cardboard mock or an inert print-fit coupon from a verified drawing. Compare hand comfort, contrast, tactile orientation, one-handed operation where possible and larger text. Keep original battery, charging and protection circuits unchanged; do not obstruct cooling or radio performance. A qualified maker must review the actual assembly, material and thermal/charging safety before a powered test.
3. Map an explicit local handoff: the Socialite selects a synthetic reference and reviews what would be shared; the Curator receives only the chosen reference and prepares a local annotation. Model one accept, one decline, and one disconnected/retry case; no duplicate receipts, no automatic publishing, no credentials or personal data on a test device. Use a browser/paper mock to test the flow now. Native firmware, device-to-device exchange and hardware accessibility remain separate engineering gates.
4. Deliver an editable CAD source (or annotated concept sketch at the first checkpoint), neutral STEP and print STL/3MF when modeled, revision and measured constraints, bill of materials with vendor and date, assembly/repair notes, a render or photo with credit, and a test log. Include a license/provenance ledger and any unresolved dimensions. Never represent a render as a fitted prototype.

### Repair and maintenance boundary

Repair references: [iFixit Device Safety](https://www.ifixit.com/Info/Device_Safety), [swollen-battery guidance](https://www.ifixit.com/Wiki/What_to_do_with_a_swollen_battery), the [manufacturer’s T-Embed documentation](https://github.com/Xinyuan-LilyGO/documentation/blob/master/en/products/t-embed-series/t-embed/index.md) and the [Cardputer ADV manual](https://docs.m5stack.com/en/core/Cardputer-Adv). No exact-model iFixit teardown or safe modified enclosure has been verified. Do not open, puncture, bend, heat or replace a lithium battery as part of this lesson; stop and seek a qualified technician for swelling, damage, charging faults or unknown electrical conditions. Keep manufacturer instructions, warranty limitations and applicable consumer rights distinct. Not a repair certification or electrical safety approval.

### Ownership and optional service levels · proposed model

A user's ownership rights must not depend on their support tier. The design target is local operation, an owner-controlled backup and export, replaceable parts, and a documented route to install or rebuild the supported firmware. No mandatory cloud subscription, account, email capture, remote administration or paid access to basic functions. Users may choose current Creator OS in a browser while the dedicated devices are developed.

- Build it yourself — free access to released, appropriately licensed build files and instructions. Buy your own parts and print locally, or adapt what you already own. No promised one-to-one support.
- Build with guidance — same files and local operation; opt into a quoted coaching, fit-review, repair or setup session. Pay only for agreed time and work; no automatic renewal.
- Commission a personal build — get an itemized quote for the hardware, print/finish, assembly, firmware setup, accessible input adaptation, testing, delivery and any optional support. Accept the scope and total before anyone orders parts. Receive the device, editable deliverables where rights allow, versioned instructions, recovery information and final acceptance record.

### Budget before you build

Budget before you build · USD, checked 30 December 2026. The source lesson and paper/browser mock cost $0 with equipment you already own. For the physical pair, these two board prices are listed retail prices; print/accessory/shipping figures and labor rates are planning assumptions, not supplier quotes or a paid offer.

- [Standard T-Embed K199](https://store.rokland.com/collections/all-items-but-miners/products/lilygo-t-embed-iot-embedded-panel-for-programmable-development) $34.97; allocate $10–15 for compatible power if needed (verify included parts, manufacturer-approved battery and connector first).
- [Cardputer ADV](https://shop.m5stack.com/products/m5stack-cardputer-adv-version-esp32-s3) $29.90; its integrated battery stays intact. Total boards $64.87.
- One pair, DIY printed: $12–24 in print allowance, $5–10 fasteners/fit supplies, $10–20 shipping allowance plus the boards and power reserve above = $101.87–133.87 before tax and labor. Add 15% contingency: approximately $117–154.
- Five matched pairs (10 devices), only after one pair passes fit and safety review: five times the direct pair estimate = $509.35–669.35; approximately $586–770 with a 15% contingency. No bulk discount assumed.
- Additional paid design support, if needed: illustrative $50–75/hour, 6–10 hours of CAD/fit iteration = $300–750; one hour per device for assembly and fit checks on ten units = $500–750. With the five-pair materials reserve, approximately $1,386–2,270 before tax. Native firmware development, regulatory/product safety evaluation, tools, special finishes and full accessibility testing are additional scoped costs, not silently included.

If you use a print service, request its actual quote instead of adding both its price and the DIY print allowance; for a single case, verify the fit and charge only the agreed work. Show unit count, hours, revisions, tax/shipping, contingency, deposit/refund and cancellation terms up front. Don't collect payment or acquire inventory during this design lesson.

### Read the terms before calling it open

The [Open Source Hardware Association's best practices](https://oshwa.org/resources/sharing-best-practices/) distinguish editable source from print exports and allow commercial reuse under an open hardware license. The existing Training curriculum is CC BY-NC-SA 4.0; that is not an open-hardware commercial license. Keep third-party CAD, firmware, trademarks and artwork under their own terms. A future original hardware subproject needs its own approved license (for example CERN-OHL-P/W/S after review), complete editable sources and dependency disclosures; some chip binaries may remain proprietary. No licensing policy changes or certification claims are made here.

Plain-language terms to propose: the physical purchase is yours after agreed payment; help is optional; we state supported and unsupported changes, return/repair and warranty terms in writing, and preserve applicable consumer rights. We do not sell or reuse your data or enable access without your permission. You can leave and keep your device and exportable work. Any commissioned rights, portfolio credit, support duration and cancellation costs need a separate written agreement; actual sales, warranties, tax, entity and product-safety terms await qualified review. No charge or order is activated by this lesson.

### Portfolio acceptance checkpoint

Submit an original concept with two alternatives, measurable interface constraints, cited CAD/source permissions, a cost sheet, accessible-use and repair checks, and one reviewed mock handoff. Score readability/character fit, fit/repairability, accessibility, source portability and clarity of ownership terms (0–2 each; 8/10 suggested for design review). Present the original sketch against the revised design, what you learned, and an estimated or actual cost with its date. You retain your original portfolio work subject to the documented licenses and agreed portfolio permissions; no employment or studio assignment is promised. Missing safety, rights or consent evidence blocks a powered prototype regardless of score. Passing a design review is not a tested device, a paid assignment, certification or approval to manufacture.

Continue with the [Creator OS pre-alpha](https://ibloud.github.io/pixie-creator-os/), [Creator OS source and capability boundaries](https://github.com/ibloud/pixie-creator-os), and [PIXIE Device Stewardship hardware pathways](https://github.com/ibloud/pixie-device-stewardship/blob/main/docs/HARDWARE-PATHWAYS.md). The separate GerryLand venue rental and Gods of Mayhem game-rule prototypes are not being changed. Concept brief by Dominique Devereaux; AI-assisted lesson preparation, 30 December 2026.
