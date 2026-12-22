// Comprueba la llegada en el navegador: relevo, salto, alternativas y copias
// sin conexión. Se puede pedir un solo caso:
//   node scripts/llegada-pagina.mjs [normal|tecla|pronto|toque|directo|sindatos|error|copia|sinred]
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {browse} from './bici-pagina.mjs'
import {serve} from './llegada-red.mjs'

const wanted=process.argv[2],shots=process.env.BRISA_CAPTURAS
const mark=(page,name)=>page.evaluate(n=>performance.getEntriesByName(n)[0]?.startTime,name)
const flying=page=>page.waitForFunction(()=>document.querySelector('#load.vuelo'),null,{timeout:30000,polling:50})
const playable=page=>page.waitForFunction(()=>!document.getElementById('gameUI').inert,null,{timeout:90000,polling:50})
const street=page=>page.waitForFunction(()=>document.getElementById('load').hidden&&!document.querySelector('#hud.llegando'),null,{timeout:30000,polling:50})
async function rides(page){
 await page.keyboard.down('w');await page.waitForFunction(()=>parseInt(document.getElementById('speed').textContent.replace(/^\D+/,''),10)>6,null,{timeout:15000});await page.keyboard.up('w')
}
const desktop={viewport:{width:1280,height:720}}
const phone=(width,height)=>({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:2})
const cases={
 async normal({open}){
   const page=await open('?llegada=1',desktop)
   await flying(page);await playable(page);await street(page)
   const [air,ready,down]=[await mark(page,'brisa-llegada'),await mark(page,'brisa-jugable'),await mark(page,'brisa-suelo')]
   assert.ok(air<ready&&ready<down,'Orden de la llegada');assert.ok(down-ready<9000,'La bajada dura '+(down-ready))
   await rides(page)
   return `aire ${Math.round(air)} ms, jugable ${Math.round(ready)}, calle ${Math.round(down)}`
 },
 async tecla({open}){
   const page=await open('?llegada=1',desktop)
   await flying(page);await playable(page)
   await page.keyboard.down('w');await street(page)
   const wait=await mark(page,'brisa-suelo')-await mark(page,'brisa-jugable')
   await page.waitForFunction(()=>parseInt(document.getElementById('speed').textContent.replace(/^\D+/,''),10)>6,null,{timeout:15000})
   assert.ok(wait<4000,'Tarda en saltar '+wait)
   return `salta y pedalea ${Math.round(wait)} ms después de poder jugar`
 },
 async pronto({open}){
   const page=await open('?llegada=1',desktop)
   await flying(page);await page.keyboard.press('x');await playable(page);await street(page)
   assert.equal(await mark(page,'brisa-jugable'),undefined,'Sin bajada')
   await rides(page)
 },
 async toque({open}){
   for(const [w,h] of [[390,844],[844,390]]){
     const page=await open('?llegada=1',phone(w,h))
     await flying(page)
     const box=await page.evaluate(()=>{const c=document.getElementById('loadFlight').getBoundingClientRect(),i=document.getElementById('loadInfo').getBoundingClientRect();return [c.width,c.height,i.left,i.right,i.bottom]})
     assert.deepEqual(box.slice(0,2),[w,h]);assert.ok(box[2]>=0&&box[3]<=w&&box[4]<=h,'Rótulo fuera '+box)
     await playable(page);await page.touchscreen.tap(w*.7,h*.6);await street(page)
     await page.waitForFunction(()=>/^\D*0+\D/.test(document.getElementById('speed').textContent),null,{timeout:8000})
     if(shots)await page.screenshot({path:`${shots}/toque-${w}.jpg`,type:'jpeg',quality:80})
     await page.context().close()
   }
 },
 async directo({open}){
   for(const [query,options] of [['?vista=la-corte&llegada=1',desktop],['?mision=maleta&llegada=1',desktop],['?ruta=costa&llegada=1',desktop],['?llegada=1',{...desktop,reducedMotion:'reduce'}],['',desktop],['?llegada=0',desktop]]){
     const page=await open(query,options)
     await page.waitForFunction(()=>window.brisaLoading,null,{timeout:30000,polling:50});await page.waitForTimeout(700)
     assert.equal(await page.evaluate(()=>!!document.getElementById('loadFlight')),false,query)
     await page.context().close()
   }
 },
 async sindatos({open}){
   const page=await open('?llegada=1',desktop,['llegada.gz'])
   await playable(page);await street(page)
   assert.equal(await mark(page,'brisa-llegada'),undefined);await rides(page)
 },
 async error({open}){
   const page=await open('?llegada=1',desktop)
   await flying(page);await page.evaluate(()=>brisaLoading.fail('No se ha podido cargar'))
   const got=await page.evaluate(()=>({failed:document.getElementById('load').className,canvas:!!document.getElementById('loadFlight'),text:document.getElementById('load').innerText}))
   assert.ok(got.failed.includes('failed')&&!got.failed.includes('vuelo'));assert.equal(got.canvas,false);assert.match(got.text,/Volver a intentar/i)
   if(shots)await page.screenshot({path:shots+'/error.jpg',type:'jpeg',quality:80})
 },
 async copia({browser}){
   const context=await browser.newContext({...desktop,offline:true}),page=await context.newPage()
   await page.goto(pathToFileURL(resolve('Brisa.html')).href+'?llegada=1',{waitUntil:'commit'})
   await flying(page);await playable(page);await street(page);await rides(page)
   return 'aire '+Math.round(await mark(page,'brisa-llegada'))+' ms'
 },
 async sinred({open}){
   const page=await open('?llegada=1',{...desktop,serviceWorkers:'allow'})
   await playable(page)
   await page.waitForFunction(async()=>(await Promise.all((await caches.keys()).map(async k=>(await (await caches.open(k)).keys()).map(r=>r.url)))).flat().some(u=>u.endsWith('llegada.gz')),null,{timeout:40000,polling:500})
   await page.context().setOffline(true);await page.reload({waitUntil:'commit'})
   await flying(page);await playable(page);await street(page);await rides(page)
 }
}
let bad=0
for(const [name,run] of Object.entries(cases)){
 if(wanted&&wanted!==name)continue
 const browser=await browse(),servers=[],errors=[]
 const open=async(query,options,missing)=>{
   const server=await serve('web',missing);servers.push(server)
   const page=await (await browser.newContext({serviceWorkers:'block',...options})).newPage()
   page.on('pageerror',e=>errors.push(e.message))
   await page.goto(server.url+query,{waitUntil:'commit'});return page
 }
 try{const note=await run({open,browser});assert.deepEqual(errors,[]);console.log(name+': bien',note||'')}
 catch(e){bad++;console.log(name+': FALLO',e.message)}
 finally{await browser.close();servers.forEach(s=>s.close())}
}
process.exitCode=bad?1:0
