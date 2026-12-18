# Practice Frame: local Blender MCP exercise

The [existing Training equipment guide](../../docs/technology-planning/development-environment.html#mcp-blender-proof) carries the exercise, clip, editable Blender file and observed evidence. The original Practice Frame is a simple hard-surface character. No Epic, Greystone, or other third-party assets are used. Follow the repository's software and curriculum licenses separately.

## Reproduce on an existing computer

Review the three scripts before running. The reference run used Blender 4.3.2, Python 3.12 and MCP Python SDK 1.29.0. Use your existing environment, or set up the SDK in a disposable virtual environment and keep Blender native. If `blender` is not on your PATH, use your real Blender executable as the `BTB_BLENDER` environment variable. No listener, port forwarding, PDS, project login, or public deployment is needed.

Run `python run_rig_proof.py` from this folder, or add `--shift-cm 12` to request the next test distance. It creates a fresh temporary working directory (printed on success) and reports actual MCP discovery, inspection, invalid-input rejection, animation, and readback. The bridge only inspects the original practice rig or writes its bounded practice animation to a separate output file. The base file is verified unchanged and the result is reopened for verification. Keep any third-party production assets out of this test.

## Observed handoff and recovery (tester report, 18 December 2026)

The tester independently directed and reviewed a 12 cm take on a physical iPad. The 15 cm take was restored as active, its original file hash matched, both editable takes remained available, and the tester independently reviewed the restored take on iPad. No desktop assistance was reported during the task. The observed path used a local MCP bridge; native Codex MCP registration, physical VoiceOver, Unreal, and Greystone were not verified. No tester identifier, hash value, or private recording is needed in the public record.

## Repeat the same task with VoiceOver, then verify native MCP separately

Use an already available authorized computer running Codex and Blender. First reproduce the local test above. Use the connected Codex workflow you actually have access to from iPad; do not expose a host service to the internet. Have a tester find the named hip and foot controls without using the viewport, request a 12 cm shift to a fresh copy, and read back the travel and both foot checks. Have them render or export a review artifact, keep the first take, and identify how to restore it without modifying the base file. A desktop helper can do setup, but record any handoff required during the task. Record device, app, input/assistive tool, completion, errors and recovery; request consent before recording or publishing anything identifiable.

A pass is a reproducible result and usable review artifact reached through the stated iPad interaction. A desktop operator working on the tester's behalf does not pass the iPad test. Record physical VoiceOver separately from ordinary iPad review. Separately verify whether Codex itself can list and invoke the read-only inspection tool without the test-client wrapper. Then repeat the read-only check with an existing Unreal mannequin’s rig; only then consider Greystone. Distinguish driving an existing rig in each editor from building a new rig or retargeting it.
