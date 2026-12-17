import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'

// Metres, Y up. Batch at authoring time by finish, keeping the seat and
// pavement origins used by Banco and Papelera. No transform from the gallery.
function workshop(name,detail){
 const group=new T.Group()
 group.name=name
 const parts=new Map()
 const finishes={
   teak:[.66,0],enamel:[.43,.34],hardware:[.27,.73],liner:[.84,.12]
 }
 function add(kind,color,shape,point,rx=0,ry=0){
   const g=shape.index?shape.toNonIndexed():shape
   g.clearGroups()
   g.rotateX(rx).rotateY(ry).translate(...point)
   const {position:p}=g.attributes
   const c=new T.Color(color).toArray(),tint=new Uint8Array(3*p.count)
   for(let i=0;i<p.count;i++){
     const occlusion=.81+.19*Math.min(1,p.getY(i)*3)
     for(let k=0;k<3;k++)tint[3*i+k]=Math.round(255*occlusion*c[k])
   }
   g.setAttribute('color',new T.BufferAttribute(tint,3,true))
   if(!parts.has(kind))parts.set(kind,[])
   parts.get(kind).push(g)
 }
 function box(kind,color,point,size,r=0,rx=0,ry=0){
   const g=detail&&r?new RoundedBoxGeometry(...size,1,r):new T.BoxGeometry(...size)
   add(kind,color,g,point,rx,ry)
 }
 function rod(kind,color,a,b,r0,r1=r0,n=detail?12:6){
   const start=new T.Vector3(...a),end=new T.Vector3(...b)
   const axis=end.clone().sub(start)
   const g=new T.CylinderGeometry(r1,r0,axis.length(),n)
   g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize()))
   add(kind,color,g,start.lerp(end,.5).toArray())
 }
 function tube(color,points,r){
   const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
   add('enamel',color,new T.TubeGeometry(curve,detail?14:6,r,detail?9:5),[0,0,0])
 }
 function finish(){
   for(const [kind,shapes] of parts){
     const geometry=mergeVertices(mergeGeometries(shapes),1e-5)
     const [roughness,metalness]=finishes[kind]
     const material=new T.MeshStandardMaterial({roughness,metalness,vertexColors:true})
     material.name=kind
     const mesh=new T.Mesh(geometry,material)
     mesh.name=name+'_'+kind
     mesh.castShadow=mesh.receiveShadow=true
     group.add(mesh)
   }
   return group
 }
 return {add,box,rod,tube,finish}
}

const wood=['#ad6741','#bd8052','#ae693c','#c68c5d','#b87547']
const green='#235257',edge='#326066',steel='#ced0bc'
export function bench(detail=true){
 const {box,rod,tube,finish}=workshop('Banco',detail)
 // Slightly dished slats and a raked back. Local front is -Z.
 for(let i=0;i<6;i++){
   const t=i/5-.5
   box('teak',wood[i%5],[0,.438+.067*t*t,t*.439],[1.89,.044,.078],.008,-.25*t)
 }
 for(let i=0;i<4;i++)box('teak',wood[(i+2)%5],[0,.559+.092*i,.249+.023*i],
   [1.89,.082,.046],.009,.237)
 box('teak',wood[1],[0,.909,.34],[1.89,.049,.062],.012,.22)
 for(const x of [-.727,.727]){
   box('enamel',edge,[x,.385,.005],[.069,.065,.537],.011)
   for(const k of [-1,1]){
     box('enamel',green,[x,.014,k*.226],[.116,.028,.114],.009)
     rod('enamel',green,[x,.022,k*.225],[x,.388,k*.119],.033,.044)
     if(detail)for(const d of [-1,1])rod('hardware',steel,[x+d*.041,.026,k*.231],[x+d*.041,.038,k*.231],.008,.008,6)
   }
   tube(green,[[x,.364,.192],[x,.47,.273],[x,.67,.308],[x,.91,.374]],.024)
   tube(edge,[[x,.384,-.211],[x,.59,-.193],[x,.649,-.137],[x,.66,.133],[x,.666,.277]],.024)
   box('teak',wood[2],[x,.68,-.005],[.076,.028,.302],.012,-.038)
   if(detail){
     for(let i=0;i<4;i++){
       const y=.559+.092*i,z=.249+.023*i
       rod('hardware',steel,[x,y,z-.025],[x,y,z-.03],.012,.009,8)
     }
     for(const i of [0,2,5]){
       const t=i/5-.5,y=.438+.067*t*t
       rod('hardware',steel,[x,y+.021,t*.439],[x,y+.025,t*.439],.009,.008,8)
     }
   }
 }
 rod('enamel',green,[-.727,.28,.126],[.727,.28,.126],.021)
 return finish()
}

export function bin(detail=true){
 const fitted=detail==='street'
 if(fitted)detail=false
 const {add,box,rod,finish}=workshop('Papelera',detail)
 const n=detail?32:fitted?24:16
 const drum=(kind,c,y,h,r,t=r)=>rod(kind,c,[0,y,0],[0,y+h,0],r,t,n)
 drum('enamel',green,0,.043,.19)
 drum('enamel',edge,.042,.084,.173,.206)
 drum('liner','#233034',.107,.604,.19,.201)
 const bars=detail?22:fitted?20:14
 for(let i=0;i<bars;i++){
   const a=i*Math.PI*2/bars
   const on=r=>[r*Math.sin(a),r*Math.cos(a)]
   const [x,z]=on(.208)
   box('teak',wood[(i*3)%5],[x,.425,z],[1.135/bars,.61,.025],.005,0,a)
   if(detail)for(const y of [.168,.682]){
     const [u,v]=on(.224)
     rod('hardware',steel,[x,y,z],[u,y,v],.006,.005,6)
   }
 }
 drum('enamel',edge,.1,.041,.225)
 drum('enamel',green,.708,.046,.226,.229)
 // Hollow rim, dark recessed well and a shallow spun-steel rain hood.
 add('hardware',steel,new T.TorusGeometry(.205,.014,detail?7:4,n),[0,.756,0],Math.PI/2)
 drum('liner','#15252a',.754,.003,.19)
 for(const k of [-1,1])box('enamel',green,[.191*k,.851,0],[.033,.204,.059],.008)
 drum('enamel',green,.918,.032,.235)
 drum('enamel',edge,.95,.028,.235,.111)
 if(detail){
   add('hardware',steel,new T.TorusGeometry(.23,.004,5,n),[0,.928,0],Math.PI/2)
   for(const k of [-1,1])rod('hardware',steel,[k*.191,.88,-.027],[k*.191,.88,-.035],.011,.008,8)
 }
 return finish()
}
