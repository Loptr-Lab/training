# Last Relay: start where you are

27 December 2026 · Founder-led learning milestone · AI-assisted implementation · Educational review, not commercial release.

<div class="section" aria-labelledby="milestone">

## A milestone: start with the device you have

On 27 December 2026, Loptr Lab founder Dominique Devereaux used an iPad to turn a bounded, original gameplay brief into **Last Relay**, a shareable browser prototype. The human design decision came first: two valid choices, one limited resource, and consequences that can be understood without combat or a countdown. AI assisted implementation; the founder directed and tried the experience. Independent browser play verified both endings and reset. This is a development milestone, not a shipped native game, a commercial clearance or a claim that all players can use it.

We are choosing the work before buying equipment. Our goal is to reduce the distance between a creative decision and something a human can evaluate.

<figure>
<img src="../assets/last-relay-practice.svg" width="1120" height="520" alt="Instructional diagram: start at bottom, choose free exit at upper left or restore the beacon at upper right by spending at least two energy. Three obstacles lie between. The decision produces different outcomes." />
<figcaption>Original learning diagram of the Last Relay brief; not a vendor screenshot or a live game.</figcaption>
</figure>

</div>

<div class="section" aria-labelledby="brief">

## 1 · Scope the prototype

**Copyable practice brief:**

> Build a small, original, single-player 3D gameplay prototype using simple geometric placeholders. A player navigates one arena with an energy-consuming dash and a choice of one upgrade: longer dash or faster recharge. Reach the exit or spend the remaining energy to restore a stranded beacon. Show the consequence clearly. Include large touch controls, keyboard controls, high-contrast status text, no reliance on color alone, and a reset button. No external assets, music, copyrighted characters, multiplayer, account requirements for play, or unapproved spend. Test movement, energy consumption, recharge, each modifier, both endings and reset.

Make four choices before building: top-down camera; independent directional, Dash and Interact controls; exit or restoration as valid endings; navigate and choose one modifier. Use keyboard and touch as alternative inputs. Start with placeholders; no private canon or third-party recordings.

Try it with any suitable tool. [Aura Mobile's public documentation](https://www.tryaura.dev/documentation/aura-mobile/) and [Slices reference](https://www.tryaura.dev/documentation/slices/) describe one optional approach. No account, subscription or new equipment is required for the text-based exercise below.

</div>

<div class="section" aria-labelledby="art-direction">

## Visual direction · Relay at Dusk

![Relay at Dusk concept board: dark navy arena outlined in ivory, brass rover, mint circular beacon and lavender rectangular exit with distinct silhouettes.](../assets/last-relay-palette.svg)

Original palette study; not a game screenshot. Do not change the Training site palette. Navy background `#101828`, arena `#26384A`, ivory text and arena outline `#F8F3E6` (10.85:1 against arena), brass rover `#EBD27F` (8.05:1), mint beacon `#66D9BE` (7.00:1), lavender exit `#C6ABFF` (6.11:1), white focus `#FFFFFF` (12.02:1), salmon low energy `#FFB3A9` (7.03:1). Flat-color contrast is not rendered-scene validation. Label distinct shapes and use numerical energy and text outcomes; retest grayscale, lighting, keyboard and reduced motion.

- [Quaternius Ultimate Space Kit](https://quaternius.com/packs/ultimatespacekit.html) (CC0): [Rover](https://poly.pizza/m/tzOLXetacM) and [Roof Antenna](https://poly.pizza/m/Fbdg52kqJ6) (each CC0, FBX/glTF). Start with these two only and original geometric pads.
- [Quaternius Modular Sci-Fi Megakit](https://quaternius.com/packs/modularscifimegakit.html) (CC0 free subset): later environment candidate; no purchase.
- [Poly Haven Metal Plate](https://polyhaven.com/a/metal_plate), Rob Tuytel ([CC0](https://polyhaven.com/license)): optional lightweight texture.

Record creator, exact URL, included license, download date, version/hash, modifications and credit. [Quaternius FAQ](https://quaternius.com/faq) explains per-pack licenses. No third-party files imported, purchased or uploaded; verify included license before import. Hold vendor uploads until evaluation and data-use conditions are clarified.

</div>

<div class="section" aria-labelledby="practice">

## 2 · Test choices and consequences

Start from full energy. Navigate to either pad by moving around obstacles. Choose an upgrade and record which one; use Interact at a destination. The free exit leaves the beacon offline. With at least two energy, restoring the beacon spends the remaining energy. Reset and try the alternative. Do not confuse reaching a pad with completing an ending.

**No-account route:** use the diagram and brief to predict both endings, write three cases and identify one unclear cue. Alternatively practice a reproducible interaction in [DUET](https://duet.loptrlab.com/) through our existing [accessible QA practice](./accessible-playtesting-qa.html#qa-3). Do not claim runtime verification from a diagram or a screenshot.

</div>

<div class="section" aria-labelledby="evidence">

## 3 · What we validated

Movement and route  
**Observed.** Founder moved the player on iPad and reached both pads; independent browser play also reached both.

Upgrade selection  
**Observed selection; effect magnitude not measured.** Faster recharge and Longer dash were selected in separate browser runs; selecting one locked the other.

Beacon outcome  
**Observed.** Reached beacon with 3/3 energy; interacted; energy fell to 0/3 and beacon restored.

Exit outcome  
**Observed.** Reached free exit with 3/3 energy; interacted; evacuated and beacon stayed offline.

Reset  
**Observed.** After beacon restoration, Reset restored full energy and both available upgrade choices.

Dash depletion, recharge timing and modifier effects  
**Not yet verified.** Measure separately rather than infer from upgrade selection.

Keyboard, enlarged text, native VoiceOver and sustained performance  
**Not tested end-to-end.** Separate tasks; accessible labels observed in browser, but device and assistive-technology acceptance not established.

Initial barrier: tracking a small player amid similarly valued surfaces was difficult. Fullscreen made the arena larger; it is not a substitute for a high-contrast player outline, scalable labels, alternate inputs and independent screen-reader testing. Retest after any change. Keep the private screenshots, exact device and version record for future review; no vendor benchmark is being published.

</div>

<div class="section" aria-labelledby="decision">

## 4 · Commercial and rights gate

**Recommendation: evaluate only; do not commit to a new paid plan or commercial production.** Public pricing reviewed 27 December 2026: Aura advertises a two-week card-free trial with \$10 premium credit. The current web Indie offer is \$10/month or \$120/year; three months at that rate are \$30 before taxes, assuming the rate continues. Pro lists \$40/month (\$360/year standard annual); Ultimate \$200/month (\$1,800/year standard annual). A first-year promotion is separate from standard renewal. Verify the actual checkout and usage ledger; app-store prices may differ. Credits are allowances, not cash, and actual prototype consumption is not verified. Do not enable overages or buy a plan without written budget approval.

Track cash paid, premium credits consumed, human time, and any separate compute, engine, hosting and paid QA costs. Budget per accepted mechanic = (cash fees + incremental compute and paid QA) divided by accepted mechanics; log staff time separately and use a defined labor rate if estimating fully loaded cost. Example only: \$30 of subscription over six accepted mechanics is \$5 each before labor, testing, infrastructure or other fees.

TribeVR's [December 2 terms](https://www.tryaura.dev/terms-of-service/) (§§1.4, 4.2, 5.4–5.5, 8–10) assign the provider's interest in output to the customer where law permits, but retain rights for data processing and default training. Opt-out does not revoke previously granted training rights. The free Auto Mode routing can use a third-party training provider; opt-out routing consumes premium credits. The [November 29 privacy policy](https://www.tryaura.dev/privacy-policy/) and [support details](https://www.tryaura.dev/support/) describe data use and separate erasure requests. Do not submit proprietary materials, customer records or personal data. Output assignment is not a guarantee of copyright, exclusivity or third-party clearance. Section 4.1 also references a valid Unreal developer license; confirm how this applies to cloud-only mobile and Unity users. Review the engine license and all exported third-party components separately.

The terms limit evaluations to internal use and restrict publication of vendor performance information. The public sharing feature and the preview terms warrant written clarification before distributing an evaluation game link, app screenshots or vendor-specific tutorial to a training audience. This lesson publishes the original design principles and uses an independent schematic; keep vendor evaluation evidence in the private review pack until clearance. Do not resell access, share an account or imply a partnership. [Public pricing](https://www.tryaura.dev/about/) · [Usage and limits](https://www.tryaura.dev/documentation/pricing-explained/). This is a practical purchasing review, not legal advice.

**Shipping evidence:** Aura’s [Sinn Studio case study](https://www.tryaura.dev/updates/sinn-studio-aura-unreal-ai-agent-case-study/) reports use during development of ZOMBONK. [Meta Quest's official listing](https://www.meta.com/experiences/zombonk/25025367783800588/) independently confirms its 10 December 2025 Early Access release; it does not independently validate the vendor's time-saving claims or game profitability. This is encouraging precedent, not a guarantee.

</div>

<div class="section" aria-labelledby="break-this-build">

## 5 · Break This Build 2027: from practice to handoff

Use this as a bounded introductory exercise within our [existing 2027 pathway](../independent-work.html#break-this-build-2027), not a new platform or recruitment campaign. Start with the existing training brief, save design decisions, test one core task and produce a reproducible finding. Return the finding to [the existing QA portfolio path](./accessible-playtesting-qa.html#qa-5) and [PIXIE’s work-to-evidence flow](../pixie-contributors.html#work-to-evidence).

1.  **Discover and choose:** understand the project and select one task fitting the device and skills.
2.  **Practice:** use the original brief or equivalent no-account route, then document a test, improvement and retest.
3.  **Evidence:** record actual build, environment, input, expected and observed outcome, severity, cost, source and permission. No sensitive participant records; separate machine tests from lived experience.
4.  **Opportunity:** submit one scoped proposal through [Break This Build](https://break.loptrlab.com/). Paid testing requires a separately agreed rate, time and accommodations. Free practice is optional; it does not confer employment or membership.

The January community host and GameXcel schedule remains unchanged. If accepted, one small isolated Temperance mechanic could be the next learning assignment; the [existing browser rehearsal](https://ceo.loptrlab.com/Paragon-Reborn/play/) remains the baseline. Do not fork or migrate the game. A later native Unreal or Unity build requires a compatible connected desktop project, backed-up source, an approved export plan, review of generated code and dependencies, and human device testing. A Slice export is documented as a starting point, not a one-to-one port; we have not tested that export.

### Practice assignment: verify, improve, retest

1. Move by touch and keyboard independently; check direction, collision and player visibility.
2. Dash from full energy; log energy before, just after and after recharge. Repeat from identical starting conditions with each modifier.
3. Test both beacon outcomes (sufficient/insufficient energy), free exit, and reset after each ending.
4. Test enlarged text, focus order, non-color cues, touch targets and reduced motion; native screen-reader evidence requires a tester using usual hardware/settings.

Private cost log: date, build/version, credits before and after, actual cash charge, human minutes, accepted mechanic. Unknown consumption stays blank; no spend approved.

Use one concrete deliverable: a private test record with three reproducible cases, a barrier or reasoned pass, and a retest plan. Let the reviewer decide whether the evidence is ready; speed and AI usage are not the score.

</div>

[Continue to game development](./game-development.md) · [Accessible playtesting & QA](./accessible-playtesting-qa.md)
