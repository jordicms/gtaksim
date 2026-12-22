// Repite sobre el código actual las mediciones del estudio de D2 que piden
// repetirse antes de cerrar el lote: cruces, trazas del GPS, llegadas a los
// locales, viajes que comparten el aparcamiento de Aquarama y su corte.
// Desde la raíz: node scripts/viario-d2/cierre.mjs
// Escribe docs/fidelidad/viario/d2/aplicado/{empalmes,gps,llegadas}.csv
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {linkAirport} from '../../src/airfield.js'
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {shopPin} from '../../src/shopRoutes.js'
import {navigator} from '../../src/navigation.js'
import {trips} from '../../src/trips.js'
import {dist} from '../../src/geo.js'

const dir='docs/fidelidad/viario/d2/'
const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
map.street=survey(map)
const s=simulation(map),{height,viario:{d2}}=map.street
const control=JSON.parse(readFileSync(dir+'controles.json'))
const largo=p=>p.reduce((n,q,i)=>i?n+dist(q,p[i-1]):0,0)
const f=(n,d=2)=>Number.isFinite(n)?n.toFixed(d):''

// Las comas dentro de comillas forman parte de la casilla.
function csv(nombre){
 const [cabecera,...filas]=readFileSync(dir+nombre,'utf8').trim().split('\n')
   .map(l=>[...l.matchAll(/("[^"]*"|[^,]*)(?:,|$)/g)].map(m=>m[1].replaceAll('"','')))
 return filas.map(v=>Object.fromEntries(cabecera.map((k,i)=>[k,v[i]])))
}

// 1. Los 27 cruces internos y los 51 con el exterior.
{
 const filas=['eje,desde,hacia,ambito,x,z,h_estudio_m,h_ahora_m,salto_ahora_cm,paso_libre_estudio,paso_libre_ahora']
 let saltos=0,ocupados=[],cambio=0
 const cruces=csv('empalmes.csv')
 for(const e of cruces){
   const p=[+e.x,+e.z],a=+e.giro_rad,r=+e.radio_m
   // 5 cm a cada lado de la junta, en el sentido del eje guardado.
   const en=d=>height(p[0]+Math.sin(a)*d,p[1]-Math.cos(a)*d)
   const h=en(0),salto=Math.max(Math.abs(en(.05)-h),Math.abs(h-en(-.05)))
   const libre=r>.5?s.safe(p,r):s.walkable(p,r)
   cambio=Math.max(cambio,Math.abs(h-e.h_junta_m))
   if(salto>.025)saltos++
   if(!libre&&+e.paso_libre)ocupados.push(e.eje+' '+p)
   filas.push([e.eje,'"'+e.desde+'"','"'+e.hacia+'"',e.ambito,e.x,e.z,f(+e.h_junta_m,3),f(h,3),f(salto*100,1),e.paso_libre,+libre].join())
 }
 writeFileSync(dir+'aplicado/empalmes.csv',filas.join('\n')+'\n')
 console.log(cruces.length,'cruces, mayor cambio de cota',f(cambio),'m, saltos de más de 2,5 cm',saltos)
 console.log(' ocupados que estaban libres:',ocupados.join(' · ')||'ninguno')
}

// 2. Las 18 trazas del GPS.
{
 const filas=['desde,hasta,longitud_estudio_m,longitud_ahora_m,diferencia_m']
 let mayor=0
 for(const r of csv('gps.csv')){
   const [o,m]=[[+r.x0,+r.z0],[+r.x1,+r.z1]]
   const l=largo(s.net.gps(s.net.snap(m,true))(o)),d=l-r.longitud_m
   mayor=Math.max(mayor,Math.abs(d))
   filas.push([r.desde,r.hasta,r.longitud_m,f(l),f(d)].join())
 }
 writeFileSync(dir+'aplicado/gps.csv',filas.join('\n')+'\n')
 console.log(filas.length-1,'trazas del GPS, mayor diferencia',f(mayor),'m')
}

// 3. Las diez llegadas, de la parada del coche a la puerta.
{
 const locales=JSON.parse(readFileSync('data/locales.json'))
 const filas=['local,x_coche,z_coche,coche_libre,x_pie,z_pie,a_pie_m,llega,mayor_escalon_cm']
 for(const l of csv('llegadas.csv')){
   const shop=locales.find(q=>q.id===l.local),pin=shopPin(s,{walk:shop.walk,shop}),coche=[+l.x_coche,+l.z_coche],pie=pin.trail.at(-1)
   assert.ok(dist(pie,[+l.x_pie,+l.z_pie])<.02,'La llegada de '+l.local+' se ha movido a '+pie)
   // El propio coche no estorba: la comprobación va sin nadie aparcado.
   const ruta=pin.trail
   let ok=true,paso=0,h=null
   for(let i=1;i<ruta.length;i++){
     const n=Math.max(1,Math.ceil(dist(ruta[i-1],ruta[i])/.1))
     for(let j=0;j<=n;j++){
       const p=ruta[i-1].map((x,k)=>x+(ruta[i][k]-x)*j/n)
       ok&&=s.walkable(p,.32)
       const y=height(...p)+d2.pavement(...p)
       if(h!==null)paso=Math.max(paso,Math.abs(y-h))
       h=y
     }
   }
   filas.push([l.local,l.x_coche,l.z_coche,+s.safe(coche,1.35),...pie.map(n=>f(n)),f(largo(ruta)),+ok,f(paso*100,1)].join())
 }
 writeFileSync(dir+'aplicado/llegadas.csv',filas.join('\n')+'\n')
 console.log(filas.slice(1).join('\n'))
}

// 4. Los viajes que aparcan en la misma plaza de Aquarama y el corte de su
// entrada norte, cerrada solo en esta consulta.
{
 const {viajes,rutas}=control.aquarama
 const mal=viajes.filter(v=>{
   const t=trips.find(t=>t.id===v.id)
   return t&&!(s.safe(t.point,1.35)&&(!t.walk||s.walkable(t.walk,.32)))
 })
 console.log(viajes.length,'viajes al aparcamiento, ocupados:',mal.map(v=>v.id).join()||'ninguno',
   ', fuera del catálogo:',viajes.filter(v=>!trips.some(t=>t.id===v.id)).map(v=>v.id).join()||'ninguno')
 for(const r of rutas){
   const snap=(p,k)=>s.net.snap(p,k)
   const closures=r.cerrado&&{active:true,revision:1,blocked:e=>e.r.id===r.cerrado}
   const ruta=navigator(snap,snap(r.meta,true),closures)(r.origen)
   const cortada=!!closures?.detour?.blocked,resto=closures?.detour?dist(ruta.at(-1),r.meta):0
   console.log(r.cerrado?'cerrado':'abierto',f(largo(ruta)),'m, estudio',r.metros,cortada?'sin alternativa':'',resto?'a '+f(resto)+' m':'')
 }
}

// 5. Del cruce de Ferrandis a la madera, ida y vuelta.
for(const [n,p] of [['ida',control.accesoMar.puntos],['vuelta',control.accesoMar.puntos.slice().reverse()]]){
 let libre=true,paso=0,h=null
 for(let i=1;i<p.length;i++)for(let j=0,m=Math.ceil(dist(p[i-1],p[i])/.05);j<=m;j++){
   const q=p[i-1].map((x,k)=>x+(p[i][k]-x)*j/m),y=height(...q)+d2.pavement(...q)
   libre&&=s.walkable(q,.32)
   if(h!==null)paso=Math.max(paso,Math.abs(y-h))
   h=y
 }
 console.log('Salida al mar,',n,f(largo(p)),'m',libre?'libre':'OCUPADA',', mayor escalón',f(paso*100,1),'cm')
}
