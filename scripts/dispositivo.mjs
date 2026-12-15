// Browser test for the on-device comparison. Frame times use the real
// clock. --breve covers the controls and interruptions without timing laps.
import {chromium} from 'playwright-core'
import {mkdir,readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const flag=k=>process.argv.includes('--'+k)
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu'],timeout:60000})
async function run(touch,flat=false){
 const name=flat?'Cenital':touch?'Eco':'Alta',offline=touch&&!process.env.BRISA_TACTIL_WEB
 const normal=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport:normal,isMobile:touch,hasTouch:touch,deviceScaleFactor:touch?2:1,acceptDownloads:true})
 page.setDefaultTimeout(45000)
 const hit=id=>touch?page.tap(id):page.click(id)
 const visible=id=>page.waitForSelector(id)
 const url=offline?pathToFileURL('Brisa.html'):new URL('index.html',base)
 const errors=[],bad=!touch
 let requests=0
 const snap=async label=>{
   if(shots)await page.screenshot({path:shots+'/'+name+'-'+label+'.jpg',quality:92,scale:'css'})
 }
 const wait=async (id,term)=>page.waitForFunction(([selector,t])=>{
   const el=document.querySelector(selector);return el?.getClientRects().length&&el.textContent.includes(t)
 },[id,term])
 const shape=async (w,h,key)=>{
   await page.setViewportSize({width:w,height:h})
   await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[w,h])
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
   // A tap on Download leaves the button at :active (scale .97)
   // for a few frames on a touch screen. Check the resting hit areas.
   await page.waitForFunction(()=>!document.querySelector('#device button:active'))
   const valid=await page.evaluate(()=>{
     const host=document.querySelector('#testWindow')
     const r=host.getBoundingClientRect()
     const buttons=[...host.querySelectorAll('button')].filter(b=>b.getClientRects().length)
     return r.top>=0&&r.left>=0&&r.bottom<=innerHeight+.5&&r.right<=innerWidth+.5&&
       host.scrollWidth===host.clientWidth&&host.scrollHeight<=host.clientHeight+1&&buttons.every(b=>b.getBoundingClientRect().height>=43.9&&b.clientWidth>=b.scrollWidth)
   })
   assert.ok(valid,key+' no cabe en '+w+' × '+h)
   await snap(key+'-'+w)
 }
 page.on('pageerror',err=>errors.push(String(err)))
 page.on('request',req=>{
   if(offline&&/^https?:/.test(req.url())||req.method()!=='GET')errors.push(req.url().slice(0,120))
   if(req.url().includes('rapier.gz'))requests++
 })
 page.on('console',m=>{
   const value=m.text()
   if(m.type()==='error'&&!(bad&&value.includes('503'))||/GL_INVALID|CONTEXT_LOST|WebGL.*ERROR/.test(value))errors.push(value.slice(-210))
 })
 page.on('response',r=>{if(r.status()>=400&&!(bad&&r.status()===503&&r.url().includes('rapier.gz')))errors.push([r.status(),r.url().slice(0,120)])})
 if(flat)await page.addInitScript(()=>{
   const original=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(type,...args){
     return type==='webgl2'?null:original.call(this,type,...args)
   }
 })
 await page.route('**/favicon.ico',r=>r.fulfill({status:204}))
 if(offline)await page.context().setOffline(true)
 if(bad)await page.route('**/rapier.gz*',r=>r.fulfill({status:503,body:'sin red'}),{times:1})
 url.searchParams.set('coche','pinar')
 url.searchParams.set('vista','paso-torreon')
 try{
   if(touch)url.searchParams.set('medir','trafico')
   await page.goto(url.href)
   await page.waitForSelector('#load',{state:'hidden',timeout:90000})
   if(!touch){
     await page.keyboard.press('Escape')
     await hit('[data-tab=settings]')
     await hit('#toDevice')
   }
   await visible('#testStart')
   assert.equal(new URL(page.url()).searchParams.get('medir'),'trafico')
   assert.equal(requests,0)
   if(touch&&!flat){
     await wait('#testResolution','1012 × 468 px')
     assert.ok(await page.locator('#testResolution').isVisible())
   }
   if(touch)for(const [w,h] of [[320,568],[390,844],[568,320],[844,390]])await shape(w,h,'inicio')
   else await shape(normal.width,normal.height,'inicio')
   if(flat)assert.ok(await page.locator('#testQuality').isHidden())
   else{
     await wait('#testQuality',name)
     await hit('#testQuality');await wait('#testQuality',touch?'Alta':'Eco')
     await hit('#testQuality');await wait('#testQuality',name)
   }
   if(bad){
     await hit('#testStart');await wait('#deviceMessage','No se pudo cargar')
     assert.ok(await page.locator('#testSave').isHidden())
   }
   await hit('#testStart');await wait('#testStatus','Clásico')
   await hit('#testStop');await wait('#deviceMessage','cancelada')
   await hit('#testStart');await wait('#testStatus','Clásico')
   await page.setViewportSize({width:normal.width-40,height:normal.height})
   await wait('#deviceMessage','tamaño')
   await page.setViewportSize(normal)
   assert.ok(await page.locator('#testSave').isHidden())
   console.log(name,'inicio, calidad, reintento, cancelación y redimensionado')
   if(!flag('breve')){
     const count=flag('repetir')?2:1
     for(let round=0;round<count;round++){
       const first=round?'Rapier':'Clásico',second=round?'Clásico':'Rapier'
       await hit('#testStart')
       await wait('#testStatus',first+' ·')
       await snap('pasada-'+round)
       await page.waitForFunction(()=>!document.querySelector('#testForm').hidden,null,{timeout:210000})
       const notice=await page.textContent('#deviceMessage')
       assert.equal(notice,'')
       await visible('#testSave')
       const [download]=await Promise.all([page.waitForEvent('download'),hit('#testSave')])
       assert.equal(download.suggestedFilename(),'Brisa-Trafico-'+name+'.json')
       if(shots)await download.saveAs(shots+'/'+name+'-prueba-'+round+'.json')
       const report=JSON.parse(await readFile(await download.path(),'utf8'))
       assert.equal(report.quality,name)
       assert.equal(report.width,normal.width)
       assert.equal(report.height,normal.height)
       assert.equal(report.car,'gt')
       assert.equal(report.clarity,touch&&!flat?'auto':null)
       assert.deepEqual(report.canvas,flat?[844,390]:touch?[1012,468]:[1280,720])
       assert.deepEqual(report.laps.map(l=>l.engine),[first,second])
       for(const entry of report.laps){
         assert.equal(entry.simulationSeconds,28.25)
         assert.equal(entry.samples,57)
         assert.ok(entry.frames>50&&entry.fps>0&&entry.p95Ms>0)
         assert.ok(entry.seconds>=27.9&&entry.p99Ms>=entry.p95Ms)
         assert.equal(entry.end.failed,0)
         if(entry.engine==='Rapier'){
           assert.equal(entry.rapier.hits,0)
           assert.ok(entry.rapier.steps>800)
         }else assert.equal(entry.rapier,null)
         console.log(name,round,entry.engine,entry.fps,'FPS',entry.p95Ms,'ms p95',entry.over50Ms,'>50 ms')
       }
     }
     if(touch)for(const [w,h] of [[320,568],[390,844],[568,320],[844,390]]){
       await shape(w,h,'final')
       if(!flat){
         await wait('#deviceTitle','1012 × 468 px')
         assert.ok(await page.locator('#testResolution').isHidden())
         if(w===320){
           await hit('#testSummary summary')
           await wait('#testResolution','Si repites ahora')
           await wait('#testResolution','384 × 681 px')
           await hit('#testSummary summary')
         }
       }
     }
     else await shape(normal.width,normal.height,'final')
     await hit('#testStart');await visible('#testStop')
     await page.keyboard.press('Escape')
     await wait('#deviceMessage','último informe')
     await visible('#testSave')
   }
   assert.equal(requests,bad?2:offline?0:1)
   await hit('#testExit')
   await visible('#hud')
   assert.equal(new URL(page.url()).searchParams.has('medir'),false)
   assert.equal(new URL(page.url()).searchParams.get('coche'),'pinar')
   assert.equal(new URL(page.url()).searchParams.get('vista'),'paso-torreon')
   assert.deepEqual(errors,[])
 }catch(err){
   console.error(errors)
   await snap('error')
   throw err
 }finally{await page.close()}
}
try{
 console.log('Chrome',browser.version())
 const all=!['alta','eco','cenital'].some(flag)
 if(all||flag('alta'))await run(false)
 if(all||flag('eco'))await run(true)
 if(all||flag('cenital'))await run(true,true)
}finally{await browser.close()}
