// Luz de noche en las casas de las urbanizaciones: un aplique junto a la puerta en seis
// de cada diez y alguna persiana con luz detrás en la mitad. Mide cada hueco como se
// dibuja y escribe la lista. Qué casa enciende es estimado, y siempre el mismo.
import {writeFileSync} from 'node:fs'
import {map,height,aCalle} from '../laderas/ciudad.mjs'
import {zonas,casilla} from '../laderas/zonas.mjs'
import {cityBlocks} from '../../src/cityBlocks.js'
import {recipe} from '../../src/blocks.js'
import {axes,opening,rows} from '../../src/parcelasA/relieve.js'

const suyas=new Set(Object.values(zonas).flatMap(z=>z.casillas))
for(let i=-20;i<=-16;i++)for(let j=13;j<=19;j++)suyas.add(i+','+j)
for(let i=-7;i<=-1;i++)for(let j=11;j<=14;j++)suyas.add(i+','+j)
const {fronts,buildings}=cityBlocks(map),filas=[]
const azar=(x,z,k)=>{const v=Math.sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return v-Math.floor(v)}
const PERSIANA=new Set(['persiana','media','lamas','mallorquina']),PUERTA=new Set(['portal','arco','carbon','liston','vidrio','lacado','persiana'])
let casas=0,apliques=0,ventanas=0
for(const b of buildings){
 const c=[0,1].map(k=>b.p.reduce((t,q)=>t+q[k],0)/b.p.length);if(!suyas.has(casilla(...c)))continue
 const t=recipe([b],0,0,height,()=>40,fronts).group[0];if(!t?.elevations)continue
 casas++
 const puertas=[],huecos=[]
 for(const [k,f] of Object.entries(t.elevations)){
   if(f.magna||f.continuation)continue
   const a=axes(t,k);if(a.length<.8)continue
   const mete=(o,n)=>{
     if(!Array.isArray(o))return
     const q=opening(o,a,n,f);if(!(q.w>.4)||!(q.h>.4))return
     const fila={q,a,p:a.point(q.x,q.y+q.h/2,.17)}
     if(!n&&q.sill<=.25&&PUERTA.has(q.name)&&q.w<1.9)puertas.push({...fila,d:aCalle(fila.p[0],fila.p[2])})
     else if(q.sill>.25&&PERSIANA.has(q.name)&&q.w<2.6&&q.h<2)huecos.push(fila)
   }
   for(const o of f.ground??[])mete(o,0)
   for(let n=1;n<a.levels;n++)for(const o of rows(f,n)??[])mete(o,n)
 }
 const di=(p,rot,w,h,tipo)=>filas.push([p[0]*100,p[2]*100,p[1]*100,rot*1e4,w*100,h*100,tipo].map(Math.round).join(' '))
 if(puertas.length&&azar(...c,1)<.6){
   const {q,a}=puertas.sort((x,y)=>x.d-y.d)[0],lado=q.x+q.w/2+.62<a.length/2?1:-1,u=q.x+lado*(q.w/2+.32)
   if(Math.abs(u)<a.length/2-.12){di(a.point(u,q.y+Math.min(2.05,q.h+.05),.07),a.rot,0,0,0);apliques++}
 }
 if(huecos.length&&azar(...c,2)<.5){
   const n=Math.min(8,Math.ceil(huecos.length*.14))
   for(const {q,a,p}of huecos.map((h,i)=>[azar(h.p[0],h.p[2]+h.p[1],i),h]).sort((x,y)=>x[0]-y[0]).slice(0,n).map(x=>x[1])){di(p,a.rot,q.w,q.h,1);ventanas++}
 }
}
writeFileSync(new URL('../../src/calleviva/nocheDatos.js',import.meta.url),
 '// Generado por scripts/calleviva/noche.mjs. No editar.\n// X, Z y alto (cm), giro (diezmilésimas de radián), ancho y alto del hueco (cm) y tipo: 0 aplique, 1 ventana.\nexport const luces=`'+filas.join('\n')+'`\n')
console.log(casas,'casas;',apliques,'apliques;',ventanas,'ventanas;',(filas.join('\n').length/1024).toFixed(0),'KB')
