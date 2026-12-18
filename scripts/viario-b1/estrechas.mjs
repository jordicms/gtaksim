// Desde la raíz: node scripts/viario-b1/estrechas.mjs [G][M][g][m]
// G y M aplican la sección estrecha a la Granja y a Montevideo. g y m
// las dejan además como acceso local. Sin letras, estado entregado.
import {readFileSync} from 'node:fs'
const cwd=process.cwd(),v=process.argv[2]||'base'
const sec=await import(cwd+'/src/viario/b1/secciones.js')
if(v.includes('G'))sec.perfiles.set(170245641,[2.8,0,0,'concrete'])
if(v.includes('M'))sec.perfiles.set(89216631,[3.4,0,0,'b1'])
if(v.includes('g'))sec.acceso.add(170245641)
if(v.includes('m'))sec.acceso.add(89216631)
const {survey}=await import(cwd+'/src/survey.js')
const {linkAirport}=await import(cwd+'/src/airfield.js')
const {simulation}=await import(cwd+'/src/sim.js')
const {jump}=await import(cwd+'/src/trips.js')
const {segment}=await import(cwd+'/src/geo.js')
const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
map.street=survey(map)
const s=simulation(map)
const ids={170245641:'Granja',89216631:'Montevideo'}
const out=[]
for(const [pos,id] of [[[-1300,140],170245641],[[-1275,-262],89216631]])for(const time of [560,760,943,1120]){
 s.resetTrafficClock()
 jump(s,{point:[-272,938],walk:pos,look:1,time})
 let wait=0,where='',cars=new Set(),off=0,vecinos=0
 const r=map.roads.find(t=>t.id===id)
 for(let i=0;i<1900;i++){
   s.tick(.05,{})
   for(const c of s.traffic){
     if(!c.e)continue
     const d=Math.hypot(c.p[0]-pos[0],c.p[1]-pos[1])
     if(d<90&&(c.held||0)>vecinos&&c.e.r.id!==id)vecinos=c.held
     if(c.e.r.id!==id)continue
     cars.add(c)
     if((c.held||0)>wait){wait=c.held;where=c.p.map(n=>n.toFixed(0)).join(',')}
     let best=9;for(let j=1;j<r.p.length;j++)best=Math.min(best,segment(...c.p,r.p[j-1],r.p[j]).d)
     off=Math.max(off,best)
   }
 }
 out.push(`${ids[id]} ${time}: ${cars.size} coches, espera ${wait.toFixed(0)} s ${wait>20?'en '+where:''}, vecinos ${vecinos.toFixed(0)} s, desvío del eje ${off.toFixed(2)} m`)
}
console.log('== '+v+'\n'+out.join('\n'))
