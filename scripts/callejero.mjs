// Walk every named frontage in the released web build and the offline HTML.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {trips,tripGroups} from '../src/trips.js'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
const streets=tripGroups.Calles.map(id=>trips.find(t=>t.id===id))
async function tour(touch){
 const mode=touch?'Eco':'Alta',errors=[]
 const page=await browser.newPage({viewport:touch?{width:844,height:390}:{width:1280,height:720},hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
 page.setDefaultTimeout(60000)
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|GL_OUT_OF_MEMORY|CONTEXT_LOST/.test(m.text()))errors.push(m.text().slice(0,200))})
 page.on('request',r=>{if(touch&&r.url().startsWith('http')||r.url().includes('rapier.gz'))errors.push(r.url())})
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 if(touch)await page.context().setOffline(true)
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
 const url=touch?pathToFileURL('Brisa.html'):new URL('index.html',base)
 url.searchParams.set('vista',streets[0].id);url.searchParams.set('fps','')
 const click=selector=>touch?page.tap(selector):page.click(selector)
 const menu=()=>touch?click('#tripKey'):page.keyboard.press('j')
 async function snap(name,hud=false){
   if(shots)await page.screenshot({path:shots+'/'+mode+'-'+name+'.jpg',quality:90,style:hud?'':'#hud,#perf{visibility:hidden}'})
 }
 async function ready(t){
   await page.waitForFunction(({id,name})=>document.querySelector('#load').hidden&&document.querySelector('#menu').hidden&&
     new URLSearchParams(location.search).get('vista')===id&&document.querySelector('#street').textContent===name,t)
   assert.equal(await page.textContent('#gear'),'A pie')
   assert.equal(await page.textContent('#quality'),'Calidad '+mode.toLowerCase())
   assert.deepEqual(errors.slice(0,4),[])
 }
 const search=page.locator('#tripSearch')
 await page.goto(url.href)
 await ready(streets[0])
 await menu()
 assert.equal(await page.locator('#tripFilters [aria-pressed=true]').textContent(),'Calles'+streets.length)
 const choices=()=>page.locator('#stops button:visible').evaluateAll(nodes=>nodes.map(el=>el.dataset.vista))
 assert.deepEqual(await choices(),tripGroups.Calles)
 if(touch)await page.setViewportSize({width:320,height:640})
 await snap('lista',true)
 assert.ok(await page.locator('#pages').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
 await search.fill('sin resultados 876')
 assert.deepEqual(await choices(),[])
 assert.ok(await page.isDisabled('#nextTrip'))
 await search.press('Escape')
 assert.deepEqual(await choices(),tripGroups.Calles)
 await search.fill('mar')
 assert.equal((await choices())[0],'calle-carrer-de-la-mar')
 await search.fill('perez bayer')
 assert.deepEqual(await choices(),['calle-passeig-de-perez-bayer'])
 await snap('busqueda',true)
 if(touch)await click('#nextTrip')
 else await search.press('Enter')
 await ready(streets.find(t=>t.id==='calle-passeig-de-perez-bayer'))
 if(touch)await page.setViewportSize({width:844,height:390})
 await menu()
 assert.equal(await search.inputValue(),'')
 await click('[data-vista="'+streets[0].id+'"]')
 for(const [i,t] of streets.entries()){
   if(i){
     if(touch){await menu();await click('#nextTrip')}
     else await page.keyboard.press('n')
   }
   await ready(t)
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
   assert.match(await page.textContent('#perf'),/\b0 fallos$/)
   await snap(t.id)
   console.log(mode,i+1,t.name)
 }
 if(touch){await menu();await click('#nextTrip')}
 else await page.keyboard.press('n')
 await ready(streets[0])
 assert.deepEqual(errors.slice(0,5),[])
 await page.close()
}
try{
 await tour(false);await tour(true)
}finally{await browser.close()}
