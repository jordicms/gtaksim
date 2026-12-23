"""Láminas de control: malla en arcilla desde varios lados."""
import bpy,sys,os,math
import numpy as np
from mathutils import Matrix,Vector
def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def objeto(nombre,p,caras,color=(.8,.72,.66),normales=None):
    m=bpy.data.meshes.new(nombre);m.from_pydata([tuple(map(float,q)) for q in p],[],caras);m.update()
    for f in m.polygons:f.use_smooth=True
    if normales is not None:m.normals_split_custom_set_from_vertices([tuple(map(float,q)) for q in normales])
    o=bpy.data.objects.new(nombre,m);bpy.context.scene.collection.objects.link(o)
    o.color=(*color,1);return o
def lamina(ruta,vistas,ancho=600,alto=900):
    """vistas: (centro, distancia angular gr, altura gr, alto visible en m)."""
    s=bpy.context.scene;s.render.engine='BLENDER_WORKBENCH'
    d=s.display.shading;d.light='MATCAP' if False else 'STUDIO';d.color_type='OBJECT';d.show_cavity=True;d.cavity_type='BOTH';d.show_shadows=False
    s.render.resolution_x,s.render.resolution_y=ancho,alto;s.render.image_settings.file_format='PNG'
    s.world=s.world or bpy.data.worlds.new('w')
    s.display.render_aa='8'
    c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);s.collection.objects.link(co);s.camera=co
    c.type='ORTHO';c.clip_end=50;px=[]
    for i,(cen,ang,ele,h) in enumerate(vistas):
        c.ortho_scale=h*max(1,ancho/alto);a,e=math.radians(ang),math.radians(ele)
        z=Vector((math.sin(a)*math.cos(e),math.sin(e),-math.cos(a)*math.cos(e)));x=Vector((0,1,0)).cross(z).normalized();y=z.cross(x)
        co.matrix_world=Matrix.Translation(Vector(cen)+z*5)@Matrix((x,y,z)).transposed().to_4x4()
        s.render.filepath=f'/private/tmp/claude-501/s/046248404827/scratchpad/_lam{os.getpid()}_{i}.png';bpy.ops.render.render(write_still=True)
        im=bpy.data.images.load(s.render.filepath);px.append(np.array(im.pixels[:],dtype=np.float32).reshape(alto,ancho,4));os.remove(s.render.filepath)
    t=np.concatenate(px,1);im=bpy.data.images.new('t',t.shape[1],t.shape[0]);im.pixels=t.ravel();im.filepath_raw=ruta;im.file_format='PNG';im.save()
