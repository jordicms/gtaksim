import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation,rhythm} from '../src/sim.js'
import {momentos,momentoDe} from '../src/momentos.js'
import {checkpoint} from '../src/mobileSession.js'

const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url),'utf8'))
map.street=survey(map)
test('Cada hora cae en su momento del día, también de madrugada',()=>{
 for(const m of momentos)assert.equal(momentoDe(m.h),m,m.nombre)
 for(const [h,nombre] of [[0,'Noche'],[3.5,'Noche'],[6.92,'Amanecer'],[12,'Media mañana'],[13,'Mediodía'],[20.58,'Atardecer'],[23.9,'Noche']])
   assert.equal(momentoDe(h).nombre,nombre,h)
})
test('Sin reloj la hora y el sol no se mueven; con reloj corren como antes',()=>{
 const s=simulation(map);s.free();s.reloj=false;s.ponHora(1440+18*60+32)
 const {sol,light}=s.rhythm
 assert.equal(sol,18.25);assert.equal(s.rhythm.day,1)
 for(let i=0;i<1200;i++)s.tick(1/60,{up:i%2})
 assert.equal(s.time,1440+18*60+32);assert.equal(s.rhythm.sol,sol);assert.equal(s.rhythm.light,light)
 assert.ok(Math.abs(s.rhythm.h-18.5333)<.001,'la hora que manda en los locales sigue siendo la suya')
 // Al elegir otro momento cambia de golpe y se vuelve a quedar quieto.
 s.ponHora(23*60);assert.equal(s.rhythm.light,0);s.tick(1/60,{});assert.equal(s.rhythm.sol,23.5)
 s.reloj=true;s.ponHora(600);for(let i=0;i<60;i++)s.tick(1/60,{})
 assert.ok(s.time>601&&s.rhythm.sol===undefined);assert.deepEqual(s.rhythm,rhythm(s.time))
})
test('Al volver a abrir no se hereda la hora de cuando el reloj corría solo',()=>{
 const antes=globalThis.localStorage,datos=new Map()
 Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v)},configurable:true})
 try{
   const s=simulation(map);s.free();s.reloj=false;s.ponHora(800)
   const base={at:Date.now(),car:s.car,foot:null,angle:0,parkAngle:0,time:1430,cam:0,vehicle:s.vehicle.id}
   datos.set('brisa-paseo-1',JSON.stringify(base));checkpoint().recover(s);assert.equal(s.time,800)
   datos.set('brisa-paseo-1',JSON.stringify({...base,fija:true}));checkpoint().recover(s);assert.equal(s.time,1430)
 }finally{Object.defineProperty(globalThis,'localStorage',{value:antes,configurable:true})}
})
