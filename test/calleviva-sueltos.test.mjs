import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {filasSueltas,sueltos} from '../src/calleviva/sueltos.js'
import {porCasas} from '../src/parcelasC/casco/fachada.js'
import {keepLine,lineFrame,lotPlan} from '../src/parcelasA/parcelas.js'
import {trazado} from '../src/viario/carretera/trazado.js'
import {segment} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {edge,outer} from '../src/viario/curbs.js'

const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url)))
test('los cierres sin finca siguen su calle, abren hacia dentro y no pisan otra ni un muro del mapa',()=>{
 // Los muros del mapa que siguen dibujados: sin los trozos que otro cierre ya sustituye.
 const {cut}=lotPlan(map),muros=[...map.walls,...map.borders].flatMap(([,q])=>q.slice(1).flatMap((_,j)=>keepLine(cut,q,j)))
 const filas=filasSueltas(map)
 assert.equal(new Set(filas.map(f=>f.id)).size,filas.length)
 for(const [n,[id,k,desde,hasta,d]] of sueltos.entries()){
   const via=map.roads.find(r=>r.id===id),eje=trazado(via.p),suyas=filas.filter(f=>f.id.startsWith(`suelto-${n}-`))
   assert.ok(via&&hasta<=eje.length,'vía '+id)
   // Por fuera de una curva la línea es más larga que el eje: lo que gira por lo que se aparta.
   let gira=0
   for(let v=desde;v<hasta;v++){const g=eje.angle(Math.min(hasta,v+1))-eje.angle(v);gira+=Math.abs(Math.atan2(Math.sin(g),Math.cos(g)))}
   assert.ok(Math.abs(suyas.reduce((l,f)=>l+Math.hypot(f.b[0]-f.a[0],f.b[1]-f.a[1]),0)-(hasta-desde))<.3+d*gira,'largo de '+id)
   for(const f of suyas){
     const r=lineFrame(f)
     for(let u=.2;u<r.length;u+=2){
       const p=r.point(u),m=eje.project(...p)
       assert.ok(Math.abs(m.d-d)<.35&&m.lado===k,f.id)
       assert.ok(eje.project(...r.point(u,1)).d>m.d,'el seto va hacia la finca')
       for(const v of map.roads)if(v.id!==id&&!/footway|path|steps|raceway/.test(v.kind))for(let i=1;i<v.p.length;i++)
         assert.ok(segment(...p,v.p[i-1],v.p[i]).d>v.w/2,f.id+' en '+v.id)
       for(const [a,b] of muros)assert.ok(segment(...p,a,b).d>.6,f.id+' sobre un muro del mapa')
     }
   }
 }
})
test('ningún cierre sin finca repite la tapia de una finca que sí está',()=>{
 const [sueltas,fincas]=[true,false].map(k=>lotPlan(map).rows.filter(r=>String(r.id).startsWith('suelto')===k))
 assert.ok(sueltas.length>10)
 for(const a of sueltas)for(let u=0;u<=a.length;u++){
   const [x,z]=a.point(u)
   for(const b of fincas)assert.ok(segment(x,z,b.point(0),b.point(b.length)).d>1.1,`${a.id} repite ${b.id} en ${u} m`)
 }
})
test('ningún cierre sin finca pisa la acera de su calle',()=>{
 const v=survey(map).viario,calles=new Map([v,...Object.values(v)].flatMap(l=>l?.runs instanceof Map?[...l.runs]:[]))
 let mirados=0
 for(const [id,k,desde,hasta,d] of sueltos){
   const r=calles.get(id),eje=trazado(map.roads.find(q=>q.id===id).p)
   if(!r)continue
   for(let s=desde;s<=hasta;s++){
     // La calle puede llevar un eje propio, algo apartado del que trae el mapa.
     const q=r.project(...eje.at(s,k*d)),lado=Math.sign(q.offset)
     if(q.s<.5||q.s>r.length-.5)continue
     mirados++
     assert.ok(Math.abs(q.offset)>=Math.max(edge(r,q.s,lado),outer(r,q.s,lado)),`${id} en ${s} m`)
   }
 }
 assert.ok(mirados>500)
})
test('una hilera reparte el color por casas aunque la pared venga en varios lienzos',()=>{
 const run={length:15,parts:[{i:3,u:0,l:9},{i:2,u:9,l:6}]},c=['#111111','#222222','#333333']
 assert.deepEqual(porCasas(c,run,3).map(s=>s[1]),[5,4])
 assert.deepEqual(porCasas(c,run,2).map(s=>s[1]),[1,5])
})
