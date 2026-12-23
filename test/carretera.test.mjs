import test from 'node:test'
import assert from 'node:assert/strict'
import {collides,dist,move} from '../src/geo.js'
import {bordillo,contorno,cuerpos,dibujaGlorietas,dibujaIsletas} from '../src/viario/glorieta.js'

// Vista mínima: guarda lo que dibuja cada capa.
export function vista(height=()=>0){
 const v={height,plants:{},props:{},piezas:[],arboles:[]}
 for(const k of ['asphalt','paving','gravel','paint']){
   const caras=[]
   v[k]={caras,quad:(...q)=>caras.push({p:q.slice(0,4),color:q[4]}),tri:(...q)=>caras.push({p:q.slice(0,3),color:q[3]})}
 }
 v.batch={add:(forma,color,...n)=>v.piezas.push(n)}
 v.pine=v.palm=(...n)=>v.arboles.push(n)
 v.strip=(capa,a,b,w,o,y,c)=>capa.quad([a[0],y,a[1]],[b[0],y,b[1]],[b[0]+w,y,b[1]],[a[0]+w,y,a[1]],c)
 return v
}
const finitas=v=>['asphalt','paving','gravel','paint'].every(k=>v[k].caras.every(({p})=>p.every(q=>q.length===3&&q.every(Number.isFinite))))
 &&v.piezas.every(p=>p.every(Number.isFinite))

test('Glorieta de carretera: bordillo bicolor, parterres dentro de la isleta y anillo libre',()=>{
 const v=vista((x,z)=>x*.01),g={c:[100,50],isla:23,gorjal:24.5,fuera:32,bordillo:'bicolor',lineas:[28],loma:.5,
   parterres:[{hacia:0,corte:9},{hacia:Math.PI,corte:12}],plantas:[['pino',100,40,6]]}
 dibujaGlorietas([g],v)
 assert.ok(finitas(v));assert.equal(v.arboles.length,1)
 const canto=v.paving.caras.filter(c=>['#f2efe5','#2f3335'].includes(c.color))
 assert.ok(canto.length>120&&new Set(canto.map(c=>c.color)).size===2)
 assert.ok(v.asphalt.caras.every(({p})=>p.every(([x,,z])=>{const r=dist([x,z],g.c);return r>g.isla-.01&&r<g.fuera+.01})))
 assert.ok(v.gravel.caras.every(({p})=>p.every(([x,,z])=>dist([x,z],g.c)<g.isla)))
 const p=contorno(g)
 for(let i=0;i<24;i++)assert.ok(!collides(p,...move(g.c,i*Math.PI/12,24.4),1))
})

test('Isletas: la pintada se pisa y la de bordillo es sólida, gire como gire el contorno',()=>{
 const p=[[0,0],[6,0],[3,8]],lista=[{p,alto:.15},{p:[...p].reverse(),alto:.15},{p,alto:0}]
 assert.equal(cuerpos(lista).length,2)
 for(const t of lista){
   const v=vista();dibujaIsletas([t],v)
   assert.ok(finitas(v))
   // Nada sobresale de su contorno, tampoco el canto del bordillo.
   for(const {p:q} of v.paving.caras)for(const [x,,z] of q)assert.ok(collides(p,x,z,.02),`${x},${z}`)
 }
 const v=vista();bordillo(v,[[0,0],[10,0]],{tipo:'rojo'})
 assert.equal(v.paving.caras.length,20)
})
