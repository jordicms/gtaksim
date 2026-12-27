// Cuánto sitio piden las fachadas alrededor del jugador. Recorre cada calle
// registrada cada 12 m y dice, por material, el máximo que coincide a la vez, y
// en cuántos sitios las hojas que harían falta pasan del tope de RESERVA
// (src/acabado/fachada/tramo.js).
//   node scripts/acabado/reserva.mjs [id de la calle|todas] [pc|movil]
// Con TODAS=1 cuenta también, en el móvil, las fachadas que dan la espalda.
import {readFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {alzado,medidas} from '../../src/acabado/fachada/alzado.js'
import {compactar} from '../../src/acabado/fachada/malla.js'
import {fachadasDe,funde,alcance,relego,relegada,deEspaldas,acorta,presentes,AQUI,HOLGURA,MENUDO,COTA,RESERVA,anchoDe,pesoLamina} from '../../src/acabado/fachada/tramo.js'
import {calles} from '../../src/acabado/calles/indice.js'

const id=process.argv[2]==='todas'?undefined:process.argv[2],solo=process.argv[3],suyas=calles.filter(c=>c.fachadas),data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
// Más allá de lo que alcanza la versión lejana, una casa no pide sitio.
const de=c=>c.ligera?c.fachadas.marco:c.marco,suya=suyas.find(c=>c.id===id),mia=suya&&de(suya),LEJOS=300,llega=([x,z])=>!mia||x>mia.x0-LEJOS&&x<mia.x1+LEJOS&&z>mia.z0-LEJOS&&z<mia.z1+LEJOS
const dentro=buildings.filter(b=>b?.p?.some(p=>llega(p)&&suyas.some(({fachadas:{marco:q}})=>p[0]>q.x0&&p[0]<q.x1&&p[1]>q.z0&&p[1]<q.z1)))
const casas=fachadasDe(recipe(dentro,0,0,height,()=>40,fronts).group),tri=[0,0,0],ms=[0,0]
for(const f of casas){
 const m=medidas(f.block,f.i,f.spec,f);f.o=m.a.point(0,0,0);f.u=m.a.point(1,0,0).map((v,i)=>v-f.o[i]);f.v=m.a.point(0,0,1).map((v,i)=>v-f.o[i]);f.mitad=m.mitad;f.largo=2*m.mitad;f.alto=m.a.height-m.bajo
 const eje={x:f.u[0],z:f.u[2]},cuenta=(fino,vida,menudo,cota)=>{
   const t=performance.now(),c=alzado(f.block,f.i,f.spec,{...vida,hoja:{u:0,v:0,du:1,dv:1}},fino,m);ms[+fino]+=performance.now()-t
   return Object.fromEntries(Object.entries(c.geometrias).flatMap(([k,g])=>{const q=compactar(k,g,menudo,eje,cota);return q?[[k,[q.geometria.attributes.position.count,q.geometria.index.count]]]:[]}))
 }
 f.ordenador=solo==='movil'?[]:[cuenta(false,{},MENUDO),cuenta(false,{},0),cuenta(true,{},0)];f.movil=solo==='pc'?[]:[null,cuenta(false,{funde},0,f.o[1]+COTA)]
 f.ordenador.forEach((n,k)=>{for(const q of Object.values(n))tri[k]+=q[1]/3})
}
console.log(`${casas.length} fachadas (${casas.filter(f=>f.spec.estimado).length} estimadas) · triángulos en total: lejana ${tri[0]}, ligera ${tri[1]}, completa ${tri[2]} · ms: ligera ${ms[0].toFixed(0)}, completa ${ms[1].toFixed(0)}`)
const lejosDe=(f,x,z)=>{const a=(x-f.o[0])*f.u[0]+(z-f.o[2])*f.u[2],b=(x-f.o[0])*f.u[2]-(z-f.o[2])*f.u[0];return Math.hypot(Math.max(0,Math.abs(a)-f.mitad),b)}
const delante=(f,x,z)=>(x-f.o[0])*f.v[0]+(z-f.o[2])*f.v[2]
// Las casas por casillas de 60 m, para no mirar la ciudad entera desde cada punto.
const caja=new Map(),kk=(x,z)=>Math.floor(x/60)+','+Math.floor(z/60)
for(const f of casas){const k=kk(f.o[0],f.o[2]);caja.has(k)?caja.get(k).push(f):caja.set(k,[f])}
const deCaja=(x,z,r)=>{const l=[];for(let i=Math.floor((x-r)/60);i<=Math.floor((x+r)/60);i++)for(let j=Math.floor((z-r)/60);j<=Math.floor((z+r)/60);j++)l.push(...caja.get(i+','+j)??[]);return l}
for(const donde of ['ordenador','movil'])if(solo!=='movil'||donde==='movil')if(solo!=='pc'||donde!=='movil'){
 const {lejos,media,cerca}=alcance(donde==='movil'),{levanta:H}=HOLGURA,pico={},hojas=[[],[]],r=RESERVA[donde],sitio={},faltan={}
 let maximo=[0],piezas=0,puntos=0,matrices=0,sinTira=0
 const pesos=[],comun=donde==='movil',lamina=pesoLamina(r.huellas,comun)
 const visto=new Set()
 for(const c of suyas)if(!id||c.id===id)for(let {x0:x,x1}=de(c);x<=x1;x+=12)for(let {z0:z,z1}=de(c);z<=z1;z+=12){
   // Solo desde donde se puede estar: con casas de la lista a menos de 9 m.
   const cual=Math.round(x/12)+','+Math.round(z/12);if(visto.has(cual))continue
   const junto=deCaja(x,z,70)
   if(!junto.some(f=>lejosDe(f,x,z)<9))continue
   visto.add(cual);puntos++
   const aqui=presentes(junto.filter(f=>lejosDe(f,x,z)<AQUI))
   const q={},w=[0,0];let n=0
   for(const f of deCaja(x,z,lejos+H[1]+60)){
     // Cuenta también las que aguantan entre los dos márgenes.
     const v=delante(f,x,z);if(donde==='movil'&&!process.env.TODAS&&deEspaldas(v))continue
     const m=lejosDe(f,x,z)*acorta(f.calles,donde==='movil'),d=relegada(f.calles,aqui,v<-1.5)?relego(m):m,van=donde==='movil'?[0,d<lejos+H[1],0]:[d<lejos+H[0]&&d>media-14,d<media+H[1],d<cerca+H[2]]
     van.forEach((si,k)=>{if(si){for(const [m,l] of Object.entries(f[donde][k])){const p=q[m]??=[0,0,0];p[0]+=l[0];p[1]+=l[1];p[2]++}n++;if(k<2)w[!k||f.alto<6?1:0]+=Math.max(8,Math.min(48,Math.ceil(f.largo*(k?5:3)/4)*4))}})
   }
   piezas=Math.max(piezas,n);w.forEach((v,k)=>hojas[k].push(v))
   // Entre casa y casa siempre queda algún hueco: un 6 % de más.
   let peso=lamina,abiertas=0
   for(const m in r)if(Array.isArray(r[m])&&m!=='huellas'){const [v,i,c]=q[m]??[0,0,0],h=Math.max(1,Math.ceil(v*1.06/r[m][0]),comun?0:Math.ceil(i*1.06/r[m][1]),Math.ceil(c/r.piezas));abiertas+=h;peso+=h*(r[m][0]*anchoDe(m)+(comun?0:r[m][1]*2))}
   matrices=Math.max(matrices,abiertas*Math.ceil(Math.sqrt(r.piezas*4)/4)**2*256)
   // Lo bajo también cabe en una tira alta que sobre; lo alto, solo en las suyas.
   const [altas,bajas]=w.map(v=>v/1024);if(altas>r.huellas[0]||bajas>r.huellas[1]+Math.max(0,r.huellas[0]-altas))sinTira++
   for(const m in q){const p=pico[m]??=[0,0];if(q[m][0]>p[0])sitio[m]=c.id+' '+Math.round(x)+','+Math.round(z);p[0]=Math.max(p[0],q[m][0]);p[1]=Math.max(p[1],q[m][1])}
   if(!(peso<=maximo[0]))maximo=[peso,Math.round(x)+','+Math.round(z)]
   pesos.push(peso);if(peso>r.tope)faltan[c.id]=(faltan[c.id]??0)+1
 }
 const k=v=>(v/1000).toFixed(1)
 console.log(`\n${donde}: ${piezas} casas y versiones a la vez`)
 for(const [m,[v,i]] of Object.entries(pico)){const s=r[m];console.log(`  ${m.padEnd(9)} vértices ${k(v)}k · índices ${k(i)}k · hojas de ${k(s[0])}k · en ${sitio[m]}`)}
 pesos.sort((a,b)=>a-b);const mb=f=>(pesos[Math.min(pesos.length-1,Math.floor(pesos.length*f))]/1e6).toFixed(1)
 const tiras=hojas.map(l=>Math.ceil(l.reduce((a,b)=>Math.max(a,b),0)/1024))
 console.log(`  huellas   ${tiras.join(' + ')} tiras de ${r.huellas.join(' + ')} · ${sinTira} puntos con alguna casa sin huella\n  memoria: ${mb(.5)} MB en un sitio corriente, ${mb(.95)} en los cargados, ${mb(1)} harían falta en el peor, ${maximo[1]} · tope ${(r.tope/1e6).toFixed(1)} · aparte, ${(matrices/1e6).toFixed(1)} de matrices en el peor`)
 console.log(`  no cabe todo en ${Object.values(faltan).reduce((a,b)=>a+b,0)} de ${puntos} puntos: ${Object.entries(faltan).sort((a,b)=>b[1]-a[1]).map(q=>q.join(' ')).join(' · ')}`)
}
