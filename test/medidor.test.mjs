import test from 'node:test'
import assert from 'node:assert/strict'
import {medidor,reparto,aparato} from '../src/medidor.js'
import {reloj} from '../src/reloj.js'

test('cada milisegundo cuenta para una sola tarea',()=>{
 let t=100
 const m=medidor(()=>t),pasa=(ms,tarea)=>{const era=m.pon(tarea);t+=ms;m.pon(era)}
 for(let i=0;i<10;i++){
   m.cuadro(true)
   t+=1
   const era=m.pon('simulacion');t+=2;pasa(3,'trafico');m.pon(era)
   pasa(4,'dibujo')
   m.cuadro(false);t+=6
 }
 m.cuadro(true)
 const {cuenta,ms,n,parones}=m.total
 assert.deepEqual([n,ms,parones],[10,160,0])
 assert.deepEqual([cuenta.resto,cuenta.simulacion,cuenta.trafico,cuenta.dibujo,cuenta.espera],[10,20,30,40,60])
 assert.equal(Object.values(cuenta).reduce((a,b)=>a+b),ms)
 assert.equal(reparto(cuenta,n),'dibujo 4,0 · tráfico 3,0 · simulación 2,0 · resto 1,0')
})
test('un parón guarda qué se hacía, y una pausa no cuenta',()=>{
 let t=0,sectores=3
 const m=medidor(()=>t)
 m.mirar(()=>({sectores,sitio:'0,0'}))
 const cuadro=(ms,montaje=0,nuevos=0)=>{m.cuadro(true);const era=m.pon('montaje');t+=montaje;m.pon(era);sectores+=nuevos;m.cuadro(false);t+=ms}
 cuadro(16);cuadro(16);cuadro(10,80,2);cuadro(16)
 assert.equal(m.parones.length,1)
 assert.equal(m.parones[0].ms,90);assert.equal(m.parones[0].cuenta.montaje,80);assert.deepEqual(m.parones[0].nuevo,['+2 sectores'])
 m.reset();t+=60000;cuadro(16);cuadro(16)
 assert.equal(m.parones.length,1);assert.ok(m.total.ms<200)
})
test('sin diagnóstico no hay marcas',()=>assert.deepEqual(reloj,{pon:null,cuadro:null}))
test('el diagnóstico mide la primera orden de un cuadro hasta el envío 3D y excluye pausas',()=>{
 let t=100
 const m=medidor(()=>t),r=m.mando
 const cuadro=(activo=true,input={up:1})=>{
   t+=5;r.leer(input,activo)
   t+=2;r.simular()
   t+=9;r.enviar()
 }
 cuadro();r.entrada(t);cuadro(false)
 r.entrada(t);cuadro(true,{})
 r.entrada(t);m.reset();t+=5000;cuadro()
 assert.equal(r.resumen,null)
 r.entrada(t-3);r.entrada(t-1);cuadro()
 const q=r.resumen
 assert.deepEqual([q.n,q.lectura.p95,q.simulacion.p95,q.dibujo.p95,q.total.p95],[1,8,2,9,19])
 // Origen del reloj distinto, sin extender el historial indefinidamente.
 for(let i=0;i<130;i++){r.entrada(Date.now());cuadro()}
 assert.equal(r.resumen.n,120)
 assert.equal(r.resumen.total.max,16)
})
test('el diagnóstico separa los parones visibles del velo y el montaje urgente del fallo del trabajador',()=>{
 let t=1,viaje=false,urgentes=0,reserva=0
 const m=medidor(()=>t)
 m.mirar(()=>({viaje,urgentes,reserva}))
 m.cuadro(true)
 const avanza=dt=>{m.cuadro(false);t+=dt;m.cuadro(true)}
 avanza(16);urgentes++;avanza(55);reserva++;avanza(111)
 viaje=true;avanza(900)
 viaje=false;avanza(67);avanza(16)
 assert.deepEqual(m.visible,{ms:265,n:5,parones:3,graves:1,peor:111,racha:2})
 assert.deepEqual(m.parones[0].nuevo,['+1 paredes urgentes'])
 assert.deepEqual(m.parones[1].nuevo,['+1 tareas sin trabajador'])
 assert.equal(m.cadencia.max,900);assert.equal(m.cadenciaVisible.max,111)
})
test('dice el navegador sin más datos',()=>assert.equal(aparato('Mozilla/5.0 (iPhone; CPU iPhone OS 27_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1'),'iPhone · Safari 27.0'))
