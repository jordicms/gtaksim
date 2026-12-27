// Fachadas ya montadas de las calles de `CALLES`, por casillas, para que el teléfono
// las descargue en vez de construirlas. Lo llama scripts/build.mjs en cada
// compilación, con el código y los datos de ese momento: no hay nada que rehacer a mano.
import {writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import {indexBlocks,SIZE} from '../src/stream.js'
import {lineX} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {recipe} from '../src/blocks.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {fachadasDe,claveDe,vidaDe,MENUDO,COTA} from '../src/acabado/fachada/tramo.js'
import {alzado,medidas} from '../src/acabado/fachada/alzado.js'
import {compactar,enCorto,paletaDe,tallaDe} from '../src/acabado/fachada/malla.js'
import {guardar,casillaDe} from '../src/acabado/fachada/hechas.js'
export const CALLES=/^castello-/
const MATERIALES=['revoco','piedra','madera','vidrio','vario','mate','ladrillo']
const NIVELES={movil:[1],pc:[0,1,2]}

// Lo mismo que hace `construir` en src/acabado/fachada/tramo.js.
export function montar(f,nivel,small){
 const m=medidas(f.block,f.i,f.spec,f),{a}=m,o=a.point(0,0,0),q=a.point(1,0,0),eje={x:q[0]-o[0],z:q[2]-o[2]}
 const tablas=[[],[]],lineas=[new Map(),new Map()]
 const linea=(e,v)=>{let n=lineas[e].get(v);if(n===undefined){n=tablas[e].length;lineas[e].set(v,n);tablas[e].push(v)}return n/32767}
 // En vez del sitio en la lámina, que se sabe al ponerla, el número de línea.
 const r=alzado(f.block,f.i,f.spec,{...vidaDe(f,small),hoja:{sobre:(s,t)=>[linea(0,s),linea(1,t)]}},nivel===2,m)
 const piezas=[]
 for(const [nombre,entera] of Object.entries(r.geometrias)){
   const g=compactar(nombre,entera,nivel?0:MENUDO,eje,small?o[1]+COTA:undefined)
   if(g)piezas.push({nombre,geometria:g.geometria,centro:g.centro,escala:g.escala})
 }
 let huella=null
 if(nivel<2){const [w,h]=tallaDe(2*m.mitad,a.height-m.bajo,!nivel);huella=r.huella(w,h);if(small)huella=enCorto(huella,w,h)}
 return {piezas,tablas,huella}
}
export function fachadas(data,calles=CALLES){
 const map={...data,street:survey(data)},{fronts,buildings}=cityBlocks(map),{cells}=indexBlocks(buildings),edge=z=>lineX(map.shore,z),vistas=new Map()
 for(const [id,grupo] of cells){
   const [x,z]=id.split(',').map(Number)
   for(const f of fachadasDe(recipe(grupo,x*SIZE,z*SIZE,map.street.height,edge,fronts).group))if(f.calles.some(c=>calles.test(c.id))){const k=claveDe(f.block,f.i);if(!vistas.has(k))vistas.set(k,f)}
 }
 return vistas
}
export function archivos(vistas){
 const out=new Map()
 for(const [perfil,niveles] of Object.entries(NIVELES)){
   const casillas=new Map()
   for(const [clave,f] of vistas){const k=casillaDe(perfil,f.block.p[f.i]);casillas.has(k)?casillas.get(k).push([clave,f]):casillas.set(k,[[clave,f]])}
   for(const [k,suyas] of casillas){
     for(const n of MATERIALES)paletaDe(n).fill(0).cuantos=0
     const casas=suyas.map(([clave,f])=>({clave,niveles:Object.fromEntries(niveles.map(n=>[n,montar(f,n,perfil==='movil')]))}))
     const paletas=Object.fromEntries(MATERIALES.map(n=>{const p=paletaDe(n);if(p.cuantos>15)throw Error('Demasiados acabados de '+n+' en '+k);return [n,Array.from({length:p.cuantos},(_,i)=>[Math.round(p[i*2]*255),Math.round(p[i*2+1]*255)])]}))
     out.set(k,guardar(casas,paletas))
   }
 }
 return out
}
export async function cocer(data){
 const manifest={};let bytes=0
 for(const [k,b] of archivos(fachadas(data))){
   const gz=gzipSync(b,{level:9}),hash=createHash('sha256').update(gz).digest('hex')
   await writeFile('web/zones/'+hash+'.gz',gz);manifest[k]=hash;bytes+=gz.length
 }
 console.log(Object.keys(manifest).length+' casillas de fachadas montadas · '+(bytes/1024).toFixed(0)+' KB')
 return manifest
}
