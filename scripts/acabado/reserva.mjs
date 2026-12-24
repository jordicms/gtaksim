// Cuánto sitio piden las fachadas alrededor del jugador. Recorre cada calle
// registrada cada 12 m y dice, por material, el máximo que coincide a la vez
// frente a lo reservado en RESERVA (src/acabado/fachada/tramo.js).
//   node scripts/acabado/reserva.mjs [id de la calle]
import {readFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {alzado,medidas} from '../../src/acabado/fachada/alzado.js'
import {compactar} from '../../src/acabado/fachada/malla.js'
import {fachadasDe,funde,alcance,relego,relegada,presentes,AQUI,HOLGURA,MENUDO,RESERVA} from '../../src/acabado/fachada/tramo.js'
import {calles} from '../../src/acabado/calles/indice.js'

const id=process.argv[2],suyas=calles.filter(c=>c.fachadas),data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
// Más allá de lo que alcanza la versión lejana, una casa no pide sitio.
const mia=suyas.find(c=>c.id===id)?.marco,LEJOS=300,llega=([x,z])=>!mia||x>mia.x0-LEJOS&&x<mia.x1+LEJOS&&z>mia.z0-LEJOS&&z<mia.z1+LEJOS
const dentro=buildings.filter(b=>b?.p?.some(p=>llega(p)&&suyas.some(({fachadas:{marco:q}})=>p[0]>q.x0&&p[0]<q.x1&&p[1]>q.z0&&p[1]<q.z1)))
const casas=fachadasDe(recipe(dentro,0,0,height,()=>40,fronts).group),tri=[0,0,0],ms=[0,0]
for(const f of casas){
 const m=medidas(f.block,f.i,f.spec,f);f.o=m.a.point(0,0,0);f.u=m.a.point(1,0,0).map((v,i)=>v-f.o[i]);f.v=m.a.point(0,0,1).map((v,i)=>v-f.o[i]);f.mitad=m.mitad;f.largo=2*m.mitad;f.alto=m.a.height-m.bajo
 const cuenta=(fino,vida,menudo)=>{
   const t=performance.now(),c=alzado(f.block,f.i,f.spec,{...vida,hoja:{u:0,v:0,du:1,dv:1}},fino,m);ms[+fino]+=performance.now()-t
   return Object.fromEntries(Object.entries(c.geometrias).flatMap(([k,g])=>{const q=compactar(k,g,menudo);return q?[[k,[q.geometria.attributes.position.count,q.geometria.index.count]]]:[]}))
 }
 f.ordenador=[cuenta(false,{},MENUDO),cuenta(false,{},0),cuenta(true,{},0)];f.movil=[null,cuenta(false,{funde},0)]
 f.ordenador.forEach((n,k)=>{for(const q of Object.values(n))tri[k]+=q[1]/3})
}
console.log(`${casas.length} fachadas (${casas.filter(f=>f.spec.estimado).length} estimadas) · triángulos en total: lejana ${tri[0]}, ligera ${tri[1]}, completa ${tri[2]} · ms: ligera ${ms[0].toFixed(0)}, completa ${ms[1].toFixed(0)}`)
const lejosDe=(f,x,z)=>{const a=(x-f.o[0])*f.u[0]+(z-f.o[2])*f.u[2],b=(x-f.o[0])*f.u[2]-(z-f.o[2])*f.u[0];return Math.hypot(Math.max(0,Math.abs(a)-f.mitad),b)}
const espalda=(f,x,z)=>(x-f.o[0])*f.v[0]+(z-f.o[2])*f.v[2]<-1.5
// Las casas por casillas de 60 m, para no mirar la ciudad entera desde cada punto.
const caja=new Map(),kk=(x,z)=>Math.floor(x/60)+','+Math.floor(z/60)
for(const f of casas){const k=kk(f.o[0],f.o[2]);caja.has(k)?caja.get(k).push(f):caja.set(k,[f])}
const deCaja=(x,z,r)=>{const l=[];for(let i=Math.floor((x-r)/60);i<=Math.floor((x+r)/60);i++)for(let j=Math.floor((z-r)/60);j<=Math.floor((z+r)/60);j++)l.push(...caja.get(i+','+j)??[]);return l}
for(const donde of ['ordenador','movil']){
 const {lejos,media,cerca}=alcance(donde==='movil'),{levanta:H}=HOLGURA,pico={},hojas=[[],[]],r=RESERVA[donde],sitio={},faltan={}
 let piezas=0,puntos=0
 const visto=new Set()
 for(const c of suyas)if(!id||c.id===id)for(let x=c.marco.x0;x<=c.marco.x1;x+=12)for(let z=c.marco.z0;z<=c.marco.z1;z+=12){
   // Solo desde donde se puede estar: con casas de la lista a menos de 9 m.
   const cual=Math.round(x/12)+','+Math.round(z/12);if(visto.has(cual))continue
   const junto=deCaja(x,z,70)
   if(!junto.some(f=>lejosDe(f,x,z)<9))continue
   visto.add(cual);puntos++
   const aqui=presentes(junto.filter(f=>lejosDe(f,x,z)<AQUI))
   const q={},w=[0,0];let n=0
   for(const f of deCaja(x,z,lejos+H[1]+60)){
     const m=lejosDe(f,x,z),d=relegada(f.calles,aqui,espalda(f,x,z))?relego(m):m,van=donde==='movil'?[0,d<lejos+H[1],0]:[d<lejos+H[0]&&d>media-14,d<media+H[1],d<cerca+H[2]]
     van.forEach((si,k)=>{if(si){for(const [m,l] of Object.entries(f[donde][k])){const p=q[m]??=[0,0];p[0]+=l[0];p[1]+=l[1]}n++;if(k<2)w[!k||f.alto<6?1:0]+=Math.max(8,Math.min(48,Math.ceil(f.largo*(k?5:3)/4)*4))}})
   }
   piezas=Math.max(piezas,n);w.forEach((v,k)=>hojas[k].push(v))
   let falta=false
   for(const m in q){const p=pico[m]??=[0,0];if(q[m][0]>p[0])sitio[m]=c.id+' '+Math.round(x)+','+Math.round(z);p[0]=Math.max(p[0],q[m][0]);p[1]=Math.max(p[1],q[m][1]);if(q[m][0]>(r[m]?.[0]??0))falta=true}
   if(falta)faltan[c.id]=(faltan[c.id]??0)+1
 }
 const k=v=>(v/1000).toFixed(1)
 let bytes=0
 console.log(`\n${donde}: ${piezas} casas y versiones a la vez (reserva ${r.piezas})`)
 for(const [m,[v,i]] of Object.entries(pico)){const s=r[m]??[0,0];bytes+=s[0]*20+s[1]*4;console.log(`  ${m.padEnd(9)} vértices ${k(v)}k de ${k(s[0])}k · índices ${k(i)}k de ${k(s[1])}k · en ${sitio[m]}${v>s[0]||i>s[1]?'  ← no cabe todo':''}`)}
 const tiras=hojas.map(l=>Math.ceil(l.reduce((a,b)=>Math.max(a,b),0)/1024));bytes+=1024*4*(r.huellas[0]*72+r.huellas[1]*36)
 console.log(`  huellas   ${tiras.join(' + ')} tiras de ${r.huellas.join(' + ')}\n  memoria reservada: ${(bytes/1e6).toFixed(1)} MB`)
 console.log(`  no cabe todo en ${Object.values(faltan).reduce((a,b)=>a+b,0)} de ${puntos} puntos: ${Object.entries(faltan).sort((a,b)=>b[1]-a[1]).map(q=>q.join(' ')).join(' · ')}`)
}
