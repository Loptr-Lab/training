"""Local stdio-only bridge for the original practice rig; no shell or arbitrary paths."""
import subprocess, json, hashlib, os
from pathlib import Path
from mcp.server.fastmcp import FastMCP

HERE = Path(__file__).resolve().parent
# Only the local launcher sets this once; MCP callers cannot pass paths.
WORK = Path(os.environ["BTB_RIG_WORKDIR"]).resolve(strict=True)
BLENDER = os.environ.get("BTB_BLENDER", "blender")
server = FastMCP("Break This Build practice rig")

def worker(action, magnitude=None):
    cmd = [BLENDER, "-b", "-t", "4", "--python", str(HERE/"rig_worker.py"), "--", action, str(WORK)]
    if magnitude is not None: cmd.append(str(magnitude))
    p = subprocess.run(cmd, cwd=WORK, capture_output=True, text=True, timeout=90)
    for line in p.stdout.splitlines():
        if line.startswith("BTB_RESULT "): return json.loads(line.removeprefix("BTB_RESULT "))
    raise RuntimeError(f"Blender did not return a result for {action}: {(p.stderr or p.stdout)[-1800:]}")

@server.tool()
def inspect_practice_rig() -> dict:
    """Read only: report the editable controls and verified weights of the original Blender practice rig."""
    return worker("inspect")

@server.tool()
def animate_practice_weight_shift(shift_cm: int = 15) -> dict:
    """Animate the staged practice rig, in a new output file only. Shift must be 12–17 cm."""
    if type(shift_cm) is not int or not 12 <= shift_cm <= 17:
        raise ValueError("Choose an integer shift from 12 through 17 cm.")
    original=WORK/"practice-base.blend"
    before=hashlib.sha256(original.read_bytes()).hexdigest()
    result=worker("animate", shift_cm/100)
    reopened=worker("verify")
    if result != reopened: raise RuntimeError("Saved Blender file did not reproduce the verification.")
    if hashlib.sha256(original.read_bytes()).hexdigest()!=before:
        raise RuntimeError("Base file changed.")
    return {**reopened,"base_sha256_unchanged":True,"reopened_editable_file":"Practice-Frame-Rig.blend"}

if __name__=="__main__":server.run(transport="stdio")
