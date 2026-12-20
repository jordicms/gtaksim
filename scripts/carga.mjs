// Hold only the map decoder in this test. Production never waits for a slide.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {scenes} from './loading.mjs'

const web=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const local=pathToFileURL('Brisa.html').href
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
async function inspect(touch,errors=false){
 const page=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1440,height:810},
   hasTouch:touch,isMobile:touch,deviceScaleFactor:1,reducedMotion:touch?'reduce':'no-preference'})
 const requests=[],failures=[]
 page.on('pageerror',e=>failures.push(e.message))
 page.on('request',req=>{if(req.url().startsWith('http'))requests.push(req.url())})
 page.setDefaultTimeout(45000)
 await page.route('**/favicon.ico',r=>r.fulfill({status:204}))
 if(touch)await page.context().setOffline(true)
 if(errors){
   await page.route('**/portada.webp',r=>r.abort())
   await page.route('**/carga-vuelo.webp',r=>r.abort())
 }
 await page.addInitScript(async()=>{
 const read=Response.prototype.json
 const held=new Promise((resolve,reject)=>{
    window.releaseMap=ok=>ok?resolve():reject(new Error('Escenario de prueba'))
 })
 Response.prototype.json=async function(){
   Response.prototype.json=read
   await held
   return read.call(this)
 }
})
 const cover=page.locator('#brisaCover'),card=page.locator('#loadCard')
 const snap=async name=>{
   if(shots)await page.screenshot({path:shots+'/'+name+'.png'})
 }
 const photos=()=>requests.filter(url=>url.includes('/carga-'))
 async function fit(width,height){
   await page.setViewportSize({width,height})
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
   const ids=['#posterFrame','#loadInfo']
   if(await card.isVisible())ids.push('#loadCard')
   const rects=[]
   for(const id of ids){
     const {x,y,width:w,height:h}=await page.locator(id).boundingBox()
     const msg=width+'×'+height+' '+id
     assert.ok(w>80&&x>=-1&&y>=-1&&x+w<=width+1&&y+h<=height+1,msg)
     if(id==='#posterFrame'){
       assert.ok(Math.abs(w/h-(height>=width?3/4:16/9))<.002,msg)
       await page.waitForFunction(w=>document.querySelector('#brisaCover').naturalWidth===w,height>=width?1080:2240)
     }
     for(const r of rects)assert.ok(r.x+r.w<=x+1||r.y+r.h<=y+1||x+w<=r.x+1||y+h<=r.y+1,'Solape '+msg)
     rects.push({x,y,w,h})
   }
 }
 const ready=async()=>{
   await page.evaluate(()=>window.releaseMap(true))
   await page.locator('#load').waitFor({state:'hidden'})
   assert.ok(await page.locator('#load').evaluate(el=>el.hidden&&!el.children.length))
   assert.ok(await page.locator('#gameUI').evaluate(el=>!el.inert))
   assert.ok(await page.locator('#view').isVisible())
 }
 try{
   // Inspect the cover while the large standalone document is still parsing.
   await page.goto(touch?local:web,{waitUntil:'commit'})
   await cover.waitFor()
   await page.waitForFunction(w=>document.querySelector('#brisaCover').naturalWidth===w,errors?224:touch?1080:2240)
   assert.ok(await page.locator('#gameUI').evaluate(el=>el.inert))
   assert.ok(await card.isHidden())
   assert.equal(photos().length,0)
   if(errors){
     await page.waitForFunction(()=>performance.getEntriesByType('resource').some(r=>r.name.endsWith('carga-vuelo.webp')))
     assert.ok(await card.isHidden())
     assert.ok(await cover.isVisible())
     await page.evaluate(()=>window.releaseMap(false))
     await page.locator('#loadAgain').waitFor()
     assert.match(await page.textContent('#loadStatus'),/No se pudo iniciar/)
     await Promise.all([page.waitForNavigation(),page.click('#loadAgain')])
     await ready()
     console.log('La portada ligera y el reintento funcionan sin las imágenes externas.')
   }else{
     await snap(touch?'vertical':'portada')
     for(const size of touch?[[320,568],[844,390],[390,844]]:[[900,590],[1030,660],[1440,810]])await fit(...size)
     await card.waitFor()
     assert.equal(await page.textContent('#loadPlace'),scenes[0][1])
     await page.waitForTimeout(540)
     await snap(touch?'vertical-escena':'escena')
     if(touch){
       assert.equal(await page.locator('#holdSlides').isVisible(),false)
       assert.equal(await page.locator('#loadTrack').evaluate(e=>getComputedStyle(e,'::after').animationName),'none')
       for(const size of [[320,568],[568,320],[667,375],[844,390],[390,844]])await fit(...size)
       await page.waitForTimeout(6000)
       assert.equal(await page.textContent('#loadPlace'),scenes[0][1])
       assert.deepEqual(requests,[])
     }else{
       assert.equal(photos().length,1)
       await page.click('#holdSlides')
       for(const size of [[1920,1080],[1366,768],[1030,660],[1024,768],[768,1024],[1440,810]])await fit(...size)
       await page.waitForTimeout(6000)
       assert.equal(photos().length,1)
       await page.click('#holdSlides')
       await page.waitForFunction(place=>document.querySelector('#loadPlace').textContent===place,scenes[1][1])
       assert.equal(photos().length,2)
       await page.waitForTimeout(550)
       await snap('comercio')
     }
     await ready()
     assert.equal(photos().length,touch?0:2)
     if(touch)assert.deepEqual(requests,[])
     console.log(touch?'Brisa.html autónomo, sin red, sin movimiento y en dos orientaciones.':'Portada, vuelo, pausa, comercio y primer fotograma de la web.')
   }
   assert.deepEqual(failures,[])
 }finally{await page.close()}
}
try{
 await inspect(false)
 await inspect(true)
 await inspect(false,true)
}finally{await browser.close()}
