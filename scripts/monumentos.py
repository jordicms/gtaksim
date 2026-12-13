"""blender -b -t 4 --factory-startup --python scripts/monumentos.py"""
from pathlib import Path
import bpy
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(root/'assets/Monumentos.glb'))
buildings=[o for o in bpy.context.scene.objects if o.type=='MESH']
assert len(buildings)==6
for o in buildings:
 assert len(o.data.color_attributes)>0
 print(o.name,len(o.data.polygons))
 o.data.name=o.name
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active=buildings[0]
for screen in bpy.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   view=area.spaces.active
   view.shading.color_type='VERTEX'
   view.shading.show_cavity=True
   view.shading.cavity_type='BOTH'
   view.region_3d.view_distance=158
   view.region_3d.view_location=(0,0,6)
   view.region_3d.view_rotation=(.7933533,.6087614,0,0)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'assets/Benicassim.blend'),compress=True)
