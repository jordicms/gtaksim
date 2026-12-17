import {footprint,offset} from './ratlla.js'
import {innLocal} from './bancales.js'
import {diners} from './diners.js'

export const innPoint=(origin,x,z,a=0)=>{
 const p=offset(origin,x,z)
 p[2]+=a
 return p
}

// Shared local coordinates for gates, parked cars, furniture, actors,
// and their footprints. Each site adds the fixtures it actually has.
export function patioPlan(obstacles,parked,tag){
 const sites=[],items=[],fields=[],bays=[],{guests,join}=diners()
 function plot(origin,id,bounds){
   const limit=Math.hypot(...[0,2].map(k=>Math.max(Math.abs(bounds[k]),Math.abs(bounds[k+1]))))
   sites.push({origin,id,bounds,limit})
   const q=(x,z,a)=>innPoint(origin,x,z,a)
   function add(type,x,z,w,d,a=0,j=0,lift=0){
     const p=q(x,z,a)
     items.push({type,p,w,d,j,lift})
     if(w>0)obstacles.push({p:footprint(p,w,d),[tag]:type})
     return p
   }
   function line(type,x1,z1,x2,z2,d,j=0,lift=0){
     return add(type,(x1+x2)/2,(z1+z2)/2,Math.hypot(x2-x1,z2-z1),d,Math.atan2(z1-z2,x2-x1),j,lift)
   }
   function chairs(rows,style=0,lift=0){
     for(const [i,[x,z,a=0]] of rows.entries()){
       const floor=typeof lift==='function'?lift(q(x,z)):lift
       const p=add('seat',x,z,1.81,.84,a,style,floor)
       if(i%4!==2)join(id,p,p,floor+.47,.601,12.12+.071*i,16.9-.04*i,true,i%3===1?-1:0)
     }
   }
   function car(x,z,a){
     const p=q(x,z,a)
     bays.push(p)
     parked.push({p:p.slice(0,2),a:Math.PI-p[2],seed:((bays.length*35+16)%103)/103,v:0,parked:true,[tag]:id})
     obstacles.push({p:footprint(p,1.88,4.29),parked:true,[tag]:'car'})
   }
   function trees(list){
     for(const [x,z,f=1] of list)add('pine',x,z,.56*f,.56*f,0,f)
   }
   function patch(kind,...points){fields.push([kind,points.map(([x,z])=>q(x,z).slice(0,2))])}
   return {add,q,line,chairs,car,trees,patch}
 }
 function reserved(x,z){
   for(const {origin,limit,bounds:[u1,u2,v1,v2]} of sites){
     if(Math.abs(x-origin[0])>limit||Math.abs(z-origin[1])>limit)continue
     const [u,v]=innLocal(origin,x,z)
     if(u>=u1&&u<=u2&&v>=v1&&v<=v2)return true
   }
   return false
 }
 function complete(pavement){
   if(sites.length)return {sites,items,fields,guests,bays,reserved,pavement}
 }
 return {plot,complete}
}
