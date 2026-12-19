"""Original hard-surface training rig. Worker runs only in Blender."""
import bpy, json, math, sys, os
from pathlib import Path
from mathutils import Vector
args=sys.argv[sys.argv.index("--")+1:]
op=args[0]; out=Path(args[1]); out.mkdir(parents=True,exist_ok=True)

def build():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    arm=bpy.data.armatures.new("Practice Frame · Deform and Controls")
    rig=bpy.data.objects.new("Practice Frame Rig",arm); bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active=rig; rig.select_set(True); rig.show_in_front=True; arm.display_type='OCTAHEDRAL'
    bpy.ops.object.mode_set(mode='EDIT')
    def bone(name, h, t, parent=None, deform=True):
        b=arm.edit_bones.new(name); b.head=h;b.tail=t;b.use_deform=deform
        if parent:b.parent=arm.edit_bones[parent]
        return b
    bone('CTRL_root',(0,0,.02),(0,0,.26),deform=False)
    bone('CTRL_hips',(0,0,1.25),(0,0,1.47),'CTRL_root',False)
    bone('pelvis',(0,0,1.25),(0,0,1.39),'CTRL_hips')
    bone('spine',(0,0,1.36),(0,0,1.78),'pelvis')
    bone('head',(0,0,1.78),(0,0,2.12),'spine')
    for suffix,s in [('L',1),('R',-1)]:
        def b(n,h,t,p,deform=True):return bone(n+'.'+suffix,h,t,p+'.'+suffix if p in ['thigh','shin','upper_arm','forearm','CTRL_foot'] else p,deform)
        b('CTRL_foot',(s*.31,.02,.16),(s*.31,-.27,.16),'CTRL_root',False)
        b('thigh',(s*.22,0,1.25),(s*.29,-.14,.70),'pelvis')
        b('shin',(s*.29,-.14,.70),(s*.31,.02,.16),'thigh')
        b('foot',(s*.31,.02,.16),(s*.31,-.25,.16),'CTRL_foot')
        b('upper_arm',(s*.36,0,1.73),(s*.58,-.055,1.43),'spine')
        b('forearm',(s*.58,-.055,1.43),(s*.64,-.16,1.14),'upper_arm')
        b('hand',(s*.64,-.16,1.14),(s*.66,-.18,1.02),'forearm')
    bpy.ops.object.mode_set(mode='OBJECT')
    controls=arm.collections.new('CONTROLS · hips and foot targets')
    deform=arm.collections.new('DEFORM · 15 deformation bones')
    for b in arm.bones:
        (controls if not b.use_deform else deform).assign(b)
        b.color.palette='THEME04' if not b.use_deform else 'DEFAULT'
    for s in 'LR':
        pb=rig.pose.bones['shin.'+s]; k=pb.constraints.new('IK'); k.name='Planted foot · two-bone chain'
        k.target=rig;k.subtarget='CTRL_foot.'+s;k.chain_count=2;k.use_stretch=False;k.iterations=128
        pb.ik_stretch=0;rig.pose.bones['thigh.'+s].ik_stretch=0
    rig['Guide']="Move CTRL_hips in Pose Mode. CTRL_foot.L/R are independent planted targets. Do not key the deform bones to reproduce this exercise."
    def palette(name,rgba):
        m=bpy.data.materials.new(name);m.diffuse_color=rgba;return m
    teal=palette('Signal teal',(.09,.61,.58,1));gold=palette('Warm amber',(.91,.50,.18,1))
    deep=palette('Ink blue',(.07,.12,.20,1));light=palette('Ivory',(.94,.89,.74,1));plum=palette('Violet',(.27,.23,.45,1))
    stage=palette('Floor',(.105,.12,.165,1));markers=palette('Foot contact markers',(.15,.36,.40,1))
    def box(name,pos,dims,mat,bevel=.05):
        bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.name=name
        o.dimensions=dims;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        o.data.materials.append(mat);mod=o.modifiers.new('Soft corners','BEVEL');mod.width=bevel;mod.segments=3
        o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');return o
    def bind(o,bone):
        g=o.vertex_groups.new(name=bone);g.add(list(range(len(o.data.vertices))),1,'REPLACE')
        m=o.modifiers.new('Skeleton deformation','ARMATURE');m.object=rig
    def link(name,a,b,width,depth,mat):
        a,b=Vector(a),Vector(b);o=box(name,(a+b)/2,(width,depth,(b-a).length*.95),mat)
        o.rotation_mode='QUATERNION';o.rotation_quaternion=(b-a).to_track_quat('Z','Y');bind(o,name)
    for n,pos,dim,m in [
        ('pelvis',(0,0,1.30),(.60,.36,.24),plum),
        ('spine',(0,0,1.61),(.74,.38,.46),teal),
        ('head',(0,0,2.01),(.43,.38,.42),light)]:
        bind(box(n,pos,dim,m),n)
    bind(box('Visor',(0,-.191,2.045),(.32,.04,.13),deep,.026),'head')
    for s in [-1,1]:
        bind(box('Visor light',(s*.075,-.217,2.04),(.04,.012,.031),teal,.01),'head')
    for suffix,s in [('L',1),('R',-1)]:
        for n,a,b,w,d,m in [
         ('thigh',(s*.22,0,1.25),(s*.29,-.14,.70),.25,.29,teal),
         ('shin',(s*.29,-.14,.70),(s*.31,.02,.16),.21,.26,plum),
         ('upper_arm',(s*.36,0,1.73),(s*.58,-.055,1.43),.20,.24,teal),
         ('forearm',(s*.58,-.055,1.43),(s*.64,-.16,1.14),.18,.22,plum),
         ('hand',(s*.64,-.16,1.13),(s*.66,-.18,1.01),.16,.18,light)]:
            link(n+'.'+suffix,a,b,w,d,m)
        bind(box('foot.'+suffix,(s*.31,-.104,.10),(.29,.47,.164),gold,.049),'foot.'+suffix)
        bind(box('Knee cap '+suffix,(s*.29,-.239,.70),(.22,.10,.20),gold,.04),'shin.'+suffix)
        box('Fixed floor contact '+suffix,(s*.31,-.104,.006),(.37,.55,.014),markers,.013)
    box('Stage',(0,0,-.065),(200,200,.1),stage,.005)
    for y in [-.68,.4,.7]:
        box('Reference stripe',(0,y,-.012),(4.2,.011,.005),markers,.001)
    bpy.ops.object.camera_add(location=(3.45,-7.4,2.85))
    cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,1.14))-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO';cam.data.ortho_scale=3.22
    sc=bpy.context.scene;sc.camera=cam;sc.render.engine='BLENDER_WORKBENCH'
    ds=sc.display.shading;ds.light='STUDIO';ds.color_type='MATERIAL';ds.show_shadows=True;ds.show_cavity=True
    ds.cavity_type='BOTH';ds.show_object_outline=True;ds.background_type='WORLD'
    sc.world=bpy.data.worlds.new('Slate background');sc.world.color=(.04,.05,.075)
    sc.view_settings.view_transform='Standard'
    sc.render.resolution_x=768;sc.render.resolution_y=768;sc.render.resolution_percentage=100
    sc.render.image_settings.file_format='PNG';sc.render.fps=16;sc.frame_start=1;sc.frame_end=33
    bpy.ops.object.select_all(action='DESELECT');rig.select_set(True);bpy.context.view_layer.objects.active=rig
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':area.spaces.active.region_3d.view_perspective='CAMERA'
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'practice-base.blend'))

def get():
    bpy.ops.wm.open_mainfile(filepath=str(out/('Practice-Frame-Rig.blend' if op in ('verify','render') else 'practice-base.blend')))
    sc=bpy.context.scene; r=bpy.data.objects['Practice Frame Rig'];return sc,r
def facts(sc,r):
    weighted=[o for o in sc.objects if any(m.type=='ARMATURE' and m.object==r for m in o.modifiers)]
    return dict(blender=bpy.app.version_string, bones=len(r.data.bones), controls=sorted(b.name for b in r.pose.bones if b.name.startswith('CTRL_')), weighted_meshes=len(weighted), ik_chains=[p.name for p in r.pose.bones if any(c.type=='IK' for c in p.constraints)])
def check(sc,r):
    H=[];F={s:[] for s in 'LR'};max_error=0.
    for fr in range(sc.frame_start,sc.frame_end+1):
        sc.frame_set(fr);bpy.context.view_layer.update()
        p=r.evaluated_get(bpy.context.evaluated_depsgraph_get()).pose.bones
        H.append(float(p['CTRL_hips'].head.x))
        for s in F:
            F[s].append(p['foot.'+s].matrix.translation.copy())
            max_error=max(max_error,(p['shin.'+s].tail-p['CTRL_foot.'+s].head).length)
    drift=max((f-a[0]).length for a in F.values() for f in a)
    assert max(H)-min(H)>=.1199, H
    assert drift<.0001,drift
    assert max_error<.018,max_error
    assert abs(H[0]-H[-1])<1.e-5
    sc.frame_set(17)
    return {**facts(sc,r),'frames_checked':len(H),'fps':sc.render.fps,'hips_horizontal_travel_cm':round((max(H)-min(H))*100,3),'max_foot_control_drift_mm':round(drift*1000,4),'max_ik_ankle_target_error_mm':round(max_error*1000,4),'returns_to_neutral':True}

if op=='build':build()
else:
    sc,r=get()
    if op=='inspect': print('BTB_RESULT '+json.dumps(facts(sc,r)),flush=True)
    if op=='animate':
        amplitude=float(args[2]);assert .12<=amplitude<=.17
        body=r.pose.bones['CTRL_hips']; body.rotation_mode='XYZ'
        for frame,x,z in [(1,0,0),(9,.50*amplitude,-.02),(17,amplitude,-.065),(25,.50*amplitude,-.02),(33,0,0)]:
            sc.frame_set(frame)
            body.location=body.bone.matrix_local.to_3x3().inverted() @ Vector((x,0,z))
            body.keyframe_insert('location',frame=frame,group='Weight shift · hips')
            p=r.pose.bones['spine'];p.rotation_mode='XYZ';p.rotation_euler[0]=-abs(x)*.18;p.rotation_euler[2]=-x*.23
            p.keyframe_insert('rotation_euler',frame=frame,group='Counterbalance · spine')
        r.animation_data.action.name='BTB · Two-second planted-foot weight shift'
        result=check(sc,r)
        bpy.context.preferences.filepaths.save_version=0
        bpy.ops.wm.save_as_mainfile(filepath=str(out/'Practice-Frame-Rig.blend'))
        print('BTB_RESULT '+json.dumps(result),flush=True)
    if op=='verify':print('BTB_RESULT '+json.dumps(check(sc,r)),flush=True)
    if op=='render':
        (out/'frames').mkdir(exist_ok=True);sc.render.resolution_x=640;sc.render.resolution_y=640
        sc.frame_step=1;sc.render.filepath=str(out/'frames'/'frame-')
        bpy.ops.render.render(animation=True)
