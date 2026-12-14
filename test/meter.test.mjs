import test from 'node:test'
import assert from 'node:assert/strict'
import {frameCounter,meterLabel} from '../src/meter.js'

test('El medidor empieza con el primer fotograma y descarta la carga y las pausas',()=>{
 const count=frameCounter()
 for(const now of [0,100,1450,3000])assert.equal(count(now,false),undefined)
 for(let i=0;i<90;i++)assert.equal(count(3200+i*1000/60,true),undefined)
 assert.equal(count(4700,true),60)
 count(4800,true)
 count(5000,false)
 for(let i=0;i<45;i++)assert.equal(count(28500+i*1000/30,true),undefined)
 assert.equal(count(30000,true),30)
 for(let i=1;i<30;i++)assert.equal(count(30000+i*50,true),undefined)
 assert.equal(count(31500,true),20)
})

test('El indicador conserva la cola de sectores, formato, caché y fallos de la sesión',()=>{
 const stats={queued:1,pending:2,waiting:3,blocks:22,resident:1,lod:[4,3,7],worker:true,downloads:1,hits:3}
 const value=meterLabel(60,{stream:{stats:()=>stats},renderer:{info:{render:{calls:151}}},format:'KTX2'})
 assert.equal(value,'60 FPS · 151 llamadas · 22 sectores · 1 edificio · 6 pendientes · LOD 4/3/7 · Worker · KTX2 · 1 descarga · 3 caché · 0 fallos')
})
