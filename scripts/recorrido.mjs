// WebGL smoke test for the published game and the offline HTML.
// BRISA_CAPTURAS saves the repeatable coastal views for visual review.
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
const errors=[]
const coast=tripGroups.Costa
const views=coast.slice(coast.indexOf('botavara'),coast.indexOf('jardin-torreon')+1).map(id=>trips.find(t=>t.id===id))
async function check(touch){
 const quality=touch?'Eco':'Alta'
 const page=await browser.newPage({viewport:touch?{width:844,height:390}:{width:1280,height:720},hasTouch:touch,isMobile:touch})
 const cdp=await page.context().newCDPSession(page)
 page.setDefaultTimeout(90000)
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',m=>{
   if(m.type()==='error'||/CONTEXT_LOST|GL_INVALID|GL_OUT_OF_MEMORY/.test(m.text()))errors.push(m.text().slice(0,350))
 })
 let requests=0
 page.on('request',r=>{if(r.url().includes('rapier.gz'))requests++})
 const offline=touch&&!process.env.BRISA_TACTIL_WEB
 if(offline)await page.context().setOffline(true)
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
 const url=offline?pathToFileURL('Brisa.html'):new URL('index.html',base)
 url.searchParams.set('vista',views[0].id)
 await page.goto(url.href)
 await page.locator('#load').waitFor({state:'hidden'})
 assert.ok(await page.locator('#quality').isEnabled())
 assert.equal(await page.locator('#quality').textContent(),'Calidad '+quality.toLowerCase())
 const capture=async (name,clean=false)=>{
   if(!shots)return
   await page.screenshot({path:shots+'/'+quality+'-'+name+'.png',style:clean?'#hud { visibility:hidden }':''})
 }
 const click=selector=>touch?page.tap(selector):page.click(selector)
 async function visit(trip){
   if(!touch)return page.keyboard.press(trip.id==='impactos'?'0':'n')
   await click('#tripKey')
   if(trip.id==='impactos')await click('[data-group="Impactos"]')
   await click('[data-vista="'+trip.id+'"]')
 }
 async function checkControls(){
   const hidden=await page.locator('#lab button:visible,#touch button:visible,#damage:visible').evaluateAll(buttons=>
     buttons.filter(b=>{
       const {left,right,top,bottom}=b.getBoundingClientRect()
       const center=document.elementFromPoint((left+right)/2,(top+bottom)/2)
       return left<0||top<0||right>innerWidth||bottom>innerHeight||!b.contains(center)
     }).map(b=>b.textContent))
   assert.deepEqual(hidden,[],'Controles fuera de pantalla o tapados')
 }
 await click('#tripKey')
 await click('[data-group="Costa"]')
 await click('[data-vista="'+views[0].id+'"]')
 for(const trip of views){
   if(trip!==views[0])await visit(trip)
   await page.waitForFunction(id=>new URLSearchParams(location.search).get('vista')===id,trip.id)
   await page.locator('#toast').waitFor({state:'hidden'})
   await capture(trip.id,true)
   const street=await page.locator('#street').textContent()
   const named=trip.visit!=null||trip.walk&&trip.id!=='playa-bassot'
   assert.equal(street,named?trip.name:'Avinguda de Ferrandis Salvador')
   await checkControls()
   console.log(quality,trip.id,street)
 }
 assert.equal(requests,0)
 await visit(trips[9])
 await click('#trafico')
 // The previous trial can already say Rapier. Wait for the first HUD
 // update of this mode before inspecting button positions.
 await page.waitForFunction(()=>document.querySelector('#trafico').getAttribute('aria-pressed')==='true'&&
   document.querySelector('#motor').textContent==='Rapier')
 assert.ok(await page.locator('#cases').isVisible())
 assert.ok(await page.locator('#swapMotor').isHidden())
 assert.equal(requests,offline?0:1)
 await checkControls()
 if(touch){
   const {x,y,width,height}=await page.locator('[data-key="up"]').boundingBox()
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x+width/2,y:y+height/2}]})
   await page.waitForFunction(()=>Number(document.querySelector('#km').textContent)>10)
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 }else{
   await page.keyboard.down('w')
   await page.waitForFunction(()=>Number(document.querySelector('#km').textContent)>10)
   await page.keyboard.up('w')
 }
 await visit(trips[9])
 await click('#doble')
 await click('#runTrial')
 await page.getByText('Reiniciar',{exact:true}).waitFor()
 await page.getByText('Ensayo',{exact:true}).waitFor()
 console.log(quality,await page.locator('#measure').textContent())
 assert.match(await page.locator('#compare').textContent(),/3 piezas/)
 await capture('doble')
 if(touch){
   await page.setViewportSize({width:320,height:640})
   await capture('vertical')
   await checkControls()
   assert.match(await page.locator('#damage').textContent(),/% · Reparar$/)
   await click('#damage')
   await page.locator('#lab').waitFor({state:'hidden'})
   assert.equal(await page.locator('#damage').textContent(),'')
   await visit(trips[9])
 }
 await click('#tramo')
 if(touch)await click('#runTrial')
 await page.getByText('Reiniciar',{exact:true}).waitFor()
 await page.getByText('Ensayo',{exact:true}).waitFor()
 assert.match(await page.locator('#measure').textContent(),/Entradas 1 · Salidas 1/)
 if(touch){
   await checkControls()
   await click('#pause')
   await click('[data-tab="settings"]')
   await click('#reset')
 }else await page.keyboard.press('r')
 await page.locator('#lab').waitFor({state:'hidden'})
 assert.equal(await page.locator('#damage').textContent(),'')
 await page.close()
}
try{
 await check(false)
 await check(true)
 assert.deepEqual(errors,[])
}finally{
 if(errors.length)console.error(errors)
 await browser.close()
}
