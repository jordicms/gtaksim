import {clamp,dist,move,yaw} from './geo.js'
import {walkLine,arrivalPath} from './torreon.js'

export const distance=points=>points.slice(1).reduce((sum,p,i)=>sum+dist(points[i],p),0)
export function coastalRoute(map){
 const links=[664892697,55378185,586081225,499525339,499525338,23995838,664892729,441628273,24842276]
 const streets=links.map(id=>map.roads.find(r=>r.id===id))
 const axis=streets.flatMap((r,i)=>i?r.p.slice(1):r.p)
 // Hold the centre of the one-way lanes. Move into the right lane on the
 // approach to the two-way road and return for the fork at the north end.
 const shift=z=>1.51*Math.min(clamp((2049-z)/14,0,1),clamp((z-385)/12,0,1)+clamp((352-z)/14,0,1))
 const path=[]
 for(let i=1;i<axis.length;i++){
   const a=axis[i-1],b=axis[i],l=dist(a,b)
   const steps=Math.ceil(l/5)
   for(let j=0;j<steps;j++){
     const x=a[0]+(b[0]-a[0])*j/steps,z=a[1]+(b[1]-a[1])*j/steps
     const prev=!j&&i>1?axis[i-2]:a
     const angle=Math.atan2(prev[0]-b[0],prev[1]-b[1])
     const d=shift(z)
     path.push([x+d*Math.cos(angle),z-d*Math.sin(angle)])
   }
 }
 const [x,z]=axis.at(-1),[u,v]=axis.at(-2),a=Math.atan2(u-x,v-z)
 path.push([x+shift(z)*Math.cos(a),z-shift(z)*Math.sin(a)])
 return {path,axis,streets}
}

export function itinerary(map){
 const road=coastalRoute(map).path
 const a=yaw(road.at(-2),road.at(-1)),end=road.at(-1)
 // Pull into the space beyond the last angled parking bay. The walk
 // skirts the roundabout and joins the promenade on the seaward side.
 const p=(d,x=0)=>move(end,a,d,x)
 const car=[...road.slice(0,-6),p(-24),p(-20,.54),p(-16,1.9),p(-12,3.54),p(-9,4.14),p(-5,4.23)]
 const foot=[p(-5,6.41),...arrivalPath,
   ...walkLine(map).reverse().slice(1),[-21.74,-1671.8],[-14,-1671.7]]
 return {car,foot}
}
