import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {cabecera} from '../src/acabado/gente/modelos.js'
import {persona,esq} from '../src/acabado/gente/elenco.js'
import {postura,resuelve,raizDe,andar,zancada} from '../src/acabado/gente/figura.js'
import {jugador} from '../src/acabado/gente/ciclista.js'
import {mesasDeLocal} from '../src/acabado/gente/terrazas.js'
import santTomas from '../src/acabado/calles/sant-tomas/calle.js'
import {geometrias} from '../src/acabado/gente/muebles.js'

const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url)))
// Dónde queda en el mundo un punto de la malla en reposo unido a un hueso.
const punto=(m,b,[x,y,z])=>[0,1,2].map(r=>m[b*12+r*4]*x+m[b*12+r*4+1]*y+m[b*12+r*4+2]*z+m[b*12+r*4+3])
const quieto={peso:0,giro:0,mira:[0,0,0],encorva:0,brio:1,abre:.1,abreBrazo:0,pieZ:[0,0]}

test('El pie apoyado no patina al andar',()=>{
 for(const e of [esq.h,esq.m])for(const v of [.7,1.2,1.7]){
   const P=postura(),S=persona(.3).S,m=new Float32Array(256),r=new Float64Array(12),paso=2*zancada(v,e)
   const planta=[e.p[13][0],0,e.p[13][2]];let antes,peor=0,n=0
   for(let i=0;i<=200;i++){
     const f=i/200;andar(e,P,f,v,1,quieto);resuelve(e,S,P,m,0,raizDe(r,0,0,-f*paso,0,1))
     const t=f%1,plano=t>.12&&t<.33;const q=punto(m,13,planta)
     if(plano&&antes){peor=Math.max(peor,Math.abs(q[2]-antes[2]));n++}
     antes=plano?q:null
   }
   assert.ok(n>20&&peor<.0012,`${v} m/s: ${peor}`)
 }
})
test('Las personas salen siempre iguales, con piezas que existen y variedad',()=>{
 const vistos=new Set(),edades=new Set()
 for(let i=0;i<120;i++){
   const s=(i*.61803)%1,a=persona(s),b=persona(s)
   assert.deepEqual(a.piezas.map(([n,f])=>[n,...f]),b.piezas.map(([n,f])=>[n,...f]))
   for(const [n,f] of a.piezas){assert.ok(cabecera.piezas[n],n);assert.equal(f.length,16);assert.ok(f.every(Number.isFinite))}
   assert.ok(a.alto>.65&&a.alto<1.08);edades.add(a.edad);vistos.add(a.piezas.map(([n])=>n).join())
 }
 assert.equal(edades.size,4);assert.ok(vistos.size>50)
 for(const [n] of [...jugador().piezas,...jugador().montado,...jugador().brazos])assert.ok(cabecera.piezas[n],n)
 for(const f of readdirSync(new URL('../src/acabado/gente/',import.meta.url)))if(f!=='modelos.js')assert.ok(!readFileSync(new URL('../src/acabado/gente/'+f,import.meta.url),'utf8').includes('Math.random'),f)
})
test('Las mesas de los locales y su gente caben en el hueco que ya tenían',()=>{
 const mesas=mesasDeLocal(map,santTomas.terrazas.locales);assert.equal(mesas.length,16)
 const dentro=([x,z],c)=>c.every((a,i)=>{const b=c[(i+1)%4],k=c[(i+2)%4],s=(p,q)=>(b[0]-a[0])*(q-a[1])-(b[1]-a[1])*(p-a[0]);return s(x,z)*s(...k)>=0})
 for(const t of mesas)for(const w of t.gente){
   const c=t.hueco;assert.ok(dentro(w.p,c),t.local)
   assert.ok(w.to>w.from&&w.from>=8&&w.to<24)
 }
})
test('Los muebles tienen versión ligera y medidas de verdad',()=>{
 for(const [n,[a,b]] of Object.entries(geometrias())){
   a.computeBoundingBox();const q=a.boundingBox
   assert.ok(b.index.count<=a.index.count,n);assert.ok(q.min.y>-.01,n)
   if(n.startsWith('silla'))assert.ok(q.max.y>.78&&q.max.y<.9&&q.max.x<.29&&q.max.z<.33,n)
   if(n.startsWith('mesa'))assert.ok(Math.abs(q.max.y-.74)<.01&&q.max.x<.39,n)
 }
})
