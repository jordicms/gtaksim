import assert from 'node:assert/strict'
import {cityBlocks} from '../../src/cityBlocks.js'
import {recipe} from '../../src/blocks.js'
import {axes} from '../../src/parcelasA/relieve.js'
import {alzadosB4} from '../../src/parcelasB4/alzados.js'

// A wide opening is not necessarily a licensed crossing. Identify the
// observed function independently of the size and rendering material.
// The face index is on the signed, *rendered* perimeter after assembly.
const surveys=[
 [18911,14,'persiana/41iv'],
 [18911,22,'persiana/41iy'],
 [18911,25,'portal/41iw'],
 [18911,26,'portón/41iw'],
 [19675,16,'puerta/41iu'],
 [19675,17,'servicio/41iu servicio/41iu'],
 [19718,2,'puerta/41ik cochera/41ig'],
 [19706,18,'persiana/41hu'],
 [19706,19,'persiana/41hu'],
 [19706,21,'persiana/41hv persiana/41hv'],
 [19706,22,'persiana/41hx'],
 [19706,24,'puerta/41hx portal/41hx'],
 [19706,26,'cochera/41hy'],
 [19850,20,'puerta/41hj'],
 [19850,21,'persiana/41hg'],
 [19830,8,'persiana/41gz puerta/41gz'],
 [19835,7,'puerta/41gm'],
 [19839,1,'puerta/41gj'],
 [19845,6,'puerta/41hb puerta/41hd'],
 [19847,2,'cochera/41gq'],
 [19823,6,'servicio/41ha'],
 [19827,10,'portal/41gy cochera/41gy'],
 [19609,10,'puerta/41gb'],
 [19608,3,'cochera/41gb puerta/41gb'],
 [19605,10,'puerta/41gf'],
 [19604,4,'portón/41gf puerta/41gf'],
 [19614,11,'portón/41fz'],
 [19612,2,'puerta/41fz'],
 [19610,5,'cochera/41ga'],
 [19622,2,'puerta/41fv puerta/41fv'],
 [19618,11,'puerta/41fx puerta/41fx'],
 [19616,8,'puerta/41fz'],
 [19625,5,'servicio/41fq'],
 [19626,0,'puerta/41fn'],
 [19626,8,'portón/41fo'],
 [19577,0,'portal/41fl'],
 [19572,0,'cochera/41fl'],
 [19632,0,'puerta/41fg cochera/41fh'],
 [19590,0,'cochera/41ff puerta/41ff'],
 [19588,0,'puerta/41eb'],
 [19585,0,'puerta/41fi portón/41fi'],
 [19582,0,'puerta/41fi puerta/41fi'],
 [19579,0,'portón/41fj puerta/41fj'],
 [19591,0,'puerta/41fa cochera/41fa'],
 [19591,1,'cochera/41fb'],
 [19591,13,'puerta/41ex'],
 [19591,14,'puerta/41eu persiana/41di'],
 [19630,0,'portal/41fa cochera/41fa'],
 [19600,6,'servicio/41fd'],
 [19598,2,'cochera/41ex'],
 [19599,4,'puerta/41ex'],
 [19644,2,'portal/41cm'],
 [19642,0,'puerta/41cn'],
 [19656,4,'puerta/41ch'],
 [19656,5,'portal/41cf persiana/41cf'],
 [19639,0,'persiana/41ce puerta/41ce persiana/41ce portal/41ce persiana/41cg puerta/41cg portón/41cg'],
 [19660,6,'portal/41cg garaje/41cf'],
 [20469,5,'servicio/41m'],
 [20471,6,'portal/41n portal/41n'],
 [20470,4,'portal/F5723'],
 [20475,8,'puerta/41q portal/41q'],
 [19564,1,'cochera/41f'],
 [21065,1,'servicio/41s'],
 [19668,0,'persiana/41bh'],
 [19668,23,'persiana/41bg'],
 [19668,24,'cochera/41at persiana/41at portal/41au persiana/41au cochera/41au portón/41av cochera/41av '+
   'portón/41aw persiana/41aw persiana/41aw portal/41ax persiana/41ax']
]
// Existing 512-unit retail drawings already include some non-commercial
// doors. Report those thresholds to viario without painting a second leaf.
// The graphics only imply a recess, so the survey reports the solid plane.
const illustrated=[
 [19675,18,'colon-olas',[[22,138,'portal','41ix'],[183,316,'persiana','41it'],[347,497,'persiana','41it']]],
 [19675,19,'peluqueria-oclock',[[294,443,'comercio','41ix']]],
 [19706,15,'segarra-six',[[140,372,'portal','41ie']]],
 [19706,15,'segarra-eight',[[140,372,'portal','F5521']]],
 [19706,15,'segarra-gates',[[18,242,'persiana','F5521'],[268,492,'persiana','F5521']]],
 [19706,15,'segarra-corner',[[55,323,'persiana','41if']]],
 [19850,22,'portal15',[[13,198,'persiana','F5561'],[222,331,'portal','41ho']]],
 [19843,1,'asesoria-garcia-julve',[[28,213,'acceso','41hn'],[368,495,'portal','41hn']]],
 [19856,2,'fuit-lounge',[[54,172,'portón','41hh'],[266,304,'puerta','41hk'],[362,450,'persiana','41hk']]],
 [19624,0,'como-en-casa',[[31,189,'persiana','41fo'],[229,367,'puerta','41fo']]],
 [19625,6,'el-raconet',[[18,90,'acceso','41fp']]],
 [19644,5,'pescalamarsala',[[187,483,'persiana','41cl']]],
 [22799,0,'querol-blind',[[36,472,'persiana','41cp']]],
 [22799,0,'kilkenny-centro-de-ingles',[[42,154,'portal','41cp']]],
 [22799,0,'querol-garage',[[20,456,'cochera','41cp']]],
 [19651,1,'el-lavadero',[[18,91,'portal','41ch'],[118,250,'persiana','41cj'],[342,474,'persiana','41cj']]]
]
export function portals(map){
 const {buildings,fronts}=cityBlocks(map),out=[]
 const active=new Set(alzadosB4.map(a=>a[0]))
 for(const [id,index,marks] of surveys){
   assert.ok(active.has(id)||([19600,19823].includes(id)&&index===6),id)
   const b=recipe([buildings[id]],0,0,map.street.height,()=>40,fronts).group[0]
   const f=b.elevations[index],a=axes(b,index)
   assert.ok(!b.overhang&&f.ground&&f.floors,id+'/'+index)
   const refs=marks.split(' ')
   for(const [i,[t,clear,,sill]]of f.ground.entries()){
     if(sill!==.06)continue
     const [kind,source]=refs.shift().split('/')
     const u=a.at(t),w=f.continuous?clear:Math.min(clear,a.length-2*Math.abs(u)-.018)
     assert.ok(w>0&&source,id+'/'+index)
     const point=(v,d=0)=>{
       const [x,,z]=a.point(v,0,-d)
       return [x,z]
     }
     const depth=f.recesses?.find(a=>a[0]===i)?.[1]??0
     out.push({id,index,kind,source,u,w,point,step:f.floors[i]+sill,depth})
   }
   for(const box of f.loggias||[]){
     if(!box.walkIn||box.from!==0)continue
     // Two or more doors sheltered by the same porch. Take the widths
     // and axes from the drawn slots, not the width of the whole opening.
     for(const [t,w,bottom]of box.slots){
       if(bottom>.201)continue
       const [kind,source]=refs.shift().split('/')
       const u=a.at(box.t)+box.w*(t-.5),depth=box.d
       const point=(v,d=0)=>{
         const [x,,z]=a.point(v,0,-d)
         return [x,z]
       }
       out.push({id,index,kind,source,u,w,point,step:a.bottom+bottom,depth})
     }
   }
   assert.equal(refs.length,0,id+'/'+index)
 }
 for(const [id,index,panel,slots]of illustrated){
   const b=recipe([buildings[id]],0,0,map.street.height,()=>40,fronts).group[0]
   const {at,length,point:p}=axes(b,index)
   const store=b.fronts[index].stores.find(r=>(r.panel??r.id)===panel)
   assert.ok(store,panel)
   const unit=(store.right-store.left)/512
   const point=(u,d=0)=>{
     const [x,,z]=p(u,0,-d)
     return [x,z]
   }
   for(const [l,r,kind,source]of slots){
     const u=at((store.left+(l+r)*unit*.5)/length),w=(r-l)*unit
     out.push({id,index,kind,source,u,w,point,step:store.ground,depth:0})
   }
 }
 return out
}
