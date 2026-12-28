import test from 'node:test'
import assert from 'node:assert/strict'
import {endpoint,interruption,payload,transport} from '../src/mobileAlerts.js'
import {readFileSync} from 'node:fs'
import {vigila,etapas} from '../src/avisos.js'
import {alDia,decide,texto} from '../src/version.js'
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
test('Dice la clase del fallo y si es de memoria, sin el texto',()=>{
 const p=payload('unhandledrejection',{...session,etapa:'ciudad',version:'5021181d'},'id',10000,{reason:RangeError('Array buffer allocation failed en secret')})
 assert.equal(p.extra.clase,'RangeError');assert.equal(p.extra.memoria,true);assert.equal(p.tags.etapa,'ciudad')
 assert.equal(p.release,'brisa@5021181d');assert.ok(!JSON.stringify(p).includes('secret'))
 for(const e of etapas)assert.equal(payload('restart',{...session,etapa:e},'id',10000,{}).tags.etapa,e)
 assert.equal(payload('restart',{...session,etapa:'otra'},'id',10000,{}).tags.etapa,undefined)
})
test('Los avisos van activos en la web, callan en local y en las pruebas, cuentan los cierres seguidos y se apagan',async()=>{
 const local=storage(),sesion=storage(),enviado=[],guardados={},relojes=[]
 const abre=({nav='reload',protocol='https:',search='',webdriver=false}={})=>{
   const oye={}
   const poner={location:{protocol,search},navigator:{userAgent:'iPhone Version/18.1',webdriver},localStorage:local,sessionStorage:sesion,
     document:{hidden:false,addEventListener:(k,f)=>oye[k]=f},window:{},matchMedia:()=>({matches:false}),
     addEventListener:(k,f)=>oye[k]=f,setInterval:f=>relojes.push(f),
     performance:{getEntriesByType:()=>[{type:nav}]},fetch:async(url,o)=>{enviado.push(JSON.parse(o.body.split('\n')[2]));return new Response('{}')}}
   for(const k in poner){if(!(k in guardados))guardados[k]=Object.getOwnPropertyDescriptor(globalThis,k);Object.defineProperty(globalThis,k,{value:poner[k],configurable:true,writable:true})}
   return {a:vigila('5021181d'),oye}
 }
 const espera=()=>new Promise(r=>setTimeout(r,5))
 try{
   for(const o of [{protocol:'http:'},{protocol:'file:'},{search:'?ensayo=breve'},{webdriver:true}])assert.equal(abre(o).a,undefined)
   const uno=abre({nav:'navigate'}).a
   assert.equal(uno.activos,true);uno.etapa('ciudad')
   abre().a.etapa('ciudad');await espera()
   assert.equal(enviado.length,1);assert.equal(enviado[0].tags.tipo,'restart');assert.equal(enviado[0].tags.etapa,'ciudad');assert.equal(enviado[0].extra.seguidas,1)
   // El segundo cierre seguido no repite el aviso, pero queda contado.
   const tres=abre();await espera()
   assert.equal(enviado.length,1);assert.equal(JSON.parse(local.getItem('brisa-avisos-1')).seguidas,2)
   tres.oye.error({error:TypeError('x'),lineno:1,colno:2});await espera()
   assert.equal(enviado[1].extra.clase,'TypeError')
   // Cerrar bien no es un fallo.
   tres.oye.pagehide({persisted:false});assert.equal(abre().oye.pagehide&&JSON.parse(local.getItem('brisa-avisos-1')).seguidas,0)
   const {a,oye}=abre();assert.equal(a.cambia(),false)
   oye.unhandledrejection({reason:Error('x')});await espera();const n=enviado.length
   assert.equal(abre().a.activos,false);await espera();assert.equal(enviado.length,n)
 }finally{for(const k in guardados)guardados[k]?Object.defineProperty(globalThis,k,guardados[k]):delete globalThis[k]}
})
test('Con una versión anterior se recarga una sola vez al abrir; después solo se avisa',async()=>{
 assert.match(texto({id:'5021181d',fecha:'2026-12-28T06:50:00+01:00'}),/^Versión .*28.* · 5021181d$/)
 const caso={mia:'aaaaaaaa',ultima:'bbbbbbbb',intentada:null,desde:900}
 assert.equal(decide(caso),'recarga')
 assert.equal(decide({...caso,intentada:'bbbbbbbb'}),'avisa')
 assert.equal(decide({...caso,desde:60000}),'avisa')
 for(const ultima of ['aaaaaaaa',undefined,'<b>'])assert.equal(decide({...caso,ultima}),'al día')
 const sitio=storage();let recargas=0
 const abre=(guarda=()=>sitio,pide=async()=>new Response('{"id":"bbbbbbbb"}'))=>alDia({id:'aaaaaaaa'},{guarda,pide,pagina:{reload:()=>recargas++},reloj:()=>900})
 await abre();await abre();assert.equal(recargas,1)
 await abre(()=>{throw Error('sin almacén')});await abre(()=>storage(),async()=>{throw Error('sin red')});assert.equal(recargas,1)
})
test('El guardado en el teléfono cambia con cada versión y confirma la página con la red',()=>{
 const sw=readFileSync('src/sw.js','utf8'),build=readFileSync('scripts/build.mjs','utf8')
 assert.ok(sw.includes("const VERSION='BRISA_VERSION'")&&build.includes("replace('BRISA_VERSION',version.id)"))
 assert.ok(sw.includes("{cache:'no-cache'}"))
 for(const f of ['scripts/pages.mjs','scripts/serve.mjs'])assert.ok(readFileSync(f,'utf8').includes('version.json'),f)
})
