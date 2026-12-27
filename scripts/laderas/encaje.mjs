// Lo que cabe de una planta entre la calzada, la acera y los cierres. Lo usan
// plantar.mjs, al pasar las copas medidas, y repasar.mjs, con lo ya plantado.
import {edge,outer} from '../../src/viario/curbs.js'

// `aCierre(x,z)` da los metros hasta el cierre más cercano.
export function encaje(map,aCierre){
 const v=map.street.viario,L=12,malla=new Map()
 for(const [id,r] of new Set([v,...Object.values(v)].flatMap(l=>l?.runs instanceof Map?[...l.runs]:[])))
  for(let s=0;s<=r.length;s+=1.5){
    const p=r.at(s,0),q=r.at(s,1),k=Math.floor(p[0]/L)+','+Math.floor(p[1]/L)
    if(!malla.has(k))malla.set(k,[])
    malla.get(k).push({r,s,id,p,n:[q[0]-p[0],q[1]-p[1]]})
  }
 // Metros desde el bordillo y desde el fondo de la acera; negativos por dentro.
 function aBordes(x,z){
  const cerca=new Map()
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const m of malla.get((Math.floor(x/L)+i)+','+(Math.floor(z/L)+j))??[]){
    const d=Math.hypot(m.p[0]-x,m.p[1]-z)
    if(!(cerca.get(m.r)?.d<=d))cerca.set(m.r,{d,m})
  }
  let bordillo=9,fondo=9
  for(const {d,m:{r,s,p,n}} of cerca.values()){
    // Pasada la punta de la calle no hay ni bordillo ni acera a los lados.
    const l=(x-p[0])*n[0]+(z-p[1])*n[1]
    if(Math.abs(l)<d*.7)continue
    const k=l>0?1:-1,e=edge(r,s,k)
    bordillo=Math.min(bordillo,d-e);fondo=Math.min(fondo,d-Math.max(e,outer(r,s,k)))
  }
  return {bordillo,fondo}
 }
 // Lo bajo tiene hoja hasta el suelo: no cruza un cierre ni sale a la acera. Un
 // árbol de copa alta sí puede estar en la acera, en su alcorque.
 function encaja(x,z,especie,r){
  const {bordillo,fondo}=aBordes(x,z),bajo=especie==='mata'||especie==='naranjo'||especie==='joven'
  if(bordillo<.35)return null
  if(especie==='cipres'){
    if(fondo<.6)return {especie:'pino',r}
    return {especie,r:Math.min(r,Math.max(.6,Math.min(aCierre(x,z),fondo)-.1))}
  }
  if(!bajo)return {especie,r}
  const cabe=Math.min(r,aCierre(x,z)-.12,fondo-.1)
  return cabe<.5?null:{especie,r:cabe}
 }
 return encaja
}
