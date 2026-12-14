import * as T from 'three'
import {Batch,texture} from './art.js'
import {tyreContact} from './levante.js'
import {dist} from './geo.js'

const navy='#113345',sun='#ffba36',ivory='#fff4db'
function arch(gate,n,last,height){
 const group=new T.Group(),b=new Batch(group,Infinity)
 const [x,z]=gate.p,y=height(x,z)
 group.position.set(x,y,z);group.rotation.y=-gate.a
 const accent=last?'#35dfb5':sun
 for(const sign of [-1,1]){
   const xx=sign*2.52
   b.block(navy,xx,1.718,0,.165,4.41,.21)
   b.block(navy,xx,.15,0,.355,.78,.39)
   b.block(accent,xx,.581,0,.342,.102,.41)
   for(let j=0;j<5;j++)b.block(j%2?ivory:accent,xx,1.12+.432*j,0,.254,.406,.304)
   b.block(accent,xx,3.456,0,.278,.998,.318)
   b.block(navy,xx-sign*.23,2.833,0,.124,.869,.119,0,0,-sign*.69)
   b.block(ivory,xx,3.92,0,.274,.089,.323)
 }
 b.block(navy,0,3.423,0,5.02,.869,.16)
 b.block(accent,0,2.968,0,5.185,.06,.203)
 b.flush()
 const map=texture((c,w,h)=>{
   c.fillStyle=navy;c.fillRect(0,0,w,h)
   c.fillStyle=ivory;c.textAlign='center';c.font='italic 1000 67px Arial'
   c.fillText(last?'META':'BARTOLO',425,111)
   c.save();c.transform(1,0,-.201,1,764,0)
   c.fillStyle=accent;c.fillRect(0,0,310,h);c.restore()
   c.fillStyle=navy;c.font='italic 1000 101px Arial'
   c.fillText(String(n).padStart(2,'0'),883,123)
   c.fillStyle=accent
   for(let i=0;i<4;i++)for(let j=0;j<5;j++)if((i+j)%2===0)c.fillRect(18+i*33,j*33,33,33)
 },1024,165)
 const banner=new T.Mesh(new T.PlaneGeometry(4.794,.803),new T.MeshBasicMaterial({map}))
 banner.position.set(0,3.413,.083);group.add(banner)
 const strip=new T.Group(),cells=new Batch(strip,Infinity)
 for(let i=0;i<16;i++)for(let j=0;j<2;j++){
   const u=(i-7.5)*.268,v=j*.266-.133
   const h=height(x+Math.cos(gate.a)*u-Math.sin(gate.a)*v,z+Math.sin(gate.a)*u+Math.cos(gate.a)*v)
   cells.block((i+j)%2?ivory:navy,u,h-y+.043,v,.269,.032,.267)
 }
 cells.flush();group.add(strip)
 return group
}

function reference(car){
 const model=car.root.clone()
 const paint=new T.MeshPhongMaterial({color:'#3cffe2',emissive:'#128b91',depthWrite:false,transparent:true})
 const glass=paint.clone(),tyre=paint.clone()
 glass.color.set('#2695a9');tyre.color.set('#143054')
 model.traverse(o=>{
   if(o.name==='Cabina'||o.name==='Espejos'||o.name==='Bajos'){o.visible=false;return}
   if(o.name==='Body'||o.name.startsWith('Steer_'))o.rotation.set(0,0,0)
   if(!o.isMesh)return
   if(o.parent.name==='Body')o.visible=true
   // The player's body deforms and sheds parts. Retain the intact
   // geometry for the reference run, including its indices.
   if(o.parent.name==='Body')o.geometry=o.geometry.clone()
   o.castShadow=o.receiveShadow=false
   o.material=o.name.startsWith('Wheel_')?tyre:o.material===car.glass?glass:paint
 })
 const place=tyreContact(model)
 return {model,draw(frame,height,opacity){
   paint.opacity=.39*opacity;glass.opacity=.2*opacity;tyre.opacity=.37*opacity
   place(frame.p,frame.a,height)
 }}
}

// Build once on first use. All subsequent attempts share the arches,
// course markings and at most one replay model per playable vehicle.
export function raceView(scene,height,cars){
 const group=new T.Group(),models=new Map()
 scene.add(group)
 let arches
 return s=>{
   const r=s.race
   const finish=s.dialog?.at==='finish'
   group.visible=!!r||finish
   if(finish&&arches){
     for(const m of models.values())m.model.visible=false
     for(const obj of arches)obj.visible=obj===arches.at(-1)
     return
   }
   if(!r)return
   if(!arches)arches=r.gates.map((gate,i)=>{
     const obj=arch(gate,i+1,i===r.gates.length-1,height)
     group.add(obj);return obj
   })
   for(const [i,obj] of arches.entries()){
     obj.visible=Math.abs(r.gates[i].m-r.metres)<275&&dist(s.car,r.gates[i].p)<182
   }
   for(const m of models.values())m.model.visible=false
   if(!s.showGhost||!r.ghost)return
   const gap=dist(s.car,r.ghost.p)
   if(gap<2.8||gap>105)return
   if(!models.has(s.vehicle)){
     const m=reference(cars.find(c=>c.spec===s.vehicle))
     models.set(s.vehicle,m);group.add(m.model)
   }
   const m=models.get(s.vehicle)
   m.model.visible=true
   m.draw(r.ghost,height,T.MathUtils.smoothstep(gap,2.8,6))
 }
}
