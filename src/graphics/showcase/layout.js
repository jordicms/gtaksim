import {Color,Vector3,MathUtils} from 'three'
import {random} from '../../geo.js'
import {placement} from '../lod/collection.js'

// A small, fictional waterfront set in metres. Only the exhibition imports
// these coordinates. +X looks out to sea, -Z follows the promenade north.
export const views=[
 ['paseo-lab','Paseo marítimo',[-.88,2.19,7.44],[1.11,2.13,-4.58],60,700],
 ['terraza-lab','El café del paseo',[-1.82,1.48,3.54],[-5.7,1.37,-.43],55,690],
 ['orilla-lab','Sombrillas y playa',[5.64,1.48,5.86],[12.32,1.32,-1.24],56,646],
 ['coches-lab','Exposición de coches',[.61,1.29,-7.59],[-4.05,1.17,-12.48],48,683],
 ['jardin-lab','Jardín mediterráneo',[.32,1.72,-21.5],[-5.24,1.63,-28],54,636],
 ['bancos-lab','Bancos frente al mar',[.36,1.43,5.51],[3.56,1,1.62],52,684],
 ['duna-lab','Desde la arena',[16.6,2.3,-1.5],[-1.91,2.65,-6],48,683]
]
export const isExhibition=id=>views.some(v=>v[0]===id)
export const shore=26.5
export const walk=4.8
export const sandHeight=x=>-.121+.001*(shore-x)
export const halfTurn=Math.PI,seaSide=Math.PI/2

export function cameraRig(){
 const pos=new Vector3(),target=new Vector3(),dir=new Vector3()
 let lens,yaw,pitch
 function set(id){
   const [,,eye,aim,fov,minute]=views.find(v=>v[0]===id)
   pos.fromArray(eye)
   dir.fromArray(aim).sub(pos).normalize()
   yaw=Math.atan2(dir.x,-dir.z);pitch=Math.asin(dir.y);lens=fov
   return minute
 }
 function move({keys,orbit},dt){
   const a=yaw-orbit
   const x=Number(!!keys.right)-Number(!!keys.left)
   const z=Number(!!keys.up)-Number(!!keys.down)
   const speed=dt*(keys.run?7.2:2.56)/Math.max(1,Math.hypot(x,z))
   pos.x=MathUtils.clamp(pos.x+speed*(x*Math.cos(a)+z*Math.sin(a)),-7.42,shore-1)
   pos.z=MathUtils.clamp(pos.z+speed*(x*Math.sin(a)-z*Math.cos(a)),-39,18)
 }
 function update(camera,{orbit,lift,zoom},aspect){
   const a=yaw-orbit
   camera.fov=MathUtils.clamp(lens*zoom*Math.max(1,Math.min(1.45,1.03/aspect)),25,100)
   camera.aspect=aspect;camera.updateProjectionMatrix()
   camera.position.copy(pos)
   camera.position.y+=MathUtils.clamp(lift*.46,-1.08,2.25)
   const angle=MathUtils.clamp(pitch-lift*.26,-1.38,1.25)
   target.set(Math.sin(a),Math.tan(angle),-Math.cos(a)).add(camera.position)
   camera.lookAt(target)
   camera.updateMatrixWorld()
 }
 return {set,move,update}
}

export function promenade(){
 const items=[],tables=[],pits=[],pots=[],cars=[],towels=[],lights=[]
 const rng=random(53771)
 function put(key,x,z,yaw=0,size=1,y=0,extra={}){
   const data={...extra,fallback:{visible:true}}
   const item=placement(key,x,y,z,yaw,size,data)
   items.push(item)
   return item
 }
 function plant(key,x,z,size,y=0){
   const hue=.88+rng()*.16
   return put(key,x,z,rng()*Math.PI*2,size,y,{tint:new Color(hue,.91+rng()*.12,.81+rng()*.24)})
 }
 // The gaps between table and umbrella are intentional. The round tables
 // have a solid pedestal, and cannot share its centre with the mast.
 for(let i=0;i<4;i++){
   const z=5.1-3.32*i
   put('sombrilla_terraza',-5.06,z+.14)
   for(const x of [-6.25,-3.96]){
     const v=z+(rng()-.5)*.24
     put('mesa_terraza',x,v)
     tables.push({x,z:v,index:tables.length})
     for(const side of [-1,1]){
       put('silla_terraza',x+(rng()-.5)*.16,v+side*(.603+rng()*.14),side<0?0+(rng()-.5)*.38:halfTurn+(rng()-.5)*.38)
     }
   }
 }
 for(const z of [-6.47,-3.23,.21,3.55,6.86]){
   pots.push([-2.94,z])
   plant('adelfa',-2.94,z,.39+rng()*.08,.43)
 }
 for(const z of [8.44,-7.07,-23.48]){
   pits.push([-5.41,z,.95])
   plant('naranjo',-5.41,z,1.06,.02)
 }
 for(let i=-5;i<=2;i++){
   const z=6.72+i*10
   const x=3.78
   pits.push([x,z,.64])
   plant('palmera',x,z,.84+rng()*.21,.01)
   if(i!==-2){
     put(i===1||i===-4?'banco_hormigon':'banco_paseo',3.31,z-4.9,seaSide)
     put('papelera',3.5,z-3.33,seaSide)
   }
   lights.push([2.53,z-8.42])
   put('farola',2.53,z-8.42)
 }
 for(const z of [10.26,14.22,-43.16,-21.28,-35.89]){
   pits.push([-1.06,z,.6])
   plant('palmera',-1.06,z,.93+rng()*.17,.01)
 }
 for(const [key,z,yaw,paint,original] of [
   ['roadster',-10.63,1.79,'#b7312e','Cala'],['superdeportivo',-14.06,1.81,'#f28a23','Serra'],
   ['clasico',-17.24,1.79,'#8dc1bc','Cala'],['taxi',-20.34,1.78,'#f3f4ef','Serra'],
   ['muscle',11.77,1.02,'#32669a','Serra'],['utilitario',15.17,1.13,'#258077','Cala']
 ]){
   const x=-4.53
   put(key,x,z,yaw,1,0,{paint,original})
   cars.push({x,z,yaw})
 }
 for(const z of [-26,-31.85,-37.4,19.5]){
   pits.push([-6.25,z,1.53])
   plant(z===-31.85?'pino':'olivo',-6.25,z,z===-31.85?.87:1.04)
   plant('adelfa',-6.7,z-1.34,.66)
   put('banco_hormigon',-3.72,z,seaSide)
   put('farola',-3.51,z-2.23)
 }
 for(const z of [-42.9,-51.26,-66.7,25.45,34.34]){
   plant('pino',-4.8,z,.85+rng()*.32)
   plant('naranjo',-2.4,z+3.4,.84)
   plant('palmera',3.63,z-3,.98)
 }
 for(const z of [-17,-21.2,-25.5,15,19]){
   put('mesa_picnic',7.9,z,seaSide,.96,sandHeight(7.9))
   plant('pino',6.9,z-2,.67+rng()*.21,sandHeight(6.9))
 }
 for(const x of [10.36,16.9]){
   for(let j=-9;j<=6;j++){
     const z=-.6+j*4.83+(x>12?1.57:0)+(rng()-.5)*.5
     if(Math.abs(z+8.1)<2.33||Math.abs(z-8)<2.31)continue
     const u=x+(rng()-.5)*.75
     const yaw=seaSide+(rng()-.5)*.51
     put('sombrilla_playa',u,z,rng()*4,.91+rng()*.13,sandHeight(u))
     for(const side of [-1,1]){
       const bx=u+.77, bz=z+side*.82
       const a=yaw+(rng()-.5)*.27
       put('tumbona',bx,bz,a,1,sandHeight(bx))
       towels.push([bx,bz,a])
     }
   }
 }
 return {items,tables,cars,pots,pits,towels,lights}
}
