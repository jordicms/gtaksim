import {footprint,offset} from './ratlla.js'
import {diners} from './diners.js'

// One coordinate frame for every garden, front and terrace. The same
// placement sets the footprint, the guest positions and the visible props.
export function gardenPlan(sites,obstacles,zone){
 const props=[],dining=[],shades=[],areas=[]
 const {join,guests}=diners()
 function focus(name){
   const o=sites[name]
   const q=(x,z,a=0)=>{const r=offset(o,x,z);r[2]+=a;return r}
   const area=(x,z,w,d)=>areas.push({p:footprint(q(x,z),w,d)})
   const solid=(p,kind)=>obstacles.push({p,[zone]:kind})
   const element=(kind,x,z,w,d,h,a=0)=>{
     const p=q(x,z,a)
     props.push({name,kind,p,w,d,h,x,z,a})
     solid(footprint(p,w,d),kind)
   }
   const palm=(x,z,h)=>element('palm',x,z,.56,.56,h)
   const hedge=(x,z,w,d,h)=>element('hedge',x,z,w,d,h)
   const sun=(x,z,size,kind)=>{
     shades.push({name,x,z,size,kind})
     solid(footprint(q(x,z),.12,.12),'parasol')
   }
   return {area,element,palm,hedge,sun}
 }
 function meal(venue,origin,x,z,y,palette,high=false){
   const q=offset(origin,x,z),i=dining.length
   const sitting=y+(high?.767:.51)
   const width=high?.496:1.04
   dining.push({venue,origin,x,z,y,palette,q,high,width})
   // A table on the deck must not block the walkway beneath.
   if(y<1)obstacles.push({p:footprint(q,width,2.067),[zone]:'table'})
   if(i%3!==1)join(venue,origin,q,sitting,.747,9.23,12.09,false,i%4===0?-1:0)
   if(i%5!==2)join(venue,origin,q,sitting,.747,12.49,16.28)
   if(i%3!==0)join(venue,origin,q,sitting,.747,19.74,23.21)
 }
 return {focus,meal,props,dining,shades,areas,guests}
}
