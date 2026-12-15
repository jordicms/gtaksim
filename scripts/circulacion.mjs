// Requires Chrome and a local build. The same traffic event runs on the
// published version, the local server and the standalone file with no network.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu'],timeout:60000})
async function run(touch){
 const name=touch?'Eco':'Alta',offline=touch&&!process.env.BRISA_TACTIL_WEB
 const url=offline?pathToFileURL('Brisa.html'):new URL('index.html',base)
 url.searchParams.set('suceso','averia')
 url.searchParams.set('coche','gt')
 url.searchParams.set('fisica','rapier')
 const viewport=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport,isMobile:touch,hasTouch:touch,deviceScaleFactor:1})
 page.setDefaultTimeout(45000)
 const cdp=await page.context().newCDPSession(page)
 const errors=[]
 let requests=0
 await page.route('**/favicon.ico',r=>r.fulfill({status:204}))
 if(offline)await page.context().setOffline(true)
 page.on('pageerror',err=>errors.push(String(err)))
 page.on('response',resp=>{
   if(resp.status()>=400)errors.push([resp.status(),resp.url()])
 })
 page.on('request',r=>{
   if(r.url().includes('rapier.gz'))requests++
   if(offline&&/^https?:/.test(r.url()))errors.push(r.url())
 })
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|WebGL.*ERROR/.test(m.text()))errors.push(m.text().slice(-270))})
 const photo=async(file,clean=false)=>{
   if(shots)await page.screenshot({path:shots+'/'+name+'-'+file+'.jpg',quality:92,style:clean?'#hud{visibility:hidden!important}':''})
 }
 const text=id=>page.locator('#'+id).textContent()
 const click=selector=>touch?page.tap(selector):page.click(selector)
 const action=(key,button)=>touch?click(button):page.keyboard.press(key)
 const step=ms=>page.clock.fastForward(ms)
 async function advance(count){
   for(let i=0;i<count;i++)await step(100)
 }
 async function held(key,label,n){
   if(touch){
     const {x,y,width,height}=await page.locator('[data-key='+label+']').boundingBox()
     const finger={x:x+width/2,y:y+height/2,id:1}
     await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[finger]})
   }else await page.keyboard.down(key)
   await advance(n)
   if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   else await page.keyboard.up(key)
 }
 const settings=async()=>{
   await action('Escape','#pause')
   await click('[data-tab=settings]')
   await page.locator('#contacts').scrollIntoViewIfNeeded()
 }
 const freeze=async()=>{
   const date=await page.evaluate(()=>Date.now())
   await page.clock.pauseAt(new Date(date+60000))
   await advance(2)
 }
 try{
   await page.clock.install()
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:85000})
   await page.waitForFunction(()=>document.querySelector('#load')?.hidden||document.querySelector('#load span')?.textContent.startsWith('No se pudo'),null,{timeout:85000})
   assert.ok(await page.locator('#load').isHidden(),await page.locator('#load').textContent())
   await page.waitForSelector('#view')
   await freeze()
   assert.equal(await text('jobNo'),'Paseo · Rapier')
   assert.equal(requests,offline?0:1)
   await advance(33)
   assert.match(await text('task'),/averiado/)
   await photo('ceder')
   // A second oncoming car can extend the wait by five seconds. Check
   // both transitions within a bounded interval, irrespective of the queue.
   let start=-1,end=-1,alongside=false
   for(let i=0;i<180;i++){
     await step(100)
     const changing=(await text('task')).includes('vuelva al carril')
     if(start<0&&changing)start=i
     if(changing&&!alongside&&i-start>=18){await photo('desvio');alongside=true}
     if(!changing&&start>=0){end=i;break}
   }
   assert.ok(start>=0&&alongside&&end>start,'El compacto debe señalizar, rebasar y volver al carril')
   console.log(name,'desvío de',start,'a',end,'décimas tras la espera inicial')
   await advance(10)
   assert.match(await text('task'),/averiado/)
   assert.equal(await text('damage'),'')
   await held('w','up',17)
   await held('Space','brake',13)
   await advance(2)
   assert.equal(await text('km'),'000')
   assert.match(await text('speak'),/Avisar al taller/)
   assert.ok(await page.locator('#speak').isVisible())
   await photo('asistencia')
   await action('q','#speak');await advance(3)
   assert.match(await text('task'),/Taller avisado/)
   assert.ok(await page.locator('#speak').isHidden())
   await photo('taller')
   await page.clock.resume()
   await settings()
   assert.match(await text('solver'),/0 impactos/)
   await photo('ajustes')
   await click('#contacts')
   await page.waitForFunction(()=>!location.search.includes('fisica=rapier'))
   assert.equal(await text('solver'),'Contactos clásicos')
   await click('#contacts')
   await page.waitForFunction(()=>location.search.includes('fisica=rapier'))
   assert.equal(requests,offline?0:1)
   await click('#resume')
   await action('t','#clock')
   await click('#breakdown')
   await freeze()
   await advance(146)
   await held('w','up',28)
   await held('Space','brake',12)
   await advance(2)
   assert.match(await text('damage'),/%/)
   await photo('impacto')
   await page.clock.resume()
   await settings()
   const result=await text('solver')
   assert.match(result,/[1-9]\d* impacto/)
   await click('#reset')
   await page.waitForFunction(()=>document.querySelector('#damage').textContent==='')
   assert.equal(await text('jobNo'),'Paseo · Rapier')
   await action('t','#clock')
   await click('#diversion')
   await page.waitForFunction(()=>location.search.includes('suceso=desvio')&&document.querySelector('#lap').textContent.includes('Desvío'))
   await freeze()
   assert.match(await text('task'),/Santa Rita/)
   assert.match(await text('lap'),/\+30 m/)
   assert.equal(await text('meters'),'183 m')
   await photo('santa-rita')
   await advance(26)
   await photo('desvio-santa-agueda')
   await advance(202)
   assert.equal(await text('damage'),'')
   assert.match(await text('task'),/Santa Rita/)
   await page.clock.resume()
   await settings()
   await click('#reset')
   await page.waitForFunction(()=>document.querySelector('#lap').hidden&&document.querySelector('#meters').textContent==='153 m')
   assert.match(await text('task'),/ruta amarilla/)
   await photo('despejado')
   assert.deepEqual(errors,[])
   console.log(name,offline?'archivo sin red':base,'· prioridad, desvío, taller, cambio de motor, impacto y rescate ·',result,'· descargas Rapier',requests)
 }catch(error){
   console.log(name,errors,await page.evaluate(()=>['jobNo','task','km','damage','speak','toast','solver'].map(id=>document.getElementById(id)?.textContent)))
   await photo('fallo')
   throw error
 }finally{await page.close()}
}

async function fallback(){
 const page=await browser.newPage()
 await page.route('**/favicon.ico',r=>r.fulfill({status:204}))
 let attempts=0
 await page.route('**/rapier.gz*',r=>{attempts++;return r.fulfill({status:503})})
 try{
   await page.goto(new URL('index.html?vista=centro',base).href,{waitUntil:'domcontentloaded',timeout:85000})
   await page.waitForFunction(()=>document.querySelector('#load')?.hidden||document.querySelector('#load span')?.textContent.startsWith('No se pudo'),null,{timeout:85000})
   assert.ok(await page.locator('#load').isHidden(),await page.locator('#load').textContent())
   assert.equal(attempts,0)
   await page.keyboard.press('Escape')
   await page.click('[data-tab=settings]')
   await page.click('#contacts')
   await page.waitForFunction(()=>document.querySelector('#solver')?.textContent==='Contactos clásicos'&&!document.querySelector('#contacts')?.disabled)
   assert.equal(attempts,1)
   await page.unroute('**/rapier.gz*')
   await page.click('#contacts')
   await page.waitForFunction(()=>location.search.includes('fisica=rapier'))
   await page.click('#resume')
   await page.waitForFunction(()=>document.querySelector('#jobNo')?.textContent==='Paseo · Rapier')
   console.log('Arranque sin descarga, fallo de red y reintento correctos')
 }finally{await page.close()}
}
try{
 if(!process.argv.includes('--eco'))await run(false)
 if(!process.argv.includes('--alta'))await run(true)
 if(!process.argv.includes('--eco'))await fallback()
}finally{await browser.close()}
