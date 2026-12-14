// Exercise the web build with the keyboard and the self-contained HTML
// offline with touch. Optional BRISA_CAPTURAS keeps a view at each stop.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {arch,cpus} from 'node:os'
import assert from 'node:assert/strict'
import {trips,tripGroups} from '../src/trips.js'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
console.log(arch(),cpus()[0]?.model,'Chrome',browser.version())
const errors=[]
async function check(touch){
 const quality=touch?'Eco':'Alta',viewport=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
 const cdp=await page.context().newCDPSession(page)
 page.setDefaultTimeout(90000)
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',m=>{
   if(m.type()==='error'||/CONTEXT_LOST|GL_INVALID|GL_OUT_OF_MEMORY|GLSL.*ERROR/.test(m.text()))errors.push(m.text().slice(0,350))
 })
 let zones=0
 page.on('request',r=>{
   if(/\/zones\//.test(r.url()))zones++
   if(/rapier\.gz/.test(r.url())||touch&&/^https?:/.test(r.url()))errors.push(r.url())
 })
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 if(touch)await page.context().setOffline(true)
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
 const url=touch?pathToFileURL('Brisa.html'):new URL('index.html',base)
 url.searchParams.set('vista','centro');url.searchParams.set('fps','')
 const click=selector=>touch?page.tap(selector):page.click(selector)
 const openMenu=()=>touch?click('#tripKey'):page.keyboard.press('j')
 const snap=async (name,clean=true)=>{
   if(shots)await page.screenshot({path:shots+'/'+quality+'-'+name+'.jpg',quality:92,style:'#perf'+(clean?',#hud':'')+'{visibility:hidden}'})
 }
 const frames=n=>page.evaluate(n=>new Promise(resolve=>{
   let last=0
   const samples=[]
   function frame(t){
     if(last)samples.push(t-last)
     last=t
     if(samples.length<n)requestAnimationFrame(frame)
     else resolve(samples)
   }
   requestAnimationFrame(frame)
 }),n)
 async function memory(){
   await cdp.send('HeapProfiler.collectGarbage')
   const {usedSize,backingStorageSize}=await cdp.send('Runtime.getHeapUsage')
   return {heapMiB:+(usedSize/1048576).toFixed(2),buffersMiB:+(backingStorageSize/1048576).toFixed(2)}
 }
 const measured=new Set()
 async function ready(id,suffix=''){
   const trip=trips.find(t=>t.id===id)
   await page.waitForFunction(id=>document.querySelector('#load')?.hidden&&document.querySelector('#menu').hidden&&
     new URLSearchParams(location.search).get('vista')===id,id)
   await frames(10)
   // Ignore the previous location's meter. Require a fresh settled report.
   await page.evaluate(()=>{
     const meter=document.querySelector('#perf')
     window.settled=false
     const observer=new MutationObserver(()=>{
       if(/\b0 pendientes/.test(meter.textContent)){
         observer.disconnect();window.settled=true
       }
     })
     observer.observe(meter,{childList:true})
   })
   await page.waitForFunction(()=>window.settled)
   assert.ok(await page.locator('#perf').isVisible())
   const status=await page.locator('#perf').textContent()
   assert.match(status,/Worker · KTX2/)
   assert.match(status,/\b0 fallos$/)
   assert.equal(await page.locator('#gear').textContent(),trip.walk||trip.visit!=null?'A pie':'Punto muerto',id)
   const name=await page.locator('#street').textContent()
   if(trip.walk)assert.equal(name,['orilla','amanecer'].includes(id)?'Platja d’Heliòpolis':trip.name)
   if(id==='bartolo')assert.equal(name,'Cim del Bartolo')
   assert.ok(await page.locator('#quality').isEnabled())
   assert.equal(await page.locator('#quality').textContent(),'Calidad '+quality.toLowerCase())
   console.log(quality,id,name,status)
   assert.deepEqual(errors.slice(0,5),[])
   if(['centro','horquilla','amanecer','centro-noche'].includes(id)&&!measured.has(id)){
     measured.add(id)
     const times=await frames(120)
     times.sort((a,b)=>a-b)
     const q=p=>+times[Math.floor(times.length*p)].toFixed(2)
     console.log('Muestra',quality,id,JSON.stringify({medianMs:q(.5),p95Ms:q(.95),...await memory()}))
   }
   await snap(id+suffix)
 }
 async function filter(group){
   await openMenu()
   await page.locator('#perf').waitFor({state:'hidden'})
   await click('#tripFilters [data-group="'+group+'"]')
   const ids=await page.locator('#stops [data-vista]:visible').evaluateAll(list=>list.map(b=>b.dataset.vista))
   assert.deepEqual(ids,tripGroups[group])
   assert.equal(await page.locator('#tripFilters [aria-pressed=true]').getAttribute('data-group'),group)
   assert.ok(await page.locator('#pages').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
 }
 const choose=id=>click('#stops [data-vista="'+id+'"]')
 await page.goto(url.href)
 await ready('centro')
 for(const group of ['Centro','Montaña','Luz']){
   await filter(group)
   await snap('menu-'+group,false)
   for(const [i,id] of tripGroups[group].entries()){
     if(!i)await choose(id)
     else if(touch){
       await openMenu()
       assert.equal(await page.locator('#stops [aria-current=location]').getAttribute('data-vista'),tripGroups[group][i-1])
       await click('#nextTrip')
     }else await page.keyboard.press('n')
     if(group!=='Centro'||i)await ready(id)
     else await frames(10)
     if(['centro','plaza','teatre','ajuntament','moll','la-pau','horquilla','cima','amanecer','atardecer','centro-noche'].includes(id)){
       const onFoot=!!trips.find(t=>t.id===id).walk
       for(let j=1;j<=(onFoot?3:4);j++){
         if(touch)await click('#cam')
         else await page.keyboard.press('c')
         await frames(6)
         if(j<(onFoot?3:4))await snap(id+'-cam'+j)
       }
     }
   }
 }
 if(touch){
   await page.setViewportSize({width:320,height:640})
   await filter('Montaña');await snap('vertical',false)
   await choose('cima');await ready('cima','-vertical')
   await page.setViewportSize(viewport)
 }else{
   await page.keyboard.press('n');await ready('amanecer')
   await page.keyboard.press('b');await ready('centro-noche')
   await page.keyboard.press('2');await ready('desert')
   await openMenu()
   assert.equal(await page.locator('#tripFilters [aria-pressed=true]').getAttribute('data-group'),'Todos')
   await page.keyboard.press('j')
 }
 await filter('Todos')
 await choose('centro');await ready('centro')
 console.log('Vuelta',quality,JSON.stringify(await memory()))
 for(const value of ['09:00','18:00','23:59']){
   await click('#clock');await page.fill('#hour',value);await click('#apply')
   await frames(12)
   const stamp=await page.locator('#time').textContent()
   const [hours,minutes]=stamp.split(':').map(Number),[h,m]=value.split(':').map(Number)
   assert.ok((60*(hours-h)+minutes-m+1440)%1440<6,stamp+' tras fijar '+value)
   await snap('hora-'+value.replace(':',''))
 }
 for(const level of touch?['alta','eco']:['eco','alta']){
   await click('#pause');await click('[data-tab="settings"]');await click('#quality')
   assert.equal(await page.locator('#quality').textContent(),'Calidad '+level)
   await click('#resume');await frames(18)
 }
 url.searchParams.set('vista','cima');url.hash='terrazas'
 await page.goto(url.href)
 await ready('cima','-terrazas')
 assert.equal(await page.locator('#edition').textContent(),'Ver Ferrandis residencial')
 assert.ok(touch?zones===0:zones>0)
 console.log(quality,zones,'solicitudes de sectores')
 await page.close()
}
try{
 await check(false)
 await check(true)
 assert.deepEqual(errors.slice(0,5),[])
}finally{
 if(errors.length)console.error(errors.slice(0,6))
 await browser.close()
}
