// Hueco que deja cada coche visto en la ortofoto: la anchura del mayor paso seguido, de
// 6 m antes a 6 m después, entre bordillos, coches y cualquier otro estorbo de la calzada.
//   node scripts/calleviva/hueco.mjs [--escribe]
// Con --escribe apunta en src/calleviva/estrechos.js los que no dejan HUECO: la primera vez
// se arriman a su bordillo; si aun así no lo dejan, a la siguiente se quitan. Se repite
// hasta que no salga ninguno.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {segment} from '../../src/geo.js'
import {edge} from '../../src/viario/curbs.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'

// Un coche de 1,9 m con 20 cm a cada lado.
export const HUECO=2.3
const LADO=16,dentro=([x,z],p)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!==p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c
 return c
}
export const cierra=t=>t.hueco<HUECO-.005
export function huecos(map){
 const rejilla=new Map(),{obstacles,viario}=map.street,mete=p=>{
   const [x0,x1,z0,z1]=[0,1].flatMap(k=>{const v=p.map(q=>q[k]);return [Math.min(...v)-2,Math.max(...v)+2]}).map(v=>Math.floor(v/LADO))
   for(let a=x0;a<=x1;a++)for(let b=z0;b<=z1;b++){const k=a+','+b;if(!rejilla.has(k))rejilla.set(k,[]);rejilla.get(k).push(p)}
 }
 for(const o of [...obstacles,...lotPlan(map).obstacles,...map.buildings])mete(o.p)
 const libre=q=>{
   let m=2
   for(const p of rejilla.get(Math.floor(q[0]/LADO)+','+Math.floor(q[1]/LADO))??[]){
     if(dentro(q,p))return 0
     p.forEach((a,i)=>{m=Math.min(m,segment(...q,a,p[(i+1)%p.length]).d)})
   }
   return m
 }
 const filas=[]
 for(const plan of [viario,...viario.lots])for(const g of plan.slots??[]){
   const r=plan.runs.get(g.id)
   const b=r?.bays.find(b=>b.type==='visto'&&b.k===g.k&&g.s>b.lo-.5&&g.s<b.hi+.5)
   if(!g.occupied||!b)continue
   const cortes=[]
   for(let s=Math.max(.5,g.s-6);s<=Math.min(r.length-.5,g.s+6);s+=.4){
     const a=edge(r,s,-1),b=edge(r,s,1),fila=[]
     for(let d=.6-a;d<=b-.6;d+=.06)fila.push([d,Math.min(libre(r.at(s,d)),d+a,b-d)])
     cortes.push(fila)
   }
   const pasa=radio=>cortes.reduce((viva,f)=>f.filter(([d,q])=>q>=radio&&(!viva||viva.some(([u])=>Math.abs(u-d)<=.2))),undefined)?.length>0
   let lo=0,hi=2
   for(let n=0;n<8;n++){const q=(lo+hi)/2;pasa(q)?lo=q:hi=q}
   filas.push({id:g.id,k:g.k,s:+g.s.toFixed(1),p:g.p,fila:r.at(g.s,g.k*(r.w/2+(b.inset??0)+b.width/2)),ancho:edge(r,g.s,-1)+edge(r,g.s,1),hueco:2*lo})
 }
 return filas
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const {survey}=await import('../../src/survey.js'),{arrimados,estrechos,arrimado}=await import('../../src/calleviva/estrechos.js')
 const map=JSON.parse(readFileSync('data/benicassim.json'));map.street=survey(map)
 const todos=huecos(map),mal=todos.filter(cierra).sort((a,b)=>a.hueco-b.hueco)
 for(const t of mal)console.log(map.roads.find(r=>r.id===t.id)?.name,t.id,t.k,t.s,'en',t.p.map(v=>v.toFixed(1)).join(),'calzada',t.ancho.toFixed(2),'hueco',t.hueco.toFixed(2))
 console.log(todos.length,'coches vistos,',mal.length,'sin hueco de',HUECO,'m')
 if(process.argv.includes('--escribe')){
   const junto=(lista,nuevos)=>'['+[...lista,...nuevos.map(t=>t.fila.map(v=>+v.toFixed(1)))].map(q=>JSON.stringify(q)).join(',\n ')+']'
   const fuera=mal.filter(t=>arrimado(t.fila)),quedan=arrimados.filter(q=>!fuera.some(t=>Math.hypot(q[0]-t.fila[0],q[1]-t.fila[1])<.5))
   writeFileSync(new URL('../../src/calleviva/estrechos.js',import.meta.url),`// Generado por scripts/calleviva/hueco.mjs. No editar.
// Coches de la ortofoto que, con la calzada del juego, no dejaban pasar a otro: el centro
// de cada uno en la línea de su fila. Unos caben si se arriman a su bordillo.
export const arrimados=${junto(quedan,mal.filter(t=>!fuera.includes(t)))}
// Estos no dejan paso ni arrimados y se quitan.
export const estrechos=${junto(estrechos,fuera)}
const esta=lista=>([x,z])=>lista.some(q=>Math.hypot(q[0]-x,q[1]-z)<.5)
export const arrimado=esta(arrimados),cierraElPaso=esta(estrechos)
`)
 }
}
