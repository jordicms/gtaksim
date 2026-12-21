import {porticoFoot} from '../parcelasB4/arqueria.js'
import {frameFeet} from '../parcelasB4/marquesinas.js'
import {vestibules,recessedRing} from '../parcelasB4/zaguanes.js'
import {bayPlan} from '../parcelasB3/miradorSalmon.js'
import {vegasGround} from '../parcelasB3/plantaVegas.js'
import {towerBase} from '../parcelasB3/pilaresVegas.js'
import {galleryPlan} from './terrazasAbiertas.js'
import {cornerPlan} from './esquinero.js'
import {parkingPlan} from './chapa.js'
import {porticoPlan} from './galerias.js'
import {stairCurve} from './torreta.js'
import {dist} from '../geo.js'
import {balconyPosts} from './curvas.js'
import {posts52} from './plataforma.js'
import {surveyedFaces,matches,validCorte} from './alzados.js'

// A BU ring can represent the outside of an upstairs gallery. Recess
// ONLY the walkable bays of its ground floor. Return each pier to the
// street plane and leave the full polygon intact for the roof survey.
export function privateGround(map){
 const buildings=map.buildings
 const replacements=new Map(),arcades=new Map()
 const joined=validCorte(buildings),rings=new Set()
 for(const [id,edge,stamp,,f] of surveyedFaces){
   const b=buildings[id],slots=f.recesses?vestibules(f):f.loggias?.filter(t=>t.from===0&&t.walkIn)
   // Shop panels are fitted after joining short edges on the opposite
   // street. A recess in the original ring still needs its two exact
   // endpoints and height to match, even when its index has changed.
   const i=f.solidEdge&&b?.p.length===f.solidEdge[0]?f.solidEdge[1]:edge
   if(!matches(b,i,stamp,f))continue
   if(f.retailBase){
     arcades.set(id,[f.retailBase.ring])
     continue
   }
   if(f.cantilever){
     // The supporting wall belongs to the neighbouring building. Keep
     // only a narrow bearing strip behind it at pedestrian level.
     const [,j]=f.cantilever,n=b.p.length,a=b.p[j],c=b.p[(j+1)%n]
     const from=(v,d)=>v.map((q,k)=>q+.064*(q-d[k])/dist(v,d))
     const strip=[a,c,from(c,b.p[(j+2)%n]),from(a,b.p[(j+n-1)%n])]
     // Clip a bearing to solid masonry when the adjacent wall has a door
     // recessed under this flight. Never leave a strip across the doorway.
     if(f.bearing){
       const [l,r]=f.bearing
       const at=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t)
       arcades.set(id,[[at(a,c,l),at(a,c,r),at(strip[3],strip[2],r),at(strip[3],strip[2],l)]])
     }else arcades.set(id,[strip])
     continue
   }
   if(f.envelope){
     arcades.set(id,[recessedRing(f.envelope)])
     continue
   }
   if(f.galleryProfile){
     const {ring,piers}=galleryPlan(b.p,i,f.galleryProfile)
     arcades.set(id,[ring,...piers])
     continue
   }
   if(f.vegas){
     arcades.set(id,vegasGround(f.vegas))
     continue
   }
   if(f.twin){
     arcades.set(id,towerBase(b.p))
     continue
   }
   if(f.magna){
     arcades.set(id,f.magna.ground)
     continue
   }
   if(f.joint==='52'){
     if(joined)rings.add(id)
     continue
   }
   if(f.whiteArcade){
     arcades.set(id,porticoFoot(b.p,i,f.whiteArcade))
     continue
   }
   if(f.cornerPorch){
     const {body,pillar,step}=cornerPlan(b.p,i,f.cornerPorch)
     arcades.set(id,[body,pillar,...step?.guards??[]])
     continue
   }
   if(f.stack){
     arcades.set(id,balconyPosts(f.stack))
     continue
   }
   if(f.flatPatio){
     arcades.set(id,frameFeet(b.p,i,f.flatPatio))
     continue
   }
   if(f.shelter){
     arcades.set(id,parkingPlan(b.p,f.shelter).piers)
     continue
   }
   if(f.colonnade){
     arcades.set(id,porticoPlan(b.p,i,f.colonnade).piers)
     continue
   }
   if(!slots?.length&&!f.turret&&!f.glazedBay)continue
   const a=b.p[i],end=b.p[(i+1)%b.p.length],len=dist(a,end)
   const dx=(end[0]-a[0])/len,dz=(end[1]-a[1])/len
   const point=(u,d)=>[a[0]+u*dx-dz*d,a[1]+u*dz+dx*d]
   if(!replacements.has(id))replacements.set(id,[])
   if(f.glazedBay){
     replacements.get(id)[i]=bayPlan(len,f.glazedBay).reverse().map(([u,d])=>point(len-u,-d))
     continue
   }
   if(f.turret){
     replacements.get(id)[i]=stairCurve(len,f.turret).reverse().map(([u,d])=>point(len-u,-d))
     continue
   }
   const profile=[]
   for(const {t,w,d,posts} of slots.reverse()){
     const u=len*(1-t),l=u-w/2,r=u+w/2
     profile.push(point(l,0),point(l,d),point(r,d),point(r,0))
     for(const [x,width,back=.04] of posts||[]){
       const q=r-x*w,left=q-width/2,right=q+width/2
       if(!arcades.has(id))arcades.set(id,[null])
       arcades.get(id).push([point(left,back),point(right,back),point(right,back+width),point(left,back+width)])
     }
   }
   replacements.get(id)[i]=profile
 }
 // Each of the old solid footprints is replaced by part of the same
 // colonnade. The remaining posts are indexed after the source buildings.
 if(rings.size){
   const parts=posts52()
   for(const id of rings)arcades.set(id,[parts.shift()])
   arcades.get(rings.values().next().value).push(...parts)
 }
 if(!replacements.size&&!arcades.size)return buildings
 const out=buildings.slice()
 for(const [id,faces]of replacements){
   const b=buildings[id]
   out[id]={...b,p:b.p.flatMap((p,i)=>faces[i]?[p,...faces[i]]:[p])}
 }
 for(const [id,piers]of arcades){
   if(piers[0])out[id]={p:piers[0]}
   for(const p of piers.slice(1))out.push({p})
 }
 return out
}
