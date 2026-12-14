// Real browser refresh intervals. Both versions use a fresh, offline
// context, the same traffic seed, viewport, car, camera and game location.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {arch,cpus} from 'node:os'
import assert from 'node:assert/strict'
import {fleet} from '../src/vehicles.js'

const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
const earlier=process.env.BRISA_ANTERIOR
console.log(arch(),cpus()[0]?.model,'Chrome',browser.version())
const stats=[]
async function run(touch,file,version){
 const quality=touch?'Eco':'Alta',viewport=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport,isMobile:touch,hasTouch:touch,deviceScaleFactor:1})
 await page.context().setOffline(true)
 const errors=[]
 page.on('pageerror',err=>errors.push(String(err)))
 page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())})
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|WebGL.*ERROR/.test(m.text()))errors.push(m.text().slice(-270))})
 const key=k=>page.keyboard.press(k)
 const frames=n=>page.evaluate(n=>new Promise(resolve=>{
   let last
   const samples=[]
   const raf=t=>{
     if(last!=null)samples.push(t-last)
     last=t
     if(samples.length<n)requestAnimationFrame(raf)
     else resolve(samples)
   }
   requestAnimationFrame(raf)
 }),n)
 const photo=async(file)=>{
   if(shots)await page.screenshot({path:shots+'/'+quality+'-'+version+'-'+file+'.jpg',quality:94,style:'#hud,#perf{display:none!important}'})
 }
 const report=(car,times)=>{
   times.sort((a,b)=>a-b)
   const ms=p=>+times[Math.ceil(times.length*p)-1].toFixed(2)
   stats.push({calidad:quality,versión:version,coche:car,mediana:ms(.5),p95:ms(.95),p99:ms(.99),largos:times.filter(t=>t>25).length})
 }
 const url=pathToFileURL(file)
 url.searchParams.set('vista','mohino')
 url.searchParams.set('coche','gt')
 try{
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:60000})
   await page.waitForSelector('#load',{state:'hidden',timeout:60000})
   await page.waitForSelector('#view')
   await frames(90)
   for(const car of fleet){
     if(car.id!=='gt'){
       await key('l');await page.click('[data-car='+car.id+']')
       assert.ok(await page.locator('#takeCar').isEnabled(),await page.textContent('#garageHint'))
       await page.click('#takeCar')
     }
     await frames(10)
     assert.ok((await page.textContent('#carKey')).includes(car.name))
     await key('v')
     await frames(45)
     report(car.name,await frames(150))
     await photo(car.id)
     await key('v')
     assert.deepEqual(errors,[])
   }
   await key('v');await frames(30)
   await page.keyboard.down('w')
   const moving=await frames(66)
   await page.keyboard.up('w')
   assert.ok(Number(await page.textContent('#km'))>10)
   moving.push(...await frames(84));report('Pinar en marcha',moving)
   await photo('avance')
   assert.deepEqual(errors,[])
   console.log(quality,version,'· 750 intervalos sin errores')
 }finally{await page.close()}
}
try{
 for(const touch of [false,true]){
   if(earlier)await run(touch,earlier,'antes')
   await run(touch,'Brisa.html','actual')
 }
 console.table(stats)
}finally{await browser.close()}
