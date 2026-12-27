import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import {survey} from '../src/survey.js'
import {basuras} from '../src/viario/basuras.js'
import {simulation} from '../src/sim.js'
import {buildingIndex,dist,segment} from '../src/geo.js'

const s=survey(data),V=s.viario,solido=buildingIndex(s.obstacles),filas=Object.entries(basuras).flatMap(([l,q])=>q.map(f=>[l,...f]))
test('Los contenedores y papeleras del casco están puestos y chocan',()=>{
 for(const [l,pieza,x,z] of filas){
   const sitios=l==='base'?V.sites:V[l].sites
   assert.ok(sitios.some(o=>o.kind===pieza&&dist(o.p,[x,z])<.02),pieza+' '+[x,z])
   assert.ok(solido(x,z,0),'sin choque '+[x,z])
 }
})
test('Ninguno pisa una casa ni la calzada',()=>{
 const casa=buildingIndex(data.buildings),calles=data.roads.filter(r=>!r.walk&&!r.rail&&!r.foot)
 for(const [,pieza,x,z] of filas){
   assert.ok(!casa(x,z,.5),pieza+' en una casa '+[x,z])
   for(const r of calles)for(let i=1;i<r.p.length;i++)assert.ok(segment(x,z,r.p[i-1],r.p[i]).d>r.w/2+.1,pieza+' en '+(r.name??r.id)+' '+[x,z])
 }
})
test('Detrás de cada pieza queda acera para que pase una persona',()=>{
 const game=simulation({...data,street:s}),calles=data.roads.filter(r=>!r.walk&&!r.rail&&!r.foot)
 for(const [,pieza,x,z] of filas){
   let b={d:1e9}
   for(const r of calles)for(let i=1;i<r.p.length;i++){const d=segment(x,z,r.p[i-1],r.p[i]).d;if(d<b.d)b={d,a:r.p[i-1],c:r.p[i]}}
   const L=dist(b.a,b.c),t=[(b.c[0]-b.a[0])/L,(b.c[1]-b.a[1])/L],k=Math.sign((z-b.a[1])*t[0]-(x-b.a[0])*t[1]),n=[-t[1]*k,t[0]*k]
   for(const m of [-.6,0,.6]){
     let pasa=false
     for(let u=.4;u<=3&&!pasa;u+=.1)pasa=game.walkable([x+t[0]*m+n[0]*u,z+t[1]*m+n[1]*u])
     assert.ok(pasa,pieza+' cierra la acera en '+[x,z])
   }
 }
})
