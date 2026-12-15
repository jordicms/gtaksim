import {apartmentBand} from './promenadeFlats.js'

// A building keeps the same material family on all its exposed edges.
// Variations use position instead of the order in which sectors load.
export const skins=['mirador','azul','coral','galeria','porche','tierra','piedra','taller','pueblo','patio','levante','miel','rocas','vistamar','cristal','crema']
export const courses=64
export function skinStyle([x,z],h,coastal){
 const named=h>34?apartmentBand(x,z):undefined
 if(named!==undefined)return named
 const key=Math.abs(Math.floor(x*25.39+z*79.17))
 const pick=k=>k[key%k.length]
 if(x< -3120||x< -2090&&z<480)return pick([5,6,6,9])
 if(x< -1580&&z>260&&z<1188)return h>14?9:pick([7,7,9,11])
 if(x> -1450&&x< -666&&z> -730&&z<278)return h>11?pick([11,9,8,2]):pick([8,5,8,9])
 if(h>12){
   if(coastal&&z< -280)return pick([0,2,3,11])
   if(coastal&&z<1550)return pick([0,1,2,3,10])
   if(coastal&&z<2950)return pick([0,3,10,2])
   if(coastal)return pick([1,0,10,2,10,3])
   return pick([0,2,11,11,3,9])
 }
 if(coastal&&z<320)return pick([4,5,4,0,8])
 if(coastal)return pick([0,3,4,9,10,4])
 if(x< -1640||z>3075)return pick([5,6,4,8,9])
 return pick([5,9,11,4,8])
}
