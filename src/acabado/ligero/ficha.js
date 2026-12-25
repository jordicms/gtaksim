import {lee} from './lista.js'

// Acabado ligero de una urbanización: la misma obra que las calles con ficha
// propia, sacada entera de los alzados ya medidos. De cada una se dice solo qué
// rectángulo ocupa; sus caras y sus vías las escribe scripts/ligero/caras.mjs.
// Las fachadas van en una sola ficha, para que no se note ningún borde por
// dentro. El suelo va por cuadros, que entran y salen según se anda.

// Una cara sin medir se queda lisa, con el color de su casa: ni huecos ni
// puertas supuestas. Un bloque alto quedaría como un muro ciego: sus caras sin
// medir no se tocan y siguen con el dibujo de siempre (`ALTO`, en plantas).
export const ALTO=3
const sobria=caras=>(block,i)=>{
 const p=block.p,f=([x,z])=>x.toFixed(1)+','+z.toFixed(1)
 if(caras[f(p[i])+'/'+f(p[(i+1)%p.length])+'/'+block.levels]===undefined)return
 const v=Object.values(block.elevations??{}).find(e=>e.tone)
 return {estimado:true,source:'estimado',plain:true,liso:true,tone:v?.tone??block.home?.tint??block.family?.tint??'#e9dcc3',trim:v?.trim??'#f0e7d6',upper:[],...block.fronts?.[i]?{}:{ground:[]}}
}
// Metros que cuentan como uno, en el ordenador y en el móvil: lo ligero llega
// menos lejos para caber en la memoria reservada a las fachadas.
const ACORTA=[1.5,1.2]
// Lo que asoman las casas por fuera de los límites, y el lado de cada cuadro.
const FONDO=20,LADO=250
export const cuadros=({x0,x1,z0,z1})=>{
 const out=[]
 for(let z=z0;z<z1;z+=LADO)for(let x=x0;x<x1;x+=LADO)out.push({x0:x,x1:Math.min(x1,x+LADO),z0:z,z1:Math.min(z1,z+LADO)})
 return out
}
// `datos`: {caras: lista comprimida, vias: {número de cuadro: ids de sus vías}}.
export function urbanizacion({id,nombre,limites,datos}){
 const caras=lee(datos.caras),{x0,x1,z0,z1}=limites
 const trozos=cuadros(limites).flatMap((marco,n)=>datos.vias[n]?[{id:id+'-'+n,nombre,ligera:true,marco,
   // Donde los datos no traen acera, no se inventa; y los jardines no se pavimentan.
   suelo:{vias:datos.vias[n],tramo:marco,soloAceras:true,sinSolera:true,acera:0,hondo:1.2}}]:[])
 if(trozos.length)trozos[0].fachadas={caras,medir:sobria(caras),acorta:ACORTA,marco:{x0:x0-FONDO,x1:x1+FONDO,z0:z0-FONDO,z1:z1+FONDO}}
 return trozos
}
