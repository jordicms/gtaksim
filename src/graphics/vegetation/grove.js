import * as T from 'three'
import {random} from '../../geo.js'
import {luzDeCopa} from '../../flora/follaje.js'
import {sprig} from './sprig.js'

const {cos,sin,PI}=Math
const TAU=2*PI
const at=(x,y,z)=>new T.Vector3(x,y,z)
const radial=(a,r,y)=>at(cos(a)*r,y,sin(a)*r)

// Vertex colours carry root occlusion and tone variation. Geometry and
// texture are made once per species, independently of the planted area.
class Geometry {
 points=[];uv=[];tint=[];index=[]
 vertex(p,u,v,c,value){
   this.points.push(p.x,p.y,p.z)
   this.uv.push(u,v)
   for(const x of [c.r,c.g,c.b])this.tint.push(Math.round(255*Math.min(1,x*value)))
   return this.points.length/3-1
 }
 mesh(name,map,luz){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(this.points,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
   g.setAttribute('color',new T.Uint8BufferAttribute(this.tint,3,true))
   g.setIndex(this.index)
   if(luz){
     // La hoja recibe la luz de la copa entera, no la de su lámina.
     const n=[]
     for(let i=0;i<this.points.length;i+=3)n.push(...luz(at(...this.points.slice(i,i+3))).toArray())
     g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
   }else g.computeVertexNormals()
   const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:map ? .9 : .92,
     map:map??null,alphaTest:map ? .4 : 0})
   m.name=name
   const mesh=new T.Mesh(g,m)
   mesh.castShadow=mesh.receiveShadow=true
   return mesh
 }
}

function limb(g,nodes,radii,c,sides=6,twist=0){
 const tint=new T.Color(c)
 let tangent=at(1,0,0)
 const start=g.points.length/3
 for(let i=0;i<nodes.length;i++){
   const p=nodes[i]
   const axis=nodes[Math.min(i+1,nodes.length-1)].clone().sub(nodes[Math.max(0,i-1)]).normalize()
   if(Math.abs(tangent.dot(axis))>.96)tangent=at(0,0,1)
   const bitangent=tangent.clone().cross(axis).normalize()
   tangent=axis.clone().cross(bitangent).normalize()
   for(let j=0;j<sides;j++){
     const a=TAU*j/sides+twist*i
     const d=radii[i]*(1+.066*sin(5.6*j+i*.45))
     const point=p.clone().addScaledVector(tangent,d*cos(a)).addScaledVector(bitangent,d*sin(a))
     const id=g.vertex(point,j/sides,i/nodes.length,tint,.91+.19*cos(j*2.7+.3*i))
     if(!i)continue
     const next=start+i*sides+(j+1)%sides
     g.index.push(id-sides,id,next,id-sides,next,next-sides)
   }
 }
}

// A curved spray has a fixed insertion and a free tip. Its normals vary
// along the curve to catch light from several directions without billboards.
function shoot(g,p,yaw,angle,width,length,shade,r,steps=2){
 const tint=new T.Color().setRGB(.96+r()*.18,1,.91+r()*.15)
 const right=radial(yaw+PI/2,1,r()*.54-.27).normalize()
 const bend=.1+r()*.36
 for(let j=0;j<=steps;j++){
   const t=j/steps
   const reach=length*t
   const middle=radial(yaw,reach*sin(angle),reach*(cos(angle)-bend*t)).add(p)
   const w=width*(steps===1?.91:.77+.28*sin(PI*t))
   const a=g.vertex(middle.clone().addScaledVector(right,-w),0,t,tint,shade*(.55+.58*t))
   const b=g.vertex(middle.clone().addScaledVector(right,w),1,t,tint,shade*(.63+.52*t))
   if(j)g.index.push(a-2,b-2,b,a-2,b,a)
 }
}

function cluster(g,p,radius,count,flat,r,env=.97){
 const offset=r()*TAU
 for(let i=0;i<count;i++){
   const a=i*2.4+offset+r()*.31
   const v=r()*.9
   const base=radial(a,radius*v,(r()-.5)*flat*radius*.65).add(p)
   // Keep the curved outer sprays. Inside the dense pine canopy a single
   // quad keeps both tips and the same random sequence for every needle.
   const pine=flat<.65
   shoot(g,base,a+r()-.5,.24+r()*(pine?1.99:1.75),radius*(.54+r()*.45),
     radius*(.9+r()*.74)*(.76+.24*flat),env*(.76+r()*.41),r,pine&&v<.68?1:2)
 }
}

// The curvature and primary forks follow the author's Benicàssim v2
// props.py. Convert Blender Z-up to the existing umbrella() unit height.
function pine(wood,leaves,r){
 const trunk=[],radii=[],scale=.109
 for(let j=0;j<=9;j++){
   const t=j/9
   trunk.push(at(1.08*t*t,6.5*t,-.36*t*t).multiplyScalar(scale))
   radii.push((.32-.12*t+.093*(1-t)**9)*scale)
 }
 trunk[0].y=-.048
 limb(wood,trunk,radii,'#8a7767',10,.046)
 const fork=trunk.at(-1)
 for(let i=0;i<3;i++){
   const a=-i*2.1-.4
   const branch=[],radii=[]
   for(let j=0;j<=6;j++){
     const t=j/6
     branch.push(radial(a,2.2*t*scale,2*sin(t*1.4)*scale).add(fork))
     radii.push((.18-.09*t)*scale)
   }
   limb(wood,branch,radii,'#8f7462',6)
   for(let j=0;j<8;j++){
     const b=a+(j-3.5)*.51
     const start=branch[3+j%3]
     const end=radial(b,.08+r()*.15,.065+.067*r()).add(start)
     limb(wood,[start,end],[.009,.003],'#7b6656',3)
     cluster(leaves,end,.125+r()*.046,19,.49,r,.93+Math.min(.18,(end.y-.84)*1.5))
   }
 }
 cluster(leaves,at(.11,1.005,-.05),.149,38,.51,r,1.13)
}

function olive(wood,leaves,r){
 // Three interwoven trunks, then irregular radial scaffolds. The fine
 // forks carry leaves all the way out to the silvery edge of the canopy.
 for(let i=0;i<3;i++){
   const a=-i*2.1
   const path=[],radii=[]
   for(let j=0;j<=10;j++){
     const t=j/10
     path.push(radial(a-3.2*t,.16*(1-.6*t),2*t).add(radial(a,.25*t,0)))
     radii.push(.16-.06*t+.055*(1-t)**6)
   }
   path[0].y=-.065
   limb(wood,path,radii,'#857a6a',9,.109)
   for(let j=0;j<5;j++){
     const start=path[6+j%4]
     const angle=a+(j-2)*.5
     const head=radial(angle,.7+r()*.96,2.33+r()*.59)
     const elbow=start.clone().lerp(head,.57).add(radial(angle+.82,.155,-.15))
     limb(wood,[start,elbow,head],[.092,.071,.032],'#7d7263',6)
     for(let k=0;k<3;k++){
       const end=radial(angle+(k-1)*1.78,.185+r()*.42,.026+r()*.34).add(head)
       limb(wood,[head,end],[.04,.012],'#766c5d',4)
       cluster(leaves,end,.39+r()*.115,12,.98,r,1.09)
     }
   }
 }
}

function cypress(wood,leaves,r){
 limb(wood,[at(0,-.045,0),at(.033,2,0),at(-.048,4,.03),at(.02,5.84,0)],
   [.14,.103,.059,.011],'#7b6a5a',9)
 for(let i=0;i<46;i++){
   const a=i*2.4,t=i/46,h=.55+5.23*t
   const rad=(.38+.13*sin(t*PI))*(1-.88*t**2.25)*(.87+.25*r())
   const end=radial(a,rad,h+.27)
   limb(wood,[at(0,h,0),end],[.028*(1-.81*t),.006],'#6f5f50',4)
   for(let j=0;j<9;j++){
     const th=a+(j-4)*.69
     const pos=radial(th,.2*rad,h+.045).add(radial(a,rad*.81,0))
     shoot(leaves,pos,th,.12+r()*.64,.127+.61*rad,.61+rad*.95,.83+t*.13+r()*.26,r)
   }
 }
}

function shrub(wood,leaves,r,hedge){
 const n=hedge?13:18
 for(let i=0;i<n;i++){
   const a=i*2.4,h=hedge?.15+r()*.08:.29-.29*i/n+r()*.11
   const base=radial(a,.14,-.48)
   const end=radial(a,hedge?.28+r()*.14:.09+i/n*.53,h)
   const middle=base.clone().lerp(end,.46).add(radial(a,.1,-.06))
   limb(wood,[base,middle,end],[.022,.013,.004],'#796049',4)
   cluster(leaves,end,.224+r()*.097,hedge?7:10,.82,r,1.09)
   cluster(leaves,middle,.241,6,.86,r,.82)
 }
}

export function blades(low=false,edge=false){
 const r=random(1692),g=new Geometry()
 const colors=['#8c994a','#789143','#b4ac65','#65873e','#a1b065'].map(v=>new T.Color(v))
 for(let i=0;i<(low?6:edge?24:57);i++){
   const a=i*2.4,d=edge?.54+r()*.31:Math.sqrt(r())*.41
   const center=radial(a,d,edge?-.501:0)
   const size=.12+r()*(edge?.122:.176)
   for(let j=0;j<(low?4:9);j++){
     const p=radial(j*2.4,.039*r(),0).add(center)
     const dir=TAU*r(),length=size*(.46+.55*r()),w=(low?.013:.004+r()*.007)
     const side=radial(dir+PI/2,w,0)
     const tint=colors[Math.floor(r()*colors.length)]
     const shoulder=radial(dir,length*.19,length*.53).add(p)
     const top=radial(dir,length*(.33+.52*r()),length*(.6+.4*r())).add(p)
     const a0=g.vertex(p.clone().sub(side),0,0,tint,.29)
     g.vertex(p.clone().add(side),1,0,tint,.37)
     g.vertex(shoulder.clone().add(side),1,.5,tint,.83)
     g.vertex(shoulder.clone().sub(side),0,.5,tint,.85)
     g.vertex(top,.5,1,tint,1.25)
     g.index.push(a0,a0+1,a0+2,a0,a0+2,a0+3,a0+3,a0+2,a0+4)
   }
 }
 const mesh=g.mesh('blades')
 mesh.name=mesh.geometry.name='Hierba'
 return mesh
}

const luces={
 pine:luzDeCopa(at(.06,.8,0),at(.55,.32,.5)),olive:luzDeCopa(at(0,2.35,0),at(2.4,1.2,2.4)),
 cypress:luzDeCopa(at(0,2.6,0),at(.8,5.5,.8)),shrub:luzDeCopa(at(0,-.3,0),at(1,.8,1)),hedge:luzDeCopa(at(0,-.3,0),at(1,.8,1))
}
export function plant(kind,paint=sprig){
 const scene=new T.Group()
 if(kind==='grass')scene.add(blades())
 else{
   const wood=new Geometry(),leaves=new Geometry(),r=random(516)
   if(kind==='pine')pine(wood,leaves,r)
   else if(kind==='olive')olive(wood,leaves,r)
   else if(kind==='cypress')cypress(wood,leaves,r)
   else if(kind==='shrub'||kind==='hedge')shrub(wood,leaves,r,kind==='hedge')
   else throw Error('Especie desconocida '+kind)
   const crown=new T.Group(),stem=wood.mesh('wood')
   stem.name='Fuste';crown.name='Copa'
   crown.add(leaves.mesh('spray',paint(kind),luces[kind]))
   if(kind==='shrub'||kind==='hedge')crown.add(stem)
   else scene.add(stem)
   if(kind==='shrub')crown.add(blades(false,true))
   scene.add(crown)
 }
 return {scene,animations:[]}
}

// Let the renderer finish the requesting frame. Queued plants may have
// become obsolete by the time the browser is free to build them.
export async function grow(kind,signal){
 await new Promise(resolve=>requestAnimationFrame(resolve))
 signal.throwIfAborted()
 return plant(kind)
}
