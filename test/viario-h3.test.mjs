import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import * as v from '../src/viario/h3/secciones.js'

const c=comun.ciudad('h3',v.enH3),{run,height}=c

test('H3 · todos los ejes del ámbito',()=>{for(const id of v.perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('H3 · las casillas de El Refugi',()=>comun.casillas(v.enH3,[-27,-26,-25,-24].flatMap(x=>[9,10,11,12,13,14].map(z=>x+','+z)),[-4860,-4140,1620,2700]))
// La cuesta del Barranc baja al 27 %; el pico es la boca del Camí Vell sobre ella.
test('H3 · rasantes',()=>comun.rasantes(c,.36))
test('H3 · la calzada va llana de lado a lado en la ladera',()=>{
 const mal=[]
 for(const r of c.lote.runs.values())for(let s=6;s<r.length-6;s+=1.5){
   const p=r.at(s)
   // En las bocas la calle toma la pendiente de la que cruza.
   if(height.corridor.profiles.some(q=>q.distance(...p)<9)||[...c.lote.runs.values()].some(q=>q!==r&&q.project(...p).d<8))continue
   const caida=Math.abs(height(...r.at(s,r.w/2))-height(...r.at(s,-r.w/2)))/r.w
   if(caida>.13)mal.push(r.id+' en '+s+': '+caida.toFixed(2))
 }
 assert.deepEqual(mal,[])
})
test('H3 · la calle no se hunde bajo el terreno pintado',()=>{
 // Malla de tres metros, como la que dibuja src/region.js junto a estas calles.
 const suelo=(x,z,height=c.height.lecho)=>{
   const u=Math.floor(x/3)*3,w=Math.floor(z/3)*3,f=(x-u)/3,g=(z-w)/3
   const a=height(u,w),b=height(u+3,w),d=height(u+3,w+3),e=height(u,w+3)
   const flip=(u/3+w/3)%2!==0
   return -.23+(flip?(f+g<=1?a+(b-a)*f+(e-a)*g:d+(e-d)*(1-f)+(b-d)*(1-g)):f>g?a+(b-a)*f+(d-b)*g:a+(e-a)*g+(d-e)*f)
 }
 const mal=[]
 for(const r of c.lote.runs.values())for(let s=0;s<r.length;s+=1)for(const d of [-.5,-.25,0,.25,.5]){
   const [x,z]=r.at(s,d*r.w),aire=height(x,z)-suelo(x,z)
   if(aire<-.01)mal.push(r.id+' en '+s+' '+d+': '+aire.toFixed(2))
 }
 assert.deepEqual(mal,[])
})
test('H3 · un coche cabe por cada calle, junto a los aparcados',()=>comun.carriles(c,2500))
