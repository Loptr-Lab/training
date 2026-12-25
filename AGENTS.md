# Repository instruction entry — Loptr-Lab/training

Scope: this repository. Contributor learning, candidate exercises and public project pathways; not the production game engine.

Before work, explicitly read the [shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md)
(or `docs/ECOSYSTEM_INSTRUCTIONS.md` in a locally available `ibloud/ibloud.github.io` checkout),
then the local sources below and any applicable nested `AGENTS.md`.
A link does not automatically load or inherit instructions. The shared source was merged through portfolio PR #59; read current main. If unavailable,
identify the gap and stop only work dependent on it; do not fabricate its contents.
Local security, privacy, canon, license, tests and release authority remain local.

## Local essentials and sources

Preserve candidate signatures, mandatory tests and evaluation contracts. Training completion is not employment, membership, compensation or production access. Keep sensitive evidence private; staged access and written scope apply. Do not reconstruct the held Companion backend or create competing directories.

Read: [README.md](README.md), [CONTRIBUTING.md](CONTRIBUTING.md), [ROLE_IN_ECOSYSTEM.md](ROLE_IN_ECOSYSTEM.md), [CONTRIBUTOR_SAFETY_AND_GOVERNANCE.md](CONTRIBUTOR_SAFETY_AND_GOVERNANCE.md), [RESEARCH_AND_CANON_BOUNDARY.md](RESEARCH_AND_CANON_BOUNDARY.md), [LICENSE.md](LICENSE.md).
Inspect existing changes, open issues/PRs and unpublished work before creating a duplicate.
Use the current contribution entry in README and the local contribution policy where present;
record ideas as proposals, not automatic assignments. Identify exact source conflicts and
preserve behavior; do not invent precedence or relax a hold.

## Visual authority and layout contract

- Read the [Loptr Lab Design Bible](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/main/docs/design/DESIGN_BIBLE.md) and [shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md) before styling. Preserve Training's accessible palette and typography tokens in `docs/training.css`, including light/dark and enlarged text.
- `docs/training.css` is this repository's single authoritative stylesheet. Do not add inline styles, embedded stylesheets, per-page CSS or duplicate override chains. Keep the shared gutter and shell aligned; text must fill its assigned content panel or grid column. Do not put a narrower max-width on general paragraphs, headings, featured content or sections inside an already bounded shell. Explicit reading/report layouts may retain an intentional measure if the whole reading container is aligned. Do not stretch forms, media or gameplay controls without a functional reason.
- Follow the approved audience-first Material 3 adaptation without replacing the local palette: Start → Choose your work → Practice → Portfolio evidence → Opportunities. The default learner content uses at least 20 CSS px; use a neutral inverse primary action and gold as an accent. The static build-time `scripts/training-learning-layout.cjs` owns the consistent Training navigation and one stylesheet cache key; do not add visible breadcrumb trails. Use it for new learner pages, preserve local navigation and print-only evidence.
- Inspect the parent layout and computed styles at representative desktop/tablet/mobile widths (including enlarged text); verify full panel use, no page-level horizontal overflow, focus, keyboard and screen-reader semantics. Physical iPad/Safari/VoiceOver acceptance remains tester work. Record what was actually tested.
- The branded route is served from `Loptr-Lab/veiled-dominion-engine/training/`. Its `training/training.css` is a shared production asset intentionally preserved by `scripts/sync-training-site.py`, not an automatically synchronized copy. For shared styling changes, review the production asset and its Field Notes/Mayhem users separately. Verify the exact source SHA, rendered preview, and canonical production route through the existing publication procedure. Do not edit generated curriculum independently or claim a source merge publishes the branded site.

## Existing work

Existing work: [navigation PR #52](https://github.com/Loptr-Lab/training/pull/52), [local library PR #55](https://github.com/Loptr-Lab/training/pull/55), [coordination issue #42](https://github.com/Loptr-Lab/training/issues/42). This entry creates no replacement pathway.

## Checks and release boundary

Commands confirmed in local scripts/configuration (not a claim of current passing results):

- `npm run typecheck`
- `npm test -- --runInBand`

Public training URL is documented; workflow/configuration and live acceptance must be checked separately. Current review URL unverified.
No merge, deploy, release, DNS, authentication or infrastructure change is authorized
by this instruction structure. Preserve existing palettes, symbols, stylesheet ownership,
privacy and governance gates. Report committed documentation, checks, previews, merged
source and observed live behavior separately. Automated checks do not establish physical
iPad/Safari/VoiceOver acceptance. MCP tools do not automatically discover or enforce this file.

No nested AGENTS.md was found in the inspected revision; add one only for materially different directory requirements.
