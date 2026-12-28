// Cuartos de patio, trasteros, cajas de escalera y cuerpos interiores que nadie ha medido y
// que salían con un color al azar. Cada uno toma el de la casa medida con la que comparte más
// pared; si no toca a ninguna, el de la medida más cercana (hasta 25 m), y si está sola en el
// campo, un encalado neutro. La cubierta ya es la
// de la ortofoto: solo se copia donde falta.
//   node scripts/costuras/patios.mjs        escribe src/costuras/patios.js
import {readFileSync,writeFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {installSurvey,roofPalette} from '../../src/roofPlan.js'
const data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)}
installSurvey(map.buildings,JSON.parse(readFileSync('data/cubiertas.json')))
// Medidos con alguna cara sin tomar que también salía al azar: llevan su propio tono.
const incompletos=new Set([102,178,898,900,13872,13874,20859,21635,21682,21696])
const CASETA='#ddd3bf'
const {height,buildings,fronts}=inspection(simulation(map),map)
const largo=(p,i)=>Math.hypot(p[(+i+1)%p.length][0]-p[i][0],p[(+i+1)%p.length][1]-p[i][1])
const casas=buildings.map(b=>{
 const g=recipe([b],0,0,height,()=>40,fronts).group[0]
 if(!g)return
 const suyo=g.family?.patio?undefined:g.veranda?.cover.body??g.home?.tint??g.family?.tint??g.hotel?.body??g.civic,tonos=new Map()
 for(const [i,e]of Object.entries(g.elevations??{}))if(g.p[i]&&/^#[0-9a-f]{6}$/i.test(e.tone??''))tonos.set(e.tone,(tonos.get(e.tone)??0)+largo(g.p,i))
 const medido=[...tonos].sort((a,b)=>b[1]-a[1])[0]?.[0]
 return {g,suyo,medido,color:medido??suyo,suelta:!suyo&&g.p.some((_,i)=>!g.elevations?.[i]&&!g.fronts?.[i])}
})
// Paredes compartidas: tramos paralelos a menos de 25 cm que se solapan.
const cel=new Map(),mira=function*(a,b,o=.3){for(let x=Math.floor((Math.min(a[0],b[0])-o)/10);x<=Math.floor((Math.max(a[0],b[0])+o)/10);x++)for(let z=Math.floor((Math.min(a[1],b[1])-o)/10);z<=Math.floor((Math.max(a[1],b[1])+o)/10);z++)yield x+','+z}
buildings.forEach(({p},i)=>p.forEach((a,j)=>{const b=p[(j+1)%p.length];for(const k of mira(a,b)){if(!cel.has(k))cel.set(k,[]);cel.get(k).push([i,a,b])}}))
const vecinas=i=>{
 const o=new Map(),{p,h}=buildings[i];let libre=0
 p.forEach((a,j)=>{
  const b=p[(j+1)%p.length],l=largo(p,j),v=new Set(),tapa=[];if(l<.05)return
  const u=[(b[0]-a[0])/l,(b[1]-a[1])/l],e=q=>[(q[0]-a[0])*u[0]+(q[1]-a[1])*u[1],(q[1]-a[1])*u[0]-(q[0]-a[0])*u[1]]
  for(const k of mira(a,b))for(const t of cel.get(k)??[]){
   if(t[0]===i||v.has(t))continue;v.add(t)
   const m=e(t[1]),n=e(t[2]);if(Math.abs(m[1])>.25||Math.abs(n[1])>.25)continue
   const s=Math.max(0,Math.min(m[0],n[0])),f=Math.min(l,Math.max(m[0],n[0]));if(f-s<=.1)continue
   o.set(t[0],(o.get(t[0])??0)+f-s);if(buildings[t[0]].h>=h-.3)tapa.push([s,f])
  }
  let c=0,x=0;for(const [s,f]of tapa.sort((q,r)=>q[0]-r[0]))if(f>x){c+=f-Math.max(x,s);x=f}
  libre+=l-c
 })
 return {casas:[...o].sort((a,b)=>b[1]-a[1]).map(q=>q[0]),libre}
}
const cerca=i=>{let q,d=25;const p=buildings[i].p;buildings.forEach((b,k)=>{if(!casas[k]?.color||Math.abs(b.p[0][0]-p[0][0])>80||Math.abs(b.p[0][1]-p[0][1])>80)return;for(const a of p)for(const c of b.p){const e=Math.hypot(a[0]-c[0],a[1]-c[1]);if(e<d){d=e;q=k}}});return q}
const fuera=[],lisos={},huecos={},losas={},cuenta={lisos:0,huecos:0,sueltos:0,'sin casa':0,losas:0}
buildings.forEach((b,i)=>{
 const c=casas[i];if(!c?.suelta||c.g.elevations&&!incompletos.has(i))return
 const {casas:v,libre}=vecinas(i),de=c.medido?i:v.find(k=>casas[k]?.color)??(cuenta.sueltos++,cerca(i))
 if(de===undefined){cuenta['sin casa']++;fuera.push(i)}
 const tono=c.medido??casas[de]?.color??CASETA,clave=b.p[0]+'/'+b.p[1]+'/'+b.p.length
 const liso=!c.medido&&(b.levels<2||libre<.5);cuenta[liso?'lisos':'huecos']++
 ;((liso?lisos:huecos)[tono]??=[]).push(clave)
 const losa=!b.roofRecord&&(c.g.family?.patio||!c.g.losa)&&roofPalette[buildings[de]?.roofRecord&31]
 if(losa){losas[clave]=losa;cuenta.losas++}
})
const tabla=t=>Object.entries(t).sort().map(([c,l])=>` '${c}':'${l.join(' ')}'`).join(',\n')
writeFileSync('src/costuras/patios.js',`// Generado por scripts/costuras/patios.mjs. No se edita a mano.
// Color estimado de los cuerpos interiores sin medir: el de su casa. Clave: dos primeros
// vértices y número de lados.
const lisos={
${tabla(lisos)}
}
// De dos plantas o más con pared a un patio: conservan las ventanas.
const huecos={
${tabla(huecos)}
}
const losas=${JSON.stringify(losas)}
const patios=new Map()
for(const [t,liso]of [[lisos,true],[huecos,false]])for(const [tint,claves]of Object.entries(t))for(const k of claves.split(' '))patios.set(k,{tint,patio:true,liso,losa:losas[k]})
export const tonoDePatio=({p})=>patios.get(p[0]+'/'+p[1]+'/'+p.length)
`)
console.log(cuenta,'sin casa cerca: '+fuera.join(' '))
