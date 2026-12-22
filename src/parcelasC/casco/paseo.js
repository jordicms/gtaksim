import {vallas} from './vallas.js'
import {lindes} from './lindes.js'

// El paseo dibujaba un murete deducido por delante de todos los jardines.
// Se retira solo donde la villa ya tiene su cierre medido hacia el mar.
export function paseoCasco(map){
 if(map.buildings?.[20861]?.p[0].join()!=='-1007.7,-242')return ()=>false
 const tramos=[]
 for(const [cp,[lines,,,mar]]of lindes)if(vallas.get(cp).mar)for(const j of mar??[]){
   const z=lines[j].map(p=>p[1])
   tramos.push([Math.min(...z)-.4,Math.max(...z)+.4])
 }
 return z=>tramos.some(([a,b])=>z>=a&&z<=b)
}
