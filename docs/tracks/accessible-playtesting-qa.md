# Accessible Playtesting & QA

Accessibility is an investment. Lived experience is expertise.

17 December 2026 · Open learning pathway. Pilot preparation, not a published playtest, accredited credential or validated return on investment.

## Featured partner · GameXcel

**[GameXcel](https://gamexcel.gg/) — Founding Studio pilot support**

GameXcel has offered Loptr Lab a complimentary playtest and results report through its Founding Studio initiative. Open [DUET](https://duet.loptrlab.com/) as the separate guest practice demo. The planned coordinated playtest target is Veiled Dominion after its player-owned save/resume and launcher path are verified. Use GameXcel's existing recruitment, feedback and analysis workflow, with technical findings reviewed in GitHub. Coordinate the date, announcement and approved brand assets with GameXcel before publishing the test. Activation, tester pay, report reuse and further collaboration terms are not yet verified. No private offer terms or correspondence are published here.

The learning path is free to access and does not require a GameXcel account. A platform gift is not tester compensation, and the curriculum is not a GameXcel credential or a guarantee of paid assignments.

## 1 · Learn the work

Accessibility is professional expertise, not charity. Study [Microsoft Gaming Accessibility Fundamentals](https://learn.microsoft.com/en-us/training/paths/gaming-accessibility-fundamentals/), [Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines) and [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) for web interfaces. Reuse our [accessibility guidance](../accessibility/index.html). Distinguish a defect, a barrier, a design preference and a suggestion. Automated checks complement, not replace, lived experience.

**Exercise:** describe four observations, one in each category; explain the affected task and the expected behavior. No diagnosis, specialist hardware or paid course is required.

## 2 · Design an inclusive test

Choose a task, build, device, input method, expected outcome and optional 20–30 minute timebox. Offer breaks, asynchronous participation, alternative inputs and the right to stop. Ask about functional needs rather than medical history. Check keyboard, touch, screen-reader labels and focus, announcements, contrast, zoom/reflow, non-color cues, reduced motion, captions/audio and cognitive load where relevant. Do not require all testers to cover every configuration.

**Exercise:** write three task-based test cases with expected results. Read [The Threshold](../threshold-fit.html) and [contributor safety rules](https://github.com/Loptr-Lab/training/blob/main/CONTRIBUTOR_SAFETY_AND_GOVERNANCE.md) before scoped collaboration. Agree on time, visibility, attribution, exit and compensation before work.

## 3 · Practice with DUET

**Optional foundational practice:** [Last Relay](./last-relay-mobile-prototyping.html#practice) offers a bounded mobile prototype exercise on movement, resource choices and consequences. Then continue with DUET below; neither exercise replaces paid native accessibility testing.

Open [DUET](https://duet.loptrlab.com/) in a browser as a guest. Attempt First Movement onboarding, a legal move, then available turn, invalid-move, reset and diplomacy interactions. Test whether board state, instructions and legal destinations are understandable without relying on color or vision alone. If the build lacks a feature, record that limitation rather than invent a result.

Record date, URL/build, actual OS/browser, input and assistive technology if used; record pass, fail, blocked or not tested for each case. Keep physical iPad/Safari/VoiceOver acceptance separate from automated and emulated tests. Use the existing [DUET accessibility acceptance issue #97](https://github.com/Loptr-Lab/duet-solo-hackathon/issues/97) and [rules matrix #95](https://github.com/Loptr-Lab/duet-solo-hackathon/issues/95); search existing reports before filing new issues. Use approved GameXcel sessions when available, not a duplicate campaign. Share only de-identified, consent-cleared technical findings in GitHub.

**Exercise:** complete three test cases and one actionable observation, or a documented pass with limitations. You can practice independently without enrolling in a live test.

### Sketchbook practice: when helping takes away a turn

Keep Rebirth’s established identity, relationships and playable rules intact. The gap is evidence: can a first-time player understand, before committing, what Rebirth’s move will do to an ally? Assess one warning, not the whole kit. Do not redesign the character, rebalance the aura, or write new canon.

**Start with the evidence.** The ordinary local opening D2 to D3 can immediately trigger The Fall: five friendly pieces become Veiled. That is a documented prototype outcome, not a report from a player. The local lesson is a different starting position, after an ally was already sacrificed to earn one Boon. Rebirth is on E4; G4 is in Sanctuary and G6 is outside it. Compare E4 to F5, E4 to F4, and E4 to F5 with the Boon. These are three choices from the same lesson position, not a rewrite of the standard opening. See the [scene handoff](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/d68e3ae2e08194cbf5a54981e6ae4506c41ff547/docs/design/FIRST_LESSON_RESTRAINT.md) and the [local lesson walkthrough](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/d68e3ae2e08194cbf5a54981e6ae4506c41ff547/local/README.md#presence-is-a-burden). Read the [local table baseline](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/7f6960788a8567f22eed359bde1818ff0efdffea/local/README.md) and the [Sketchbook’s existing-character handoff](https://github.com/ibloud/character-training/blob/training/character-sketchbook/CHARACTER-SKETCHBOOK.md#existing-character-submit-the-gap-not-the-baseline).

Read the local table walkthrough for keyboard instructions; on the text-only route, write your prediction first, then open the reveal to check the documented result.

<details>
<summary>Reveal the three documented outcomes</summary>

E4 to F5 Veils G6 but not G4; the Boon remains. E4 to F4 leaves G6 outside the aura and G4 protected; the Boon remains. Spending the Boon on E4 to F5 leaves neither ally Veiled; the Boon is spent.

</details>

**One deliverable.** Produce one private, portfolio-ready character-kit insert in plain text or Markdown. Link the fixture revision; identify one existing cue; record your prediction before revealing the outcome; and compare it with the source or the result you actually observed. Note who was affected, one legal alternative and its cost. If the cue failed, propose one better line. If it worked, preserve it and document one limitation. You may use the text fixture without running the build; mark it “source reviewed; runtime not tested.”

**Time and access.** Allow 20 minutes if useful: 5 to read, 10 to write, and 5 to check. Breaks, extra time and text-only work are fine; speed is not scored. No purchase, login, download, public post or third-party assets are required.

**Review standard.** Ready for review when the affected piece, alternative and cost match the fixture; the cue makes sense without color or sound; and a reviewer can repeat the check from the linked revision. Otherwise mark “revision needed” with one concrete next edit. If a test was not run, mark it explicitly; do not infer human comprehension or accessibility from a source read or a machine check.

Share only when you choose, with no personal records, third-party imagery or private production material. This is voluntary practice, not a job or a GameXcel session. A commissioned native VoiceOver check is separate paid work. ATmosphere launch and player-owned save/resume are game milestones, not required for this practice.

## 4 · Report and verify like a professional

See the [Meridian field-lab milestone](../index.html#meridian-milestone) for a real founder-led prototype review: isolate one blocked interaction, request a small repair, and repeat the affected task. An independent pointer retest completed it; physical device and assistive-technology acceptance remain open.

Use this report template for each finding:

- Task, title, URL/build, date and test environment.
- Preconditions; numbered reproduction steps.
- Expected and actual result; affected task and frequency.
- Severity: blocker (core task unavailable), major (substantial loss or difficulty), minor (limited inconvenience).
- Workaround if available; optional consent-cleared evidence.
- Existing issue, fix revision, retest result or next action.
**Worked example — fictional:** A board announces every square as “button” rather than its coordinate and state. A screen-reader user cannot select an intended square independently. Report this as a blocker for the tested interaction; suggest meaningful names and state announcements, then repeat the same test after a fix. This example is not a verified DUET defect.

**Exercise:** produce one reproducible report and a retest plan or observed retest. You do not need to write the fix. Do not publish personal records, recordings without consent or unverified diagnoses.

## 5 · Become ready for paid assignments

Package your three-case log, report, retest and a concise client-facing summary using [existing portfolio guidance](../pixie-contributors.html#work-to-evidence). A reviewer checks that another person can reproduce the result, that observations and assumptions are distinct, that the severity reflects impact and that privacy is protected. Revise once where useful. Demonstrated competence is not a new certification or guaranteed employment.

Progress from independent learning to a bounded practice assignment, then seek a separately agreed paid QA brief through [independent-work pathways](../independent-work.html), existing [Break This Build](https://break.loptrlab.com/) practice and prospective [Atmosphere](https://atmosphere.loptrlab.com/) contributor opportunities. Build repeat business through clear findings, reliable delivery and useful retests, not report volume. Paid testers should receive a written scope, rate or fee, payment date, accessibility support, rights and safe exit terms. Current open learning is voluntary; commissioned work requires agreed fair pay. XP, reputation, coins and future opportunities are not wages.

## 6 · Workforce support and flexible careers

People on fixed incomes or unable to sustain conventional schedules may need shorter assignments, remote work, flexible hours and assistive technology. In the United States, eligible SSI/SSDI disability beneficiaries aged 18–64 can explore Social Security's free, voluntary [Ticket to Work](https://www.ssa.gov/work/overview.html) through an approved Employment Network or state vocational rehabilitation agency. [WIPA benefits counseling](https://choosework.ssa.gov/library/fact-sheet-benefits-counseling-and-the-path-to-employment) helps people understand how work and earnings may affect their benefits. Minnesota learners can explore [state vocational rehabilitation](https://mn.gov/deed/job-seekers/disabilities/). Ask the responsible provider about a QA or self-employment goal, equipment, training and accommodations; eligibility and funding are individual decisions.

Outside the US, consult official local disability employment, vocational rehabilitation and benefits-advice services. Neither Loptr Lab nor GameXcel is represented here as an approved provider. No benefit protection, wage subsidy, program approval or job placement is promised; never send benefits or medical records to a studio or public issue. Referral support is separate from an employer's obligation to agree fair payment.

## 7 · Why clients should pay for accessibility QA

Clients purchase skilled analysis: finding exclusion before release, identifying unclear onboarding, reducing avoidable support and rework, and reaching players who would otherwise leave. Accessible interactions can also help people in noisy settings, with temporary injuries or on different devices. Read [W3C's business case](https://www.w3.org/WAI/business-case/) and our existing [HyperDot case study](../ai-engineering/case-studies/hyperdot-glitch.html). HyperDot illustrates disability-informed iteration, not a proven dollar return.

**Illustrative example:** A three-hour early fix compared with an estimated twelve-hour post-launch fix at $60/hour implies $540 in avoided rework. After $150 in incremental testing costs, estimated net benefit is $390. This is a hypothetical counterfactual, not a DUET result. Pay for tester time, coordination and access support; count donated platform access separately from actual cash expenditure. Avoid double counting and report uncertainty.

**Measurement exercise:** record version, sample size, task attempts/completions, barriers by severity, fix hours, actual testing costs, retest success, optional satisfaction and replay intent. Compare the same tasks before and after fixes. If opt-in longitudinal data is available, measure actual return behavior separately from intent. Report missing data and limitations. Small pilots do not establish causation or guaranteed revenue. Publish only aggregate, consent-cleared results.

## 8 · Play It Forward: one action, one measurable result

**Share what you know to help others grow. Ask for one focused action and measure the response. Be honorable.**

Our aspirational “one billion people getting paid to play” theme is inspired by [Chris Do and The Futur's 1 Billion Mission](https://thefutur.com/our-story), which aims to help people earn a living doing what they love. This is Loptr Lab's own Play It Forward interpretation, not a joint campaign, funding claim or endorsement.

Before the coordinated GameXcel test, publish evidence-led articles: (1) why disability-informed QA is worth paying for, with an illustrative cost example; (2) how a tester builds useful evidence and prepares for paid work; (3) how studios and workforce organizations can create flexible, fair opportunities. Each article has exactly one action: clients submit one scoped paid brief, learners complete one practice report, or organizations nominate one referral contact. Measure responses against the action, not likes alone.

After the test, review the actual GameXcel report with the partner, verify cost and accessibility outcomes, obtain permission to publish any partner assets or data, and share what worked and what did not through [Atmosphere Field Notes](https://atmosphere.loptrlab.com/). Use approved artwork only. Do not turn feedback into academic research without separate consent and required review.

**Outreach candidates, not confirmed partners:** [AbleGamers](https://ablegamers.org/) for recruitment and accessibility expertise; [IGDA Game Accessibility SIG](https://igda-gasig.org/) for curriculum review; vocational rehabilitation providers for referral support; [GAconf](https://www.gaconf.com/) for future evidence-led industry awareness. Approach them to build a compensated, accessible bridge, not to solicit free commissioned work.
