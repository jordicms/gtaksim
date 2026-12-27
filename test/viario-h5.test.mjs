import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {segment} from '../src/geo.js'
import {edge} from '../src/viario/curbs.js'
import {pasoCubierto} from '../src/pass.js'
import * as v from '../src/viario/h5/secciones.js'

const c=comun.ciudad('h5',v.enH5),{run,height}=c

test('H5 · todos los ejes del ámbito',()=>{for(const id of v.perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('H5 · las casillas de la franja central',()=>comun.casillas(v.enH5,[[-16,13,19],[-17,13,15],[-18,13,15],[-19,13,15],[-20,13,15]].flatMap(([x,a,b])=>Array.from({length:b-a+1},(_,i)=>x+','+(a+i))),[-3600,-2700,2340,3600]))
test('H5 · rasantes',()=>comun.rasantes(c,.36))
test('H5 · un coche cabe por cada calle',()=>comun.carriles(c,4000))
// Es lo que recorre `npm run conduccion`, que solo se pasa al publicar.
test('Ningún coche aparcado corta las rutas de montaña por el centro',()=>{
 const mal=[],aparcados=c.map.street.obstacles.filter(o=>o.parked&&o.p[0][0]< -2380)
 assert.ok(aparcados.length>100)
 for(const {kind,points} of height.corridor.profiles)for(let i=1;i<points.length;i++){
   const a=[points[i-1].x,points[i-1].z],b=[points[i].x,points[i].z]
   for(const o of aparcados)if(Math.abs(o.p[0][0]-a[0])<8&&Math.abs(o.p[0][1]-a[1])<8&&o.p.some(q=>segment(...q,a,b).d<1.1))mal.push(kind+' en '+o.p[0])
 }
 assert.deepEqual(mal,[])
})
test('H5 · la loseta no invade la calzada',()=>comun.losetas(c))
test('H5 · las aceras dejan pasar a pie',()=>comun.aceras(c,700))
test('H5 · la calzada va llana de lado a lado',()=>{
 const mal=[]
 // Junto a X −2700 el corte se apaga para casar con el terreno de H1.
 for(const r of c.lote.runs.values())if(!v.privadas.includes(r.id))for(let s=2;s<r.length-2;s+=2){
   if(r.at(s)[0]>-2716)continue
   const [a,b]=[-1,1].map(k=>height(...r.at(s,k*edge(r,s,k))))
   if(Math.abs(a-b)>.2*(edge(r,s,-1)+edge(r,s,1)))mal.push(r.id+' en '+s)
 }
 assert.deepEqual(mal,[])
})
test('H5 · cada calle llega a H1 con la misma sección',()=>comun.empalmes(c,c.viario.h1,[v.palmes,v.parretaO,v.pobla,v.mino,v.carrasca,v.coscoll,v.esparreguera,v.parretaC],{acera:.12}))
test('H5 · las avenidas con lote no se dibujan dos veces',()=>{
 for(const p of height.corridor.profiles){
   const omite=pasoCubierto(p,c.viario)
   if(p.rural){assert.equal(omite,undefined);continue}
   const n=p.points.length-1,libres=Array.from({length:n},(_,i)=>i).filter(i=>!omite(i))
   assert.ok(libres.length<4,p.kind+' '+libres.length)
 }
})
