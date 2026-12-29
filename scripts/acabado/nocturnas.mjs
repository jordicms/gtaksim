// El nombre que lleva en las listas de lo visible cada malla de luces de las casas
// (src/calleviva/noche.js), en ordenador y en móvil. De día tienen el material apagado y la
// herramienta mira de día: no puede saber si se ven, así que no han de salir en ninguna.
//   node scripts/acabado/nocturnas.mjs [quitar]
// Dice qué listas las llevan; con «quitar», las saca de ellas sin rehacer nada más.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {luces,mallaDeLuces} from '../../src/calleviva/noche.js'
import {firma} from '../../src/acabado/vista/firma.js'
import {escribe,lee} from '../../src/acabado/vista/lista.js'
import {terrainBed} from '../../src/terrain.js'
import {SIZE} from '../../src/stream.js'
import {lineX} from '../../src/geo.js'

// Como en src/region.js: una malla por sector, con la mancha del suelo sobre su rejilla.
export function nocturnas(map){
 const {height}=map.street,sectores=new Map(),nombres=new Set(),visto=new Map()
 const pt=(x,z)=>{
   const k=x+','+z
   if(!visto.has(k)){const a=Math.min(x,lineX(map.shore,z)-21);visto.set(k,[a,(height.lecho??height)(a,z)-.23,z])}
   return visto.get(k)
 }
 for(const t of luces(map)){const k=Math.floor(t.x/SIZE)+','+Math.floor(t.z/SIZE);sectores.has(k)?sectores.get(k).push(t):sectores.set(k,[t])}
 for(const filas of sectores.values())for(const small of [false,true]){
   const m=mallaDeLuces(filas,(x,z)=>terrainBed(x,z,pt,height.corridor),small)
   if(m)nombres.add(firma(m))
 }
 return nombres
}
export const lleva=(vista,noche)=>vista.nombres.split(' ').filter(n=>noche.has(n))
// La misma lista sin esas piezas: se quita su nombre y, en cada casilla, su bit.
export function sin(vista,noche){
 const n=vista.nombres.split(' '),quedan=n.map((q,i)=>i).filter(i=>!noche.has(n[i])),bytes=Math.ceil(quedan.length/8)
 return {...vista,nombres:quedan.map(i=>n[i]).join(' '),casillas:Object.fromEntries(Object.entries(vista.casillas).map(([k,t])=>{
   const a=lee(t),b=new Uint8Array(bytes);quedan.forEach((i,u)=>{if(a[i>>3]&1<<(i&7))b[u>>3]|=1<<(u&7)});return [k,escribe(b)]
 }))}
}
export const texto=v=>`// Lo escribe scripts/acabado/oculto.mjs. No se toca a mano.\nexport default {lado:${v.lado},alto:${v.alto},nombres:'${v.nombres}',casillas:{\n${Object.entries(v.casillas).map(([k,b])=>` '${k}':'${b}'`).join(',\n')}\n}${v.huellas?`,huellas:{\n${Object.entries(v.huellas).map(([k,h])=>` '${k}':'${h}'`).join(',\n')}\n}`:''}}\n`
if(import.meta.url===pathToFileURL(process.argv[1]??'').href){
 const {map}=await import('../laderas/ciudad.mjs'),{calles}=await import('../../src/acabado/calles/indice.js'),noche=nocturnas(map)
 let n=0
 for(const c of calles){
   const l=c.vista?lleva(c.vista,noche):[];if(!l.length)continue
   n++;console.log(`${c.id}: ${l.length}`)
   if(process.argv[2]!=='quitar')continue
   const f=new URL(`../../src/acabado/calles/${c.id}/vista.js`,import.meta.url)
   if(readFileSync(f,'utf8')!==texto(c.vista))throw Error(c.id+': el archivo no es como lo escribe oculto.mjs')
   writeFileSync(f,texto(sin(c.vista,noche)))
 }
 console.log(`${noche.size} mallas de luces · ${n} listas las llevan`)
}
