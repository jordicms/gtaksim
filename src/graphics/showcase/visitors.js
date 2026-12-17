import * as T from 'three'
import {crowd} from '../../litoral.js'
import {sandHeight,walk} from './layout.js'

// Static seating and open walking lanes. Litoral's animated actors get
// a private clock and list. Nothing is added to the simulation population.
export function visitors(parent,models,layout){
 const group=new T.Group()
 parent.add(group)
 const floor=x=>x>walk?sandHeight(x):0
 const draw=crowd(group,floor,models)
 const people=[],eye=[0,0]
 const data={player:()=>eye,traffic:[],people,extras:[],event:''}
 const chairs=layout.items.filter(p=>p.asset.node==='silla_terraza')
 for(const [j,color,seed] of [[4,'#e6b759',.349],[5,'#da7854',.904],
                               [10,'#78b8b2',.727],[11,'#edc586',.28],[13,'#ed8069',.89]]){
   const {transform}=chairs[j]
   const [x,,z]=transform.elements.slice(12)
   const a=Math.atan2(transform.elements[8],-transform.elements[10])
   people.push({p:[x,z],origin:[x,z],type:'diner',a,v:0,shirt:color,seed,sitting:.574})
 }
 const lanes=[]
 for(const [x,z,dir,seed,shirt] of [
   [.76,-10.51,-1,.107,'#518d9a'],[1.46,-10.87,-1,.883,'#edb552'],
   [-.24,-20.4,1,.684,'#ed8e6e'],[.11,-35.7,-1,.239,'#8eac8a'],
   [21.37,-2.16,-1,.256,'#d67555'],[22.38,-2.66,-1,.767,'#4e9a98']
 ]){
   const actor={p:[x,z],a:dir===-1?0:Math.PI,v:1.04,type:'walk',seed,shirt}
   people.push(actor);lanes.push({actor,z,dir})
 }
 return (camera,rhythm,t,enabled)=>{
   group.visible=enabled
   if(!enabled)return
   eye[0]=camera.position.x;eye[1]=camera.position.z
   for(const {actor,z,dir} of lanes){
     actor.travelled=t*actor.v
     actor.p[1]=((z+72+dir*actor.travelled)%144+144)%144-72
   }
   data.t=t;data.rhythm=rhythm
   draw(data,0,true)
 }
}
