import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation,rhythm} from '../src/sim.js'
import {DirectionalLight,HemisphereLight,Vector3} from 'three'
import {atmosphere,updateSky,sunlight} from '../src/sky.js'
import {momentos,momentoDe,ponMomentos,saltaHora,solQuieto} from '../src/momentos.js'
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
test('Con el reloj en marcha la sombra solo cambia de sitio con el sol tapado',()=>{
 const sky=atmosphere(),sun=new DirectionalLight(),fill=new HemisphereLight(),fijo=solQuieto()
 const rumbo=new Vector3(),antes=new Vector3(),sitios=new Set()
 let cambios=0,luzAntes=null
 // Un día entero al paso del paseo libre: 1,6 minutos por segundo.
 for(let t=0,dt=1/30;t<900;t+=dt){
   const r=rhythm(600+t*1.6),q=fijo(r.h,dt)
   updateSky(sky,r.h,r.light,t);sunlight(sky,sun,fill,-5330,28,-293,q)
   rumbo.subVectors(sun.position,sun.target.position).normalize()
   if(t&&rumbo.distanceTo(antes)>1e-6){cambios++;assert.ok(sun.intensity<1e-6,'salto a la vista a las '+r.h)}
   if(luzAntes!==null)assert.ok(Math.abs(sun.intensity-luzAntes)<.2,'la luz cambia de golpe a las '+r.h)
   luzAntes=sun.intensity;antes.copy(rumbo);sitios.add(q.h)
 }
 assert.equal(cambios,momentos.length);assert.equal(sitios.size,momentos.length)
})
test('Con la hora parada la luz es la del momento, entera, y elegir otra la cambia a la vez',()=>{
 const fijo=solQuieto()
 for(const m of momentos)assert.deepEqual(fijo(m.h,1/60),{h:m.h,luz:1})
 assert.ok(saltaHora(momentos[7].h,momentos[6].h)&&!saltaHora(23.99,.01))
})
test('Un juego puede poner sus propias posiciones',()=>{
 const suyas=momentos.map(m=>({...m}))
 try{
   ponMomentos([{desde:20,nombre:'Noche',h:23},{desde:8,nombre:'Día',h:12}])
   assert.equal(momentoDe(9).nombre,'Día');assert.equal(momentoDe(3).nombre,'Noche')
   assert.throws(()=>ponMomentos([]));assert.throws(()=>ponMomentos([{desde:8,nombre:'Mal',h:25}]))
   assert.equal(momentos.length,2,'una lista mala no toca la que había')
 }finally{ponMomentos(suyas)}
 assert.deepEqual(momentos,suyas)
})
