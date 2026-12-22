// E norte usa el compositor del casco con su propio plano medido y su lista.
import plano from './plano.js'
import {leer,finca as componer} from '../../parcelasC/casco/fachada.js'

export const taller={lotes:leer(plano),salida:[]}
const anillos=new Map([...taller.lotes.values()].flat().map(v=>[v.bu,v.ring]))
export const finca=(cp,source,s)=>componer(cp,source,s,taller)
// Las bocas en sombra de porches y aparcamientos se abren de verdad: un rebaje
// en el muro, sin hoja ni cristal, hasta donde deja el fondo del volumen.
function abre([bu,i,,,s]){
 if(!s.ground?.some(o=>o[2]==='carbon'&&o[3]===.02))return
 const p=anillos.get(bu),a=p[i],b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])
 const n=[(a[1]-b[1])/l,(b[0]-a[0])/l],fondo=Math.max(...p.map(q=>Math.abs((q[0]-a[0])*n[0]+(q[1]-a[1])*n[1])))
 const d=+Math.min(1.7,fondo*.36).toFixed(2),nuevas=[]
 s.ground=s.ground.filter(([t,w,name,lo,,c])=>{
   if(name!=='carbon'||lo!==.02)return true
   nuevas.push({t,w,d,from:0,to:0,walkIn:true,guard:0,wall:0,soffit:.3,lining:s.wall??s.tone,inside:c,slots:[]})
 })
 s.loggias=[...s.loggias??[],...nuevas]
}
export const filas=()=>{for(const r of taller.salida)abre(r);return taller.salida}
