# Float Chess: from prototype to playable experience

**Case study · 10 December 2026 · Source-based exercise, not a new game or canon.**

The October 11 standalone prototype is a preserved historical artifact. On December 10 it was mistakenly promoted from an old draft even though a more complete successor existed. This exercise turns that rework into learning evidence. Do not maintain or republish the old interface as a game. The archive remains in the owning repository's Git history; training links to it rather than copying it.

- [October 11 archived source (immutable commit)](https://github.com/ibloud/violets-revenge/blob/967ee63d74829f2ca1fdd7a3c6eb9f15bf747ebf/float-chess.html)
- [December 10 PR history and repair](https://github.com/ibloud/violets-revenge/pull/45)
- [Maintained Float Chess practice](https://ibloud.github.io/sewers-and-shadows-bot/float-chess.html) and [Derry chapter](https://ibloud.github.io/sewers-and-shadows-bot/)
- [Maintained engine](https://github.com/ibloud/sewers-and-shadows-bot/blob/7fcd1de0fe0dc23ed411754f3361043e1698f9e5/bot/float-chess-engine.js), [session](https://github.com/ibloud/sewers-and-shadows-bot/blob/7fcd1de0fe0dc23ed411754f3361043e1698f9e5/browser/session.js), [interface](https://github.com/ibloud/sewers-and-shadows-bot/blob/7fcd1de0fe0dc23ed411754f3361043e1698f9e5/browser/app.js), [page](https://github.com/ibloud/sewers-and-shadows-bot/blob/7fcd1de0fe0dc23ed411754f3361043e1698f9e5/browser/float-chess.html), [story boundary](https://github.com/ibloud/sewers-and-shadows-bot/blob/7fcd1de0fe0dc23ed411754f3361043e1698f9e5/browser/encounter.js), [build](https://github.com/ibloud/sewers-and-shadows-bot/blob/7fcd1de0fe0dc23ed411754f3361043e1698f9e5/scripts/build.js), [tests](https://github.com/ibloud/sewers-and-shadows-bot/blob/7fcd1de0fe0dc23ed411754f3361043e1698f9e5/test/session.test.js), [browser smoke test](https://github.com/ibloud/sewers-and-shadows-bot/blob/7fcd1de0fe0dc23ed411754f3361043e1698f9e5/test/browser-smoke.cjs), [resignation PR](https://github.com/ibloud/sewers-and-shadows-bot/pull/9).

## Learning objectives

Explain mechanics versus presentation, meaningful choices and feedback, simultaneous commitment, recoverable state transitions, accessible interaction, test evidence and release provenance. This comparison concerns Float Chess, not ordinary chess or DUET's different rules.

## Evidence comparison

| Dimension | October prototype | Maintained December source | Lesson |
| --- | --- | --- | --- |
| Rules and game design | Same simultaneous-move engine; random standard-move opponent chosen at commit. | Precommitted heuristic opponent, legal special-action fallback and promotion choices. | Separate rules, opponent strategy and interface. Do not equate randomness with difficulty. |
| Affordance and feedback | Select piece, destination and global special menu; only the chosen target is marked. Invalid destination message is overwritten by render. | Legal destination markers, piece-specific actions, confirm/cancel, explicit status and narrated events. | Show what is possible before requiring a decision; preserve error feedback and distinguish selection from commitment. |
| Control and accessibility | Small default text, symbolic pieces, abbreviated square labels, global special selector. | Named square buttons, coordinate menus, visible non-color destination markers, 2D/3D toggle and keyboard instructions. | A second input path is not a second game. Test touch, focus, contrast, zoom and VoiceOver; fixed-camera 3D is not Fog of War. |
| State and fairness | Submits both moves without checking both acceptance results or rolling back failed resolution. | Validates move shape, commits opponent from pre-turn board, transactional rollback, history and snapshots. | Distinguish selected, committed, resolving, terminal and replay states. Never fake a win or change live state while inspecting. |
| Agency and narrative | Original October snapshot only restarts. December patch added resignation. | Confirmed resignation records defeat; neutral exit has no winner; bounded story encounter and unbounded practice share a session. | Keep restart, leave, resign and story completion separate. A player can walk away. |
| Architecture and deployment | One HTML page with inline CSS/JS and a runtime CDN dependency on a mutable main ref. Original constructor references module exports rather than the class. | Local dependency-free bundle, shared stylesheet, session adapter, explicit story transfer and published asset checks. | Pin source evidence, remove runtime dependency where practical, and maintain one gameplay implementation. |
| Release verification | Old draft was merged on Dec 10 despite the successor. A successful build did not establish real playability. | Source and test evidence are available; real-device and live-route acceptance still must be recorded. | Reconcile old branches and successor ownership before editing; distinguish source tests, browser tests, deployed route and user acceptance. |

## Practice — choose one or work through all

1. **Observe and compare (20–30 minutes).** Open the archived October source (read-only) and maintained practice route. Record the first action, discoverable moves, and what a player can tell before commitment. If a route fails, record it as blocked, then use source evidence; do not claim a playtest.
2. **Trace one move (30–45 minutes).** Trace e2 to e4 in both source versions. Draw selection → validation → opponent commitment → simultaneous resolution → feedback. Identify where the October implementation chooses its opponent and where the current session chooses it. Explain why this matters for reproducible testing, and why the engine still resolves simultaneous moves.
3. **Accessibility and visual feedback (30–45 minutes).** In maintained practice, use pointer/touch and the coordinate selects; test Cancel, focus, 2D/3D, text zoom and keyboard-only play. With VoiceOver if available, record what is announced. Compare labels and error persistence with the archive source. Suggest one small change; do not assume assistive-technology acceptance.
4. **State transitions and QA (30–45 minutes).** Try canceling resignation, confirming resignation, attempting another move, replaying and restarting. Check neutral End match separately and optionally trace the three-turn story boundary. For the archived constructor defect, explain why new module.exports fails and identify the correct exported constructor. On a local fork only, create a failing regression and test a minimal correction; do not publish the archived demo.
5. **Release review (20–30 minutes).** Read PR #45 and Sewers & Shadows PR #9. Identify which claims are source verified, tested in isolation, deployed or actually accepted on a device. Explain why merging a superseded draft created duplicate UI. Propose a route-only migration, not a second engine. Record any rights restrictions and keep community coordination in Roomy, technical evidence in GitHub.

## Deliverable and review

Submit a short GitHub issue or review note with the two source revisions, device/browser/input, actual and expected behavior, a minimal proposed change or annotated flow, test steps and result (pass, fail, blocked, not tested). Link the existing owning issue when applicable; do not request production credentials. A code patch is optional. A source-only comparison is a valid iPad-friendly alternative. For a code exercise use a local fork and synthetic data, not the production game.

Review against these criteria: correct source ownership; distinguish mechanics from UI; explicit state and outcome distinctions; reproduce at least one finding or explain the blocker; accessibility evidence rather than assumptions; scope, rights, rollback and no duplicate deployment. A useful artifact is a reproducible finding, not a claim of certification or measured learning outcomes.

**Evidence boundary:** Source comparison is verified against the cited commits. The old constructor defect was reproduced previously with an in-memory DOM; seven post-fix targeted checks passed there, not on real devices. The maintained session has tests; full live play, CDN behavior, physical iPad and VoiceOver acceptance are not established by this exercise. Do not confuse a passing build with usable gameplay. The Derry project is an unofficial non-commercial fan demonstration; preserve its rights notice and avoid republishing protected art or characters. No purchases, accounts or production changes required.

> The king is expendable. Your right to walk away is not.
