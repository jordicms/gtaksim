import {readFileSync as read} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {elevation} from '../src/geo.js'
import {sidePoint} from '../src/desert.js'
import {levante,tyreContact} from '../src/levante.js'

const map=JSON.parse(read(new URL('../data/benicassim.json',import.meta.url)))
const h=elevation(map),raw=elevation({...map,roads:[]})
const {points,route}=h.desert

test('El perfil enlaza los trece tramos del Desert sin alterar la costa ni los extremos',()=>{
 assert.equal(route.size,13)
 assert.ok(points.at(-1).s>12185&&points.at(-1).s<12187)
 for(const a of [points[0],points.at(-1)])assert.ok(Math.abs(a.y-raw(a.x,a.z))<1e-6)
 for(const [,p] of map.sites.slice(0,12))assert.equal(h(...p),raw(...p))
 for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i]
   assert.ok(Math.abs(a.y-b.y)<=.12*(b.s-a.s)+1e-6)
   // Test both triangle interiors as well as the shared cross sections.
   for(const [u,v] of [[.25,.75],[.75,.25],[0,0],[0,1],[0,.5]]){
     const x=sidePoint(a,-3.3),y=sidePoint(b,3.3)
     const z=u>v?sidePoint(b,-3.3):sidePoint(a,3.3)
     const [X,Y,Z]=x.map((k,j)=>k*(1-Math.max(u,v))+y[j]*Math.min(u,v)+z[j]*Math.abs(u-v))
     assert.ok(Math.abs(h(X,Z)-Y)<1e-5,'asfalto en '+i)
   }
 }
})

test('El suelo subdividido queda bajo el asfalto en los dos carriles y los márgenes',()=>{
 // The 6 m terrain cells adjacent to the asphalt are split around the centre.
 function terrain(x,z){
   const u=Math.floor(x/3)*3,v=Math.floor(z/3)*3,f=(x-u)/3,g=(z-v)/3
   const y=h(u,v),b=h(u+3,v),c=h(u+3,v+3),d=h(u,v+3)
   const flip=(u/3+v/3)%2!==0
   return -.23+(flip?(f+g<=1?y+(b-y)*f+(d-y)*g:c+(d-c)*(1-f)+(b-c)*(1-g)):f>g?y+(b-y)*f+(c-b)*g:y+(d-y)*g+(c-d)*f)
 }
 for(const a of points)for(const d of [-3.3,-2,0,2,3.3]){
   const [x,y,z]=sidePoint(a,d)
   assert.ok(y-terrain(x,z)>.12,'terreno en '+a.s)
 }
})

test('Los cuatro apoyos del Levante GT quedan a menos de 5 mm del firme en ambos sentidos',async()=>{
 const bytes=read(new URL('../assets/Levante-GT.glb',import.meta.url))
 const {root}=await levante(new Uint8Array(bytes).buffer),place=tyreContact(root)
 const hubs=['FL','FR','RL','RR'].map(s=>root.getObjectByName('Suspension_'+s))
 const radius=hubs[0].position.y,v=new Vector3()
 for(const a of points.slice(1,-1))for(const dir of [-1,1]){
   const [x,,z]=sidePoint(a,1.452*dir)
   place([x,z],Math.atan2(a.nz*dir,a.nx*dir),h)
   root.updateMatrixWorld()
   for(const hub of hubs){
     v.set(0,-radius,0)
     hub.localToWorld(v)
     assert.ok(Math.abs(v.y-h(v.x,v.z))<.005,'rueda en '+a.s)
   }
 }
})
