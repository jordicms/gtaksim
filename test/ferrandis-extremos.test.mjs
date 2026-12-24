import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {perfil,norte,sur} from '../src/viario/ferrandis-extremos/perfil.js'

const map=JSON.parse(readFileSync('data/benicassim.json')),st=survey(map)
map.street=st
const planos=[[norte,perfil(map,st,norte)],[sur,perfil(map,st,sur)]]
const media=v=>Array.isArray(v)?(v[0]+v[1])/2:v

test('la sección cubre los dos extremos sin huecos ni trozos repetidos',()=>{
 for(const [[a,b],{tramos}] of planos){
   assert.ok(Math.abs(tramos[0].a-a)<.01);assert.ok(Math.abs(tramos.at(-1).b-b)<.2)
   tramos.slice(1).forEach((t,i)=>assert.ok(Math.abs(t.a-tramos[i].b)<.01,'hueco en Z '+t.a))
 }
})
test('las bandas de cada lado se tocan y no se pisan',()=>{
 for(const [,{tramos}] of planos)for(const {a,L} of tramos)for(const lado of [-1,1]){
   const l=L.filter(q=>q[0]!=='canto'&&Math.sign(media(q[1]))===lado).map(q=>[media(q[1]),media(q[2])].sort((x,y)=>x-y)).sort((x,y)=>x[0]-y[0])
   for(const [x,y] of l)assert.ok(y>=x&&Number.isFinite(x+y),'banda rota en Z '+a)
   l.slice(1).forEach(([x],i)=>assert.ok(Math.abs(x-l[i][1])<.03,'las bandas no casan en Z '+a+' a '+x))
 }
})
test('el carril bici llega al tramo central por los dos lados',()=>{
 const carril=L=>L.find(q=>q[0]==='rojo'||q[0]==='gris').slice(1,3).map(media),c=st.terrers
 assert.ok(c,'falta el tramo central')
 const n=planos[0][1],s=planos[1][1]
 assert.ok(carril(n.tramos.at(-1).L).every((d,i)=>Math.abs(d-[3.27,5.5][i])<.05))
 assert.ok(carril(s.tramos[0].L).every((d,i)=>Math.abs(d-[2.38,4.7][i])<.05))
 const p=n.at(1045),q=c.at(1045),u=s.at(2805.5),v=c.at(2805.5)
 assert.ok(Math.hypot(p[0]-q[0],p[1]-q[1])<.35,'salto al norte');assert.ok(Math.hypot(u[0]-v[0],u[1]-v[1])<.35,'salto al sur')
})
