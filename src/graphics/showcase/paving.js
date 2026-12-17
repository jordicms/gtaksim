import * as T from 'three'
import {random} from '../../geo.js'
import {contactPatch} from '../../art.js'
import {derived,extend,inject} from '../materials/shader.js'
import {blades} from '../vegetation/grove.js'
import {seaSide,sandHeight,walk,shore} from './layout.js'

function walkway(scene,materials){
 const poolLight={value:0}
 const g=new T.PlaneGeometry(34,410).rotateX(-Math.PI/2).translate(walk-17,0,0)
 const m=derived(materials.material('sidewalk',{color:'#d6c3a9',width:4.96,dirt:.018,variation:.081}))
 extend(m,'loseta-de-paseo',shader=>{
   shader.uniforms.paseoNight=poolLight
   const head='varying vec2 loseta;\n'
   shader.vertexShader=head+inject(shader.vertexShader,'#include <begin_vertex>','loseta=position.xz;')
   shader.fragmentShader='uniform float paseoNight;\n'+head+inject(shader.fragmentShader,'#include <color_fragment>',`
     vec2 plaza=loseta/.62;
     vec2 cell=floor(plaza);
     vec2 edge=min(fract(plaza),1.-fract(plaza));
     vec2 aa=fwidth(plaza);
     vec2 line=1.-smoothstep(-.5*aa,.012+.5*aa,edge);
     float view=1.-smoothstep(.24,1.1,max(aa.x,aa.y));
     float tile=fract(sin(dot(mod(cell,124.),vec2(12.9898,78.233)))*43758.54);
     float band=abs(abs(loseta.x-.31)-1.86);
     float rim=1.-smoothstep(.14,.155,band);
     float keyline=1.-smoothstep(.012,.026,abs(band-.217));
     float mark=step(abs(fract(loseta.y/.62)-.5)+band/.62,.185);
     vec3 tileTint=mix(vec3(1.),vec3(.62,.54,.48),step(2.42,loseta.x)*.35);
     tileTint=mix(tileTint,vec3(.29,.545,.59),rim*.91+.53*keyline);
     tileTint=mix(tileTint,vec3(.94,.91,.85),mark);
     tileTint=mix(tileTint,vec3(.77,.52,.39),step(loseta.x,-2.36)*.68);
     tileTint*=1.+view*((tile-.5)*.148-.29*max(line.x,line.y));
     diffuseColor.rgb*=tileTint;
   `)
   shader.fragmentShader=inject(shader.fragmentShader,'#include <emissivemap_fragment>',`
     // Analytic pools on the paving for distant lamps. Keep actual point
     // lights for changing normals and moving objects closest to the eye.
     vec2 pool=vec2(loseta.x-2.53,mod(loseta.y+1.7+5.,10.)-5.);
     float distant=smoothstep(5.,14.,length(vViewPosition));
     float along=1.-smoothstep(41.,55.,abs(loseta.y));
     float fabric=exp(-dot(pool,pool)*.087)*distant*along;
     totalEmissiveRadiance+=diffuseColor.rgb*vec3(.39,.205,.117)*fabric*paseoNight;
   `)
 })
 const floor=new T.Mesh(g,m)
 floor.receiveShadow=true;scene.add(floor)
 return v=>{poolLight.value=v}
}

export function paving(scene,materials,b,layout){
 const night=walkway(scene,materials)
 const {add,cube,rod}=b,rng=random(9251)
 const patch=contactPatch(),iron='#345654'
 const stain=(x,y,z,w,d,a=0)=>add(patch,0xffffff,x,y,z,w,1,d,a)
 const lip=['#e6d3ad','#e3c9a8','#d8bc98','#e6cbac']
 cube('#b3a78d',walk-.12,-.193,0,.26,.38,388)
 for(let i=-54;i<=48;i++){
   const z=i*.96
   if(Math.min(Math.abs(z+7.68),Math.abs(z-7.68))<.96)continue
   cube(lip[Math.floor(rng()*4)],walk-.109,.043,z,.319,.136,.948)
 }
 const shade=['#ba8b5a','#c49869','#c09973','#b88e63']
 for(const z of [-7.68,7.68]){
   for(let j=0;j<93;j++){
     const x=walk-.16+.18*j
     const h=x<6.2?-.11*(x-walk)/1.44:sandHeight(x)
     cube(shade[j%4],x,h+.019,z,.169,.049,1.76,0,0,x<6.2?-.075:0)
     for(const side of [-.691,.691]){
       if(j%3===0)rod('#594233',x,h+.044,z+side,.011,.008,.011)
     }
   }
 }
 for(const [x,z,r] of layout.pits){
   cube('#775137',x,.006,z,1.94*r,.012,1.94*r)
   stain(x,.018,z,3.98*r,3.9*r)
   for(const k of [-1,1]){
     cube(iron,x+k*r,.021,z,.075,.051,2*r+.076)
     cube(iron,x,.021,z+k*r,2*r,.051,.075)
   }
   for(let i=0;i<34;i++){
     const a=6.28*rng(),size=.035+.053*rng()
     cube(i%3?'#8c6242':'#a37553',x+r*(rng()*1.75-.875),.021,z+r*(rng()*1.75-.875),size,.016,size*.53,a)
   }
 }
 const flowerpot=new T.CylinderGeometry(.331,.22,.46,22)
 for(const [x,z] of layout.pots){
   stain(x,.007,z,1.42,1.42)
   add(flowerpot,'#aa5335',x,.23,z,1,1,1)
   rod('#c47851',x,.423,z,.353,.078,.353)
   rod('#653d26',x,.467,z,.296,.026,.296)
   rod('#e3a97a',x,.355,z,.317,.029,.317)
 }
 for(const [a,d] of [[-15.56,14.24],[13.46,7.2]]){
   const lane=new T.Mesh(new T.PlaneGeometry(5.96,d).rotateX(-seaSide).translate(-4.52,.009,a),
     materials.material('asphalt',{color:'#646768'}))
   lane.receiveShadow=true;scene.add(lane)
   for(const k of [-1,1]){
     cube('#dbcfb3',-4.52+k*3.03,.026,a,.125,.065,d+.22)
     cube('#dbcfb3',-4.52,.026,a+k*(d/2+.043),5.99,.065,.11)
   }
 }
 for(const {x,z,yaw} of layout.cars){
   stain(x,.023,z,3.6,6.45,yaw)
 }
 for(const [z,yaw] of [[-8.99,1.79],[-12.34,1.79],[-15.65,1.79],[-18.79,1.79],[-22.01,1.79],
                         [10.1,1.02],[13.47,1.07],[16.83,1.13]]){
   cube('#dddbc8',-4.53,.016,z,.074,.008,4.52,yaw)
 }
 const grass=blades(true)
 for(let i=0;i<38;i++){
   const z=-30+rng()*60
   if(Math.abs(Math.abs(z)-7.68)<1.76)continue
   const x=walk+.31+rng()*1.18
   add(grass.geometry,i%2?'#fadf96':'#dbcd74',x,sandHeight(x),z,.63,1.05,.48,rng()*Math.PI,0,0,grass.material)
 }
 for(const [x,z,a] of layout.towels)stain(x,sandHeight(x)+.013,z,1.48,2.77,a)
 for(const [x,z] of layout.lights)stain(x,.008,z,1.33,1.33)
 for(const {x,z} of layout.tables)stain(x,.008,z,1.91,2.86)
 for(const item of layout.items){
   const [x,y,z]=item.transform.elements.slice(12)
   const kind=item.asset.node
   if(kind==='banco_paseo'||kind==='banco_hormigon')stain(x,y+.008,z,1.56,3.43)
   if(kind==='papelera')stain(x,y+.009,z,.95,1.16)
   if(kind==='sombrilla_playa')stain(x,sandHeight(x)+.012,z,.62,.75)
 }
 // The bathing area is deliberately empty of collision shapes.
 for(let i=0;i<11;i++)b.orb(i%4?'#e7b139':'#be542e',shore+32,-.019,i*12-61,.34,.34,.34)
 return night
}
