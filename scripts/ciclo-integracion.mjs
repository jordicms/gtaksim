import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {frameLoop} from '../src/mobileSession.js'
import {build} from 'esbuild'
// Ejecuta los manejadores reales con eventos y almacenamiento simulados.
// No crea una ventana de navegador ni un contexto WebGL.
const ui=readFileSync('src/main.js','utf8')
const code=(await build({entryPoints:['src/mobileDiagnostics.js'],bundle:true,write:false,globalName:'log'})).outputFiles[0].text
const start=ui.indexOf('function suspendGame('),end=ui.indexOf('function unpack(',start)
assert.ok(start>=0&&end>start,'Revisar el bloque de ciclo de vida de main.js')
const cache=new Map()
function load(){
 const win=new EventTarget(),canvas=new EventTarget(),document=new EventTarget()
 const button=()=>({append(){}})
 Object.assign(document,{hidden:false,visibilityState:'visible',body:button(),getElementById:()=>null,
 createElement:()=>({querySelector:button,querySelectorAll:()=>[button(),button(),button()]})})
 let id=0
 const pending=new Map(),clock=frameLoop(()=>{},f=>{pending.set(++id,f);return id},n=>pending.delete(n))
 const ctx={document,canvas,addEventListener:win.addEventListener.bind(win),navigator:{userAgent:'Test'},
 localStorage:{getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v)},matchMedia:()=>({matches:false}),
 performance:{getEntriesByType:()=>[{type:'reload'}],now:()=>1},devicePixelRatio:1,innerWidth:360,innerHeight:740,
 run:null,resizeTimer:null,touch:null,pictures:null,sound:null,savePoint:null,view:null,clock,controller:{suspend(){}},ready:true,paused:false,lost:false,restorePending:false,
 $:button,resize(){},clearTimeout(){},queueMicrotask}
 runInNewContext(code+'\nconst diagnostic=log.diagnostics(canvas);globalThis.d=diagnostic;'+
 ui.slice(start,end)+'\nlifecycle(canvas)',ctx)
 return {ctx,win,canvas,document,pending}
}
const {ctx,win,document,pending}=load()
const emit=(obj,type,persisted)=>obj.dispatchEvent(Object.assign(new Event(type),{persisted}))
const view={renderer:{info:{render:{calls:0,triangles:0},memory:{}}},stream:{stats:()=>({blocks:20})}}
ctx.clock.start()
for(let i=1;i<=12;i++){
 ctx.d.frame(2200*i,true,view,{player:()=>[i,4]},'Eco')
 document.hidden=true;document.visibilityState='hidden'
 emit(document,'visibilitychange');emit(document,'freeze');emit(win,'pagehide',true)
 assert.equal(pending.size,0)
 document.hidden=false;document.visibilityState='visible'
 emit(document,'resume');emit(win,'pageshow',true);emit(document,'visibilitychange')
 assert.equal(pending.size,1)
}
const previous=load().ctx.d.report().previous
assert.deepEqual([...previous.samples.at(-1).position],[12,4])
assert.equal(previous.events.length,48)
console.log('12 suspensiones y retornos simulados. Una sola animación y registro anterior de 48 eventos recuperado.')
