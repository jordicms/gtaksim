// Touch the game canvas and the pads as a player would, without simulation hooks.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {finger} from './palancas.mjs'

const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2})
const cdp=await page.context().newCDPSession(page)
const errors=[]
page.on('pageerror',e=>errors.push(String(e)))
page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|WebGL.*ERROR/.test(m.text()))errors.push(m.text().slice(-270))})
const url=process.env.BRISA_TACTIL_WEB?new URL('index.html',process.env.BRISA_URL||'http://127.0.0.1:5198/'):pathToFileURL('Brisa.html')
const send=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
const tap=(x,y)=>page.touchscreen.tap(x,y)
const read=id=>page.textContent('#'+id)
const is=async(id,value)=>assert.ok((await read(id)).includes(value),id+' · '+await read(id)+' / '+value)
const shot=async label=>{if(shots)await page.screenshot({path:shots+'/'+label+'.png'})}
const wait=ms=>page.waitForTimeout(ms)
const step=async ms=>{
 for(let remaining=ms;remaining>0;remaining-=65)await page.clock.fastForward(Math.min(65,remaining))
}
async function load(query){
 url.search=query
 await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:60000})
 await page.waitForSelector('#load',{state:'hidden',timeout:60000})
 await page.waitForSelector('#view')
 await wait(970)
 await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+1500))
 await step(260)
 assert.deepEqual(errors,[])
}
async function checkPads(){
 const covered=await page.evaluate(()=>[...document.querySelectorAll('#touch button,.stick,#speak,#carKey')].flatMap(b=>{
   const r=b.getBoundingClientRect()
   if(!r.width||!r.height)return []
   return r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight||
     !b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))||b.scrollWidth>b.clientWidth+1?[b.id]:[]
 }))
 assert.deepEqual(covered,[])
}
try{
 await page.clock.install()
 page.setDefaultTimeout(16000)
 if(url.protocol==='file:'){
   await page.context().setOffline(true)
   page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 }else await page.route('**/favicon.ico',r=>r.fulfill({status:204}))
 await load('vista=desde-la-alameda')
 await checkPads()
 assert.equal(await page.getAttribute('#exit','data-model'),'Cala')
 await shot('paseo')
 // Empty space, then a second tap close enough. The first must do nothing.
 await tap(375,91);await step(130);await is('exit','Subir')
 await tap(379,93);await step(260);await is('carKey','Cala');await is('exit','A pie')
 await shot('prestado')
 for(const [width,height] of [[320,568],[390,844],[568,320],[844,390]]){
   await page.setViewportSize({width,height})
   await step(325)
   await checkPads()
   if(width===390)await shot('vertical')
 }
 await page.tap('#exit');await step(845)
 await shot('puerta')
 await is('exit','Subir')
 // Drag across the adjacent car without boarding, then touch its windscreen.
 await send('touchStart',{x:610,y:311,id:1})
 await send('touchMove',{x:635,y:311,id:1})
 await send('touchMove',{x:610,y:311,id:1})
 await send('touchEnd');await step(520)
 await is('exit','Subir')
 await tap(613,314);await step(130);await is('exit','A pie')
 await tap(613,314);await step(260);await is('exit','A pie')
 const gas=await finger(page,'up')
 await send('touchStart',gas);await step(585);await send('touchEnd')
 assert.ok(Number(await read('km'))>5,'Acelerar')
 await send('touchStart',await finger(page,'brake'));await step(845);await send('touchEnd')
 await step(130);await is('km','000')
 await page.tap('#carKey');await step(195);await is('recoverCar','Levante')
 await shot('recuperar')
 await page.tap('#recoverCar');await step(390);await is('carKey','Levante')
 console.log('Cala de la calle, arrastre, toque, doble toque, movimiento, frenada y regreso al Levante · cuatro tamaños')
 await page.clock.resume()
 await load('mision=telon')
 await step(1890)
 await tap(419,234);await step(260)
 assert.equal(await page.locator('#hud.inside').count(),1,'Puerta del teatro')
 await step(1430);await send('touchStart',await finger(page,'up'))
 await step(780);await send('touchEnd');await step(260)
 await is('speak','Júlia');await shot('junto-a-julia')
 await tap(303,113);await step(130);await tap(305,112);await step(260)
 await is('character','Júlia')
 assert.ok(await page.isVisible('#answers button'))
 console.log('Toque en el teatro y diálogo con Júlia')
 await page.clock.resume()
 await load('vista=desde-la-alameda')
 const left=await finger(page,'up',1,.37),right=await finger(page,'right',2,.16)
 await send('touchStart',left)
 await send('touchStart',left,right)
 await step(325)
 await is('gear','Corriendo')
 assert.equal(await page.locator('.stick.on').count(),2)
 await shot('carrera')
 await send('touchCancel')
 await step(325)
 assert.equal(await page.locator('.stick.on').count(),0)
 await is('km','000')
 await send('touchStart',await finger(page,'up',1,.2))
 await step(195);await is('gear','A pie')
 await page.setViewportSize({width:390,height:844});await step(390)
 assert.equal(await page.locator('.stick.on').count(),0)
 await send('touchEnd');await is('km','000')
 assert.deepEqual(errors,[])
 console.log('Palancas independientes, carrera, pasos cortos, cancelación y giro de pantalla · '+url.protocol)
 await page.clock.resume()
 await load('vista=garaje-del-ferrocarril')
 await step(1170);await checkPads()
 await shot('ferrocarril')
 assert.equal(await page.getAttribute('#exit','data-model'),'Polestar 2')
 await tap(214,474);await step(195)
 await is('carKey','Polestar 2');await is('exit','A pie')
 await page.setViewportSize({width:844,height:390});await step(260);await checkPads()
 await shot('polestar-cabina')
 await send('touchStart',await finger(page,'up'));await step(975)
 await send('touchEnd');await is('gear','Eléctrico')
 await send('touchStart',await finger(page,'brake'));await step(650);await send('touchEnd')
 await step(195);await is('km','000');await shot('polestar-calle')
 await send('touchStart',await finger(page,'down'));await step(1300)
 await is('gear','Marcha atrás')
 await send('touchEnd');await send('touchStart',await finger(page,'brake'))
 await step(650);await send('touchEnd')
 await step(195);await is('km','000')
 await page.tap('#exit');await step(260);await is('exit','Subir')
 await checkPads();await is('carKey','Garaje')
 await shot('polestar-aparcado')
 await page.tap('#carKey');await step(260);await is('recoverCar','Levante')
 await page.tap('#recoverCar');await step(390);await is('carKey','Levante')
 assert.deepEqual(errors,[])
 console.log('Ferrocarril, toque en el Polestar 2, cabina, salida, marcha atrás y recuperación del Levante')
}finally{await browser.close()}
