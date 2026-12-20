import test from 'node:test'
import assert from 'node:assert/strict'
import {endpoint,interruption,payload,transport} from '../src/mobileAlerts.js'
import {build} from 'esbuild'
import {runInNewContext} from 'node:vm'
const dsn='https://'+'a'.repeat(32)+'@o12.ingest.de.sentry.io/123'
const session={start:9000,enabled:true,saved:9900,userAgent:'iPhone Version/17.2 secret',
 events:[[9200,'error','secret'],[9500,'secret']],samples:[{fps:33,js:123,profile:'Alta',
 gpu:{total:42},sectors:{pending:3},position:[1.1,3.8],size:[1024,640],url:'secret'}]}
const details={tab:'9000',now:10000,nav:'reload'}
function storage(){
 const data=new Map()
 return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}
}
test('Solo DSN público de Sentry Cloud con destino fijo',()=>{
 assert.equal(endpoint(dsn),'https://o12.ingest.de.sentry.io/api/123/envelope/?sentry_version=7&sentry_key='+'a'.repeat(32))
 for(const invalid of [dsn.replace('https','http'),dsn+'/x',dsn+'?token=a',dsn.replace('@',':secret@'),dsn.replace('.io/','.io.other/'),'',null])assert.equal(endpoint(invalid),undefined)
})
test('Una interrupción es una sospecha y excluye navegación, fondo, reintentos, otras pestañas y ensayos',()=>{
 assert.equal(interruption(session,details),'restart')
 assert.equal(interruption(session,{...details,discarded:true}),'discarded')
 for(const change of [{enabled:false},{saved:undefined},{closed:true},{request:'Reintentar'},{leaving:true},{synthetic:true},{suspended:true}])
   assert.equal(interruption({...session,...change},details),undefined)
 for(const change of [{tab:'otro'},{tab:null,nav:'navigate'},{now:999999},{nav:'back_forward'}])
   assert.equal(interruption(session,{...details,...change}),undefined)
})
test('El aviso solo incluye datos permitidos y coordenadas del juego redondeadas',()=>{
 const p=payload('error',session,'id',10000,{lineno:7,colno:10,message:'secret'})
 assert.equal(JSON.stringify(p).includes('secret'),false)
 assert.deepEqual(p.extra.posicionJuego,[1,4])
 assert.equal(p.tags.os,'iOS');assert.equal(p.tags.browser,'Safari 17')
 assert.equal(p.extra.sectores.pending,3);assert.equal(p.extra.gpuBytesEstimados,42)
 assert.equal(p.extra.lineno,7);assert.equal(p.extra.js,123)
 assert.equal(payload('sector',session,'id',10000,{id:'-2,1',error:Error('HTTP 503')}).extra.fallo,'HTTP 503')
})
test('Entrega a Sentry, sin credenciales ni URL de procedencia, agrupada por tipo',async()=>{
 const sent=[]
 const client=transport(storage(),dsn,async(url,options)=>{sent.push({url,options});return new Response('{}')})
 assert.equal(await client.send('contextlost',session),'ok')
 assert.equal(await client.send('contextlost',session),'limited')
 await client.send('error',{...session,synthetic:true});await client.send('pagehide',session)
 assert.equal(sent.length,1)
 const {url,options}=sent[0]
 assert.equal(url,endpoint(dsn));assert.equal(options.credentials,'omit');assert.equal(options.referrerPolicy,'no-referrer')
 const [header,item,event]=options.body.trim().split('\n').map(l=>JSON.parse(l))
 assert.equal(header.event_id,event.event_id);assert.match(header.event_id,/^[a-f0-9]{32}$/)
 assert.equal(item.type,'event');assert.equal(event.tags.tipo,'contextlost')
})
test('Sin red hay cuatro huecos, espera tras 429, recuperación al volver y baja efectiva',async()=>{
 let t=1000000,attempts=0
 const store=storage(),clock=()=>t
 const client=transport(store,dsn,async()=>{attempts++;return new Response(null,{status:429,headers:{'Retry-After':'120'}})},clock)
 for(const name of ['error','sector','contextlost','restart','startup-error'])await client.send(name,session)
 assert.equal(attempts,1)
 const delivered=[]
 const again=transport(store,dsn,async(url,opt)=>{delivered.push(opt.body);return new Response('{}')},clock)
 t+=70000;await again.flush();assert.equal(delivered.length,0)
 t+=51000;await again.flush();assert.equal(delivered.length,4)
 again.stop();await again.send('test',session);assert.equal(delivered.length,4)
})
test('Interfaz real con navegador simulado. Activación, aviso de prueba, reapertura y baja',async()=>{
 const code=(await build({entryPoints:['src/mobileAlertsUI.js'],bundle:true,write:false,minify:true})).outputFiles[0].text
 const localStorage=storage(),sessionStorage=storage(),sent=[]
 const launch=(previous,search='')=>{
   const els={},buttons=[{},{},{}]
   const box={querySelector:k=>els[k]??={},querySelectorAll:()=>buttons}
   const document={body:{dataset:{sentry:dsn}},createElement:()=>box}
   const window={addEventListener(){}}
   runInNewContext(code,{document,window,location:{search},localStorage,sessionStorage,URLSearchParams,crypto,AbortController,
     setTimeout,clearTimeout,fetch:async(url,opt)=>{sent.push(JSON.parse(opt.body.split('\n')[2]).tags.tipo);return new Response('{}')}})
   const s={start:Date.now(),nav:'reload',events:[],samples:[]}
   const hooks=window.brisaAlerts({querySelector:()=>({before(){}})},s,previous,()=>{})
   return {buttons,hooks,s,window,els}
 }
 const first=launch()
 first.hooks.event('error');assert.equal(sent.length,0)
 first.buttons[0].onclick();await first.buttons[1].onclick()
 assert.match(first.els['[role=status]'].textContent,/aceptó/)
 const next=launch(first.s)
 await new Promise(resolve=>setImmediate(resolve))
 next.window.brisaAlerts.sector('2,3',Error('HTTP 404'))
 await new Promise(resolve=>setImmediate(resolve))
 next.buttons[2].onclick();next.hooks.event('error')
 assert.deepEqual(sent,['test','restart','sector'])
 assert.equal(launch(next.s,'?ensayo=breve').hooks,undefined)
})
