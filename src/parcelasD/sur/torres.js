import {lienzos} from '../../parcelasC/casco/fachada.js'
import {taller,finca} from './taller.js'
// Bloques sueltos en un jardín: sus cuatro lados son fachada. Se describen
// una vez y se reparten en todas las caras del plano.
const rumbos='N NE E SE S SO O NO'.split(' ')
const nada={teja:undefined,franja:undefined,bandas:undefined,remate:undefined,zocalo:undefined,obra:undefined,marco:undefined}
export const marquesina=(tone='#e4e4e0',hueco='#5a5a57')=>({...nada,tone,liso:true,b:'~N4.4'+hueco,bb:'~N4.4'+hueco,aire:.22,azotea:tone})

// terrazas: cuerpos que en el catastro son solo terraza. cerradas: plantas
// acristaladas por los vecinos en esas terrazas. marquesinas: aparcamientos.
export function torre(cp,source,{terrazas={},cerradas=[],marquesinas={},cada,...s}){
 const lote=taller.lotes.get(cp),caras={},vol={...s.vol}
 for(const v of lote)for(const k of v.kinds)k.c={p:'f',q:'t'}[k.c]??k.c
 for(const [bu,m]of Object.entries(marquesinas))vol[bu]={...m,...vol[bu]}
 for(const v of lote)for(const r of lienzos(v)){
   const key=v.bu+'/'+r.edges[0],t=terrazas[v.bu]
   if(t){
     const w=(r.length-.34).toFixed(2),n=(+w-.2).toFixed(2)
     const text=r.length<1.35?'':r.length>1.9&&cerradas.length?Array.from({length:v.levels},(_,k)=>cerradas.includes((k+v.bu%3))?`V${n}x1.45#claro`:`T${w}`):'T'+w
     caras[key]={a:text,hoja:'galeria',...t}
   }
   const own=cada?.(v,r,rumbos[Math.round(r.mira/45)%8])
   if(own)caras[key]={...caras[key],...own}
 }
 finca(cp,source,{...s,vol,bb:s.bb??s.b,bp:s.bp??s.b,aa:s.aa??s.a,ap:s.ap??s.a,caras:{...caras,...s.caras},extra:{ownTerraces:true,...s.extra}})
}
