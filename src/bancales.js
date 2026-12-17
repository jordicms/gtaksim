// Local metres along each front. Positive Z faces the arriving guest.
// All levels are estimates tied back into the existing 50 m DEM.
// The CV-147 keeps its own cross-sections, grades and banking.
export const desertInn=[-4450.2,512.4,-Math.atan2(2.6,5)]
export const bruno=[-4360.9,1611.25,Math.atan2(-16.9,-.4)]
export const refugi=[-2558.1,3038,Math.atan2(1,-3.4)]
export const inns=[desertInn,bruno,refugi]
// Origins are projections of the public gates on the two streets.
export const club=[-3246.7,3211.1577,-0.3676187132265]
export const ebre=[-2933.309,3074.6525,-2.1302109037]
export const clubGround=102.21,poolGround=99.92

export function innLocal(origin,x,z){
 const [a,b,r]=origin,c=Math.cos(r),s=Math.sin(r)
 return [(x-a)*c-(z-b)*s,(x-a)*s+(z-b)*c]
}
function blend(a,b,t){
 if(t<=0)return a
 if(t>=1)return b
 return a+(b-a)*t*t*(3-2*t)
}

// Shape these two terraces before fitting the grade of Carrer Ample
// and Riu Ebre. The road surface, wheels and walking height must agree.
export function montornesLevel(roads){
 const hasClub=roads.some(r=>r.id===24271365)
 const hasEbre=roads.some(r=>r.id===24270833)
 return (x,z,base)=>{
   if(hasClub&&x> -3314&&x< -3117&&z>3054&&z<3261){
     const [u,v]=innLocal(club,x,z)
     // Street entrance and the lower court share an eaves line. Ease
     // down around either side of the house, not across the pool.
     const drop=Math.max((-v-16.5)/13.1,(u-8.5)/9.3)
     const street=blend(clubGround,poolGround,drop)
     const pad=blend(street,103.49,(-u-14.77)/15.42)
     const w=Math.min((u+61)/21,(78-u)/31,(v+141)/25,(20-v)/17)
     return blend(base,pad,w)
   }
   if(hasEbre&&x> -2983&&x< -2846&&z>3012&&z<3163){
     const [u,v]=innLocal(ebre,x,z)
     // A shallow change of grade behind the gates. The twins sit
     // on a common slab and the pools follow the lower garden.
     const w=Math.min((u+60)/18,(62-u)/16,(v+62)/13,(16-v)/13)
     return blend(base,blend(87.72,86.36,(-v-11.82)/13.1),w)
   }
   return base
 }
}

export function innLevel(roads,mountain){
 const hasInn=roads.some(r=>r.id===318128063)
 const hasBruno=roads.some(r=>r.id===443045712)
 const hasRefugi=roads.some(r=>r.id===23997153)
 if(!hasInn&&!hasBruno&&!hasRefugi)return mountain
 // The terrain cut for the through-road takes precedence over the local
 // DEM. Shape the terraces afterwards, clear of the verges.
 const level=(x,z)=>{
   const base=mountain(x,z)
   if(x> -2502)return base
   if(hasInn&&x> -4528&&x< -4368&&z>423&&z<606){
     const [u,v]=innLocal(desertInn,x,z)
     // Two drives diverge near the parking apron. Continue the
     // natural gradient above the fork, keeping both doors level.
     const weight=Math.min((u+45)/23,(46-u)/26,(v+66)/32,(64-v)/49)
     const rise=Math.max(0,v-14)
     return blend(base,370.77+rise*.243,weight)
   }
   if(hasBruno&&x> -4399&&x< -4293&&z>1550&&z<1672){
     const [u,v]=innLocal(bruno,x,z)
     const gap=mountain.corridor?.distance(x,z)??Infinity
     const w=Math.min((u+39)/23,(48-u)/30,(v+62)/30,(23-v)/14,(gap-6.64)/5.04)
     const lane=345.86-.071*Math.max(0,u-17)
     return blend(base,lane,w)
   }
   if(hasRefugi&&x> -2610&&x< -2502&&z>2995&&z<3095){
     const [u,v]=innLocal(refugi,x,z)
     const w=Math.min((u+23)/12,(26-u)/10,(v+32)/15,(13-v)/5)
     return blend(base,72.29,w)
   }
   return base
 }
 return Object.assign(level,mountain)
}
