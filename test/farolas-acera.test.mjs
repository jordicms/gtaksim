import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {lampSites} from '../src/town.js'
import {arbolado,casillasMedidas} from '../src/flora/arbolado.js'
import {aLaAcera,enCalzada} from '../src/viario/arrimo.js'
import {lejosDePuertas,anteUna} from '../src/viario/farolas.js'
import {lotPlan} from '../src/parcelasA/parcelas.js'

const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url))),{viario}=survey(map)

test('Las farolas sin medir quedan fuera de la calzada y no se alejan de su sitio',()=>{
 let movidas=0
 for(const r of map.roads)if(!r.walk&&!r.coastal&&r.w>=6)for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]]
   for(const [x,z] of lampSites(r,a,b,Math.hypot(b[0]-a[0],b[1]-a[1]))){
     const [u,v]=aLaAcera(viario,x,z),d=Math.hypot(u-x,v-z)
     if(d){movidas++;assert(d<9,r.name+' '+[x,z]+' se va '+d)}
     assert(!enCalzada(viario,u,v),r.name+' '+[x,z])
   }
 }
 assert(movidas>20)
 // El caso que se veía: Jaume I, con un coche aparcado encima.
 assert(enCalzada(viario,-462.1,-524.2));assert(!enCalzada(viario,...aLaAcera(viario,-462.1,-524.2)))
})

test('Un tronco medido sobre la calzada pasa a su acera sin irse lejos',()=>{
 let movidos=0
 for(const k of casillasMedidas()){
   const [i,j]=k.split(',').map(Number)
   for(const {x,z} of arbolado(i*180,j*180)??[]){
     if(!enCalzada(viario,x,z))continue
     const [u,v]=aLaAcera(viario,x,z)
     movidos++;assert(!enCalzada(viario,u,v)&&Math.hypot(u-x,v-z)<4,[x,z]+'')
   }
 }
 assert(movidos>0&&movidos<120,movidos+' troncos')
})

test('Ninguna farola estimada queda delante de una puerta ni vuelve a la calzada',()=>{
 const filas=lotPlan(map).rows
 let movidas=0,quedan=0
 for(const r of map.roads)if(!r.walk&&!r.coastal&&r.w>=6)for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]]
   for(const p of lampSites(r,a,b,Math.hypot(b[0]-a[0],b[1]-a[1]))){
     const q=aLaAcera(viario,...p)
     if(!anteUna(filas,...q))continue
     const s=lejosDePuertas(filas,...q,(u,v)=>!enCalzada(viario,u,v))
     anteUna(filas,...s)?quedan++:movidas++
     assert(Math.hypot(s[0]-q[0],s[1]-q[1])<6&&!enCalzada(viario,...s),r.name+' '+q)
   }
 }
 console.log(movidas+' farolas apartadas de una puerta, '+quedan+' sin sitio')
 assert(movidas>20&&quedan<=movidas*.05)
})

test('En las urbanizaciones las farolas de cada calle dejan libres las puertas',()=>{
 const filas=lotPlan(map).rows
 let total=0,tapan=0
 for(const [id,l] of Object.entries(viario))if(/^[fgh]\d$/.test(id)&&l?.sites)for(const s of l.sites)if(s.kind==='lamp'){total++;if(anteUna(filas,...s.p))tapan++}
 console.log(total+' farolas de urbanización, '+tapan+' ante una puerta')
 assert(total>300&&tapan<=total*.02)
})
