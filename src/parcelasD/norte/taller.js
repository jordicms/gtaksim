// D norte usa el generador de fachadas del casco con su propio plano medido.
import plano from './plano.js'
import {blank} from '../../parcelasB3/casas.js'
import {lienzos,taller} from '../../parcelasC/casco/fachada.js'

export const {lotes,finca,filas}=taller(plano)
export {lienzos}
export const F='Catastro, foto de fachada de abril de 2017, y ortofoto PNOA'
export const E='Estimado con la ortofoto PNOA y las medidas de Catastro'
export const volumen=(cp,bu)=>lotes.get(cp).find(v=>v.bu===bu)
// Reparte un mismo tratamiento entre varios cuerpos.
export const cuerpos=(bus,spec)=>Object.fromEntries(bus.map(b=>[b,spec]))

// Frentes que ya están bien hechos a mano: la fila medida solo viste las
// caras que faltan y no toca el resto del edificio.
const parciales=new Map()
export const conserva=(bu,caras)=>parciales.set(bu,caras)
const tiendas=new Set([...lotes.values()].flat().flatMap(v=>v.kinds.flatMap((k,i)=>k.c==='S'?[v.bu+'/'+i]:[])))
export const medidas=()=>filas().flatMap(row=>{
 const [bu,i,stamp,source,spec]=row
 if(!parciales.has(bu))return [row]
 if(parciales.get(bu)?!parciales.get(bu).includes(i):tiendas.has(bu+'/'+i))return []
 const {whole,rest,align,domestic,...own}=spec
 return [[bu,i,stamp,source,own]]
})

// Marquesina de aparcamiento: chapa inclinada sobre pilares por los dos lados
// largos. El sitio de cada esquina es el de Catastro.
export const marquesinas=[]
export function marquesina(cp,bus,{metal='#8b8f8e',color='#a8aaa4',alto=2.45,caida=.24,paso=5}={}){
 for(const bu of bus){
   const {ring,levels}=volumen(cp,bu),n=ring.length
   const long=ring.map((a,i)=>[Math.hypot(ring[(i+1)%n][0]-a[0],ring[(i+1)%n][1]-a[1]),i]).sort((a,b)=>b[0]-a[0])[0][1]
   const a=ring[long],b=ring[(long+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
   const u=ring.map(([x,z])=>(x-a[0])*dx+(z-a[1])*dz),v=ring.map(([x,z])=>(z-a[1])*dx-(x-a[0])*dz)
   const [p,q,r,s]=[Math.min(...u),Math.max(...u),Math.min(...v),Math.max(...v)],far=Math.max(...v.map(Math.abs))===s?s:r,near=far===s?r:s
   const at=(u,v)=>[+(a[0]+dx*u-dz*v).toFixed(3),+(a[1]+dz*u+dx*v).toFixed(3)],half=Math.floor(n/2)
   marquesinas.push([bu,long,[a,b,levels].join('/'),'Catastro, ortofoto PNOA y foto de 2017',{...blank(metal),domestic:true,
     whole:[n,0,...ring[0],half,...ring[half]],align:a,shelter:{points:[at(q,near),at(q,far),at(p,far),at(p,near)],n:Math.max(2,Math.round((q-p)/paso)),top:alto,tilt:caida,metal,colour:color}}])
 }
}
