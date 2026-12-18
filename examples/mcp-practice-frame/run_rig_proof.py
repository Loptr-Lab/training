import argparse, asyncio, json, sys, os, tempfile, subprocess
from pathlib import Path
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client
h=Path(__file__).resolve().parent
parser=argparse.ArgumentParser(description="Reproduce one bounded Practice Frame MCP run.")
parser.add_argument("--shift-cm", type=int, choices=range(12,18), default=15)
args=parser.parse_args()
async def main():
    work=Path(tempfile.mkdtemp(prefix="btb-practice-frame-"))
    blender=os.environ.get("BTB_BLENDER","blender")
    subprocess.run([blender,"-b","-t","4","--python",str(h/"rig_worker.py"),"--","build",str(work)],cwd=work,check=True,timeout=90)
    child_env={**os.environ,"BTB_RIG_WORKDIR":str(work)}
    async with stdio_client(StdioServerParameters(command=sys.executable,args=[str(h/"rig_mcp.py")],cwd=work,env=child_env)) as (reader,writer):
        async with ClientSession(reader,writer) as s:
            info=await s.initialize()
            names=[x.name for x in (await s.list_tools()).tools]
            assert names==["inspect_practice_rig","animate_practice_weight_shift"],names
            read=await s.call_tool(names[0])
            assert not read.isError,read
            invalid=await s.call_tool(names[1],{"shift_cm":100})
            assert invalid.isError
            write=await s.call_tool(names[1],{"shift_cm":args.shift_cm})
            assert not write.isError,write
            def values(result):
                return result.structuredContent if result.structuredContent else json.loads(result.content[0].text)
            assert abs(values(write)["hips_horizontal_travel_cm"]-args.shift_cm) < .01
            record={"server":info.serverInfo.name,"transport":"local MCP stdio","tools_discovered":names,"inspection":values(read),"out_of_range_rejected":True,"animation":values(write),"not_tested":["Unreal Editor","Epic Greystone","physical iPad/VoiceOver"]}
            print(json.dumps(record,indent=2))
            (work/"Practice-Frame-Test-Results.json").write_text(json.dumps(record,indent=2)+"\n")
            print("Artifacts:",work)
asyncio.run(main())
