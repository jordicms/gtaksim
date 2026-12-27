import {calles} from '../calles/indice.js'

// Dónde manda el acabado: los marcos de las calles registradas, con un margen
// para entrar poco a poco. El sombreado lo lee del mapa de terreno.js.
export const margen=24
// Metros que faltan para entrar en el marco; negativo, si ya se está dentro.
export const falta=(x,z,{x0,x1,z0,z1})=>Math.max(x0-x,x-x1,z0-z,z-z1)
export const lejania=(x,z,{x0,x1,z0,z1})=>Math.hypot(Math.max(0,x0-x,x-x1),Math.max(0,z0-z,z-z1))
export function pesoEn(x,z,marco,m=margen){
 const t=Math.min(1,Math.max(0,1-falta(x,z,marco)/m))
 return t*t*(3-2*t)
}
// Las calles que pueden tener algo que decir a menos de ALCANCE metros, por
// casillas: son cientos, y esto se pregunta miles de veces por cuadro.
const LADO=64,ALCANCE=90,ninguna=[],clave=(i,j)=>i*65536+j
let casillas
// Las calles importan este archivo: el índice se hace al preguntar, no al cargar.
function repartir(){
 casillas=new Map()
 for(const c of calles){
   const {x0,x1,z0,z1}=c.marco,a=v=>Math.floor(v/LADO)
   for(let i=a(x0-ALCANCE);i<=a(x1+ALCANCE);i++)for(let j=a(z0-ALCANCE);j<=a(z1+ALCANCE);j++){
     const k=clave(i,j),l=casillas.get(k)
     if(l)l.push(c);else casillas.set(k,[c])
   }
 }
 return casillas
}
export const callesCerca=(x,z,m=0)=>m>ALCANCE?calles:(casillas??repartir()).get(clave(Math.floor(x/LADO),Math.floor(z/LADO)))??ninguna
export function peso(x,z,m=margen,propias=false){
 let p=0
 for(const c of callesCerca(x,z,m))if(!propias||!c.ligera)p=Math.max(p,pesoEn(x,z,c.marco,m))
 return p
}
// Solo las calles con ficha propia. En una urbanización ligera, los árboles y las
// aves se quedan como estaban: sueltos costaban más que las fachadas.
export const pesoPropio=(x,z,m=margen)=>peso(x,z,m,true)
export const enAlguna=(x,z,m=0)=>callesCerca(x,z,m).some(c=>falta(x,z,c.marco)<m)
// Marcos que tocan un cuadrado de lado l.
export const rozan=(x,z,l,m=0,de=c=>c.marco)=>calles.filter(c=>{const q=de(c);return q&&x<q.x1+m&&x+l>q.x0-m&&z<q.z1+m&&z+l>q.z0-m})
// Árboles de calle del tramo. centre.js los aparta aquí para poder alternarlos;
// sin la prueba, `huerto` vale null y se montan con el resto como siempre.
// `tierra` añade su sombreado al terreno por sectores.
// `levantar` recibe los edificios de cada sector con sus medidas ya resueltas.
// `tapia` pone enfoscado a los cierres de las fincas.
export const vivero={huerto:null,levantar:null,tierra:null,tapia:null}
