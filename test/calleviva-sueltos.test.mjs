import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {filasSueltas,sueltos} from '../src/calleviva/sueltos.js'
import {porCasas} from '../src/parcelasC/casco/fachada.js'
import {lineFrame} from '../src/parcelasA/parcelas.js'
import {trazado} from '../src/viario/carretera/trazado.js'
import {segment} from '../src/geo.js'

const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url)))
test('los cierres sin finca siguen su calle, abren hacia dentro y no pisan otra ni un muro del mapa',()=>{
 const filas=filasSueltas(map)
 assert.equal(new Set(filas.map(f=>f.id)).size,filas.length)
 for(const [n,[id,k,desde,hasta,d]] of sueltos.entries()){
   const via=map.roads.find(r=>r.id===id),eje=trazado(via.p),suyas=filas.filter(f=>f.id.startsWith(`suelto-${n}-`))
   assert.ok(via&&hasta<=eje.length,'vía '+id)
   assert.ok(Math.abs(suyas.reduce((l,f)=>l+Math.hypot(f.b[0]-f.a[0],f.b[1]-f.a[1]),0)-(hasta-desde))<.5)
   for(const f of suyas){
     const r=lineFrame(f)
     for(let u=.2;u<r.length;u+=2){
       const p=r.point(u),m=eje.project(...p)
       assert.ok(Math.abs(m.d-d)<.35&&m.lado===k,f.id)
       assert.ok(eje.project(...r.point(u,1)).d>m.d,'el seto va hacia la finca')
       for(const v of map.roads)if(v.id!==id&&!/footway|path|steps|raceway/.test(v.kind))for(let i=1;i<v.p.length;i++)
         assert.ok(segment(...p,v.p[i-1],v.p[i]).d>v.w/2,f.id+' en '+v.id)
       for(const [,q] of [...map.walls,...map.borders])for(let i=1;i<q.length;i++)assert.ok(segment(...p,q[i-1],q[i]).d>.6,f.id+' sobre un muro del mapa')
     }
   }
 }
})
test('una hilera reparte el color por casas aunque la pared venga en varios lienzos',()=>{
 const run={length:15,parts:[{i:3,u:0,l:9},{i:2,u:9,l:6}]},c=['#111111','#222222','#333333']
 assert.deepEqual(porCasas(c,run,3).map(s=>s[1]),[5,4])
 assert.deepEqual(porCasas(c,run,2).map(s=>s[1]),[1,5])
})
