import {rect} from './geo.js'

// OSM N1817382228 locates the instrument, close to the west end of
// the pool. The outline of the small play area locates its other side.
// Public space also includes the approach between the café and Les Creus.
export const guitar=[-867.34,-205.58]
export function estacioPlan(map,obstacles){
 if(!map.surfaces?.some(([name,p])=>name==='playground'&&p.some(([x,z])=>
   Math.abs(x+869.8)<.4&&Math.abs(z+202.9)<.4)))return
 const items=[]
 const add=(type,x,z,w,d,a=0)=>{
   const p=[x,z]
   items.push({type,p,w,d,a})
   // The existing street furniture system takes care of loose benches
   // and bins. Only fixed fittings should stay in the collision grid.
   if(w)obstacles.push({p:rect(x,z,w,d),estacio:type})
 }
 add('pool',guitar[0]+1.83,guitar[1],6.97,3.54)
 add('slide',-867.22,-199.71,4.23,1.24)
 add('board',-866.68,-201.91,1.28,.165)
 add('spring',-868.88,-210.18,2.38,.67)
 add('spring',-863.53,-214.31,2.38,.67)
 add('pony',-865.38,-209.28,.47,.94)
 add('cycle',-861.98,-211.22,.92,.41)
 add('flower',-864.49,-212.29,.63,.63)
 for(const [x,z] of [[-860.15,-205.25],[-859.91,-212.82],[-859.54,-199.57],
   [-863.56,-194.5],[-870.35,-194.51],[-868.33,-216.74],[-875.13,-216.54]])
   add('plane',x,z,.48,.48)
 // Long sides parallel to Pérez Bayer, with breaks for the pedestrian
 // crossing, the benches and the path towards the terrace.
 for(const [x,z,d] of [[-858.78,-214.27,3.53],[-858.78,-208.99,3.11],
   [-858.78,-202.59,3.65],[-858.78,-198.94,3.65]])
   add('fence',x,z,.086,d)
 for(const [x,z,w] of [[-864.78,-195.74,4.78],[-871.24,-195.74,2.42],[-864.03,-216.62,5.08]])
   add('fence',x,z,w,.086)
 for(const [i,[x,z]] of [[-873,-195.74],[-869.87,-195.74],[-867.34,-195.74],
   [-861.89,-195.74],[-858.83,-196.6],[-858.78,-200.77],[-858.78,-207.51],
   [-858.78,-212.73],[-860.8,-216.63],[-867.08,-216.63]].entries())
   add(i%3?'bush':'thuja',x,z,.84,.83)
 add('lamp',-872.65,-216.67,.24,.24)
 add('lamp',-858.73,-195.69,.24,.24)
 for(const [x,z,a] of [[-859.42,-203.09,Math.PI/2],[-859.42,-209.17,Math.PI/2],
    [-864.07,-215.98,Math.PI],[-864.51,-196.42,0]])
   add('bench',x,z,0,0,a)
 add('bin',-859.27,-201.68,0,0)
 add('bin',-862.66,-216.02,0,0)
 return items
}
