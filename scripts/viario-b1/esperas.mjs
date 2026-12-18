// Desde la raíz: node scripts/viario-b1/esperas.mjs [--sin-b1]
// Mismo recorrido de observación, misma semilla y mismas horas con y sin
// las secciones de B1. Separa los bloqueos previos del tráfico general
// de los que introduce el lote.
import {readFileSync} from 'node:fs'
import * as b1 from '../../src/viario/b1/secciones.js'
if(process.argv.includes('--sin-b1')){b1.perfiles.clear();b1.acceso.clear()}
const {survey}=await import('../../src/survey.js')
const {linkAirport}=await import('../../src/airfield.js')
const {simulation}=await import('../../src/sim.js')
const {jump}=await import('../../src/trips.js')

const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
map.street=survey(map)
const s=simulation(map)
const puntos={'Comba oeste':[-1439.46,-263.43],'Colom con Comba':[-1310.61,-236.48],'Ferran d\'Aragó':[-1400.23,-328.58],
 'Tárrega':[-1338.41,-57.75],'Cuarter norte':[-1345,-300],'Montevideo':[-1275,-262],'Mediterrània':[-1552.63,-40.36],'Granja':[-1300,140]}
console.log(map.street.viario.b1?'con B1':'sin B1')
for(const [nombre,pos] of Object.entries(puntos)){
 const fila=[]
 for(const time of [560,760,943,1120]){
   s.resetTrafficClock()
   jump(s,{point:[-272,938],walk:pos,look:1,time})
   let wait=0,via='',coches=new Set()
   for(let i=0;i<1900;i++){
     s.tick(.05,{})
     for(const v of s.traffic){
       if(!v.e||!b1.enB1(...v.p))continue
       if(v.v>.4)coches.add(v)
       if((v.held||0)>wait){wait=v.held;via=v.e.r.name.split(' ').pop()+' '+v.p.map(n=>n.toFixed(0)).join(',')}
     }
   }
   fila.push(`${Math.floor(time/60)}:${String(time%60).padStart(2,'0')} ${coches.size} coches, ${wait.toFixed(0)} s`+(wait>20?' ('+via+')':''))
 }
 console.log(nombre.padEnd(16),fila.join(' | '))
}
