// Run against the local build served by scripts/serve.mjs. Uses a fresh
// Chrome profile for each quality, without modifying personal browser data.
import {chromium} from 'playwright-core'
import {cpus,platform,arch} from 'node:os'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu'],timeout:60000})
console.log(platform(),arch(),cpus()[0]?.model,'Chrome',browser.version())
const errors=[]
async function check(touch){
 const quality=touch?'Eco':'Alta',viewport=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
 page.setDefaultTimeout(180000)
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',m=>{
   if(m.type()==='error'&&!m.text().includes('favicon')||/CONTEXT_LOST|GL_INVALID|GL_OUT_OF_MEMORY/.test(m.text()))errors.push(m.text().slice(0,500))
 })
 const cdp=await page.context().newCDPSession(page)
 if(process.env.BRISA_DEBUG)page.on('console',e=>console.log(e.text().slice(0,200)))
 const path=touch?'autonomo':'index.html'
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
 const capture=async name=>{
   if(shots)await page.screenshot({path:shots+'/'+quality+'-'+name+'.png'})
 }
 async function ready(){
   await page.waitForFunction(()=>document.querySelector('#load')?.hidden&&document.querySelector('#motor')?.textContent==='Rapier',null,{polling:250}).catch(async e=>{
     console.error('Arranque',await page.locator('body').innerText({timeout:4000}))
     throw e
   })
   assert.equal(await page.locator('#quality').textContent(),'Calidad '+quality.toLowerCase())
   assert.ok(await page.locator('#quality').isEnabled())
 }
 async function settle(){
   await page.waitForFunction(()=>/\b0 pendientes/.test(document.querySelector('output').textContent))
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
 }
 async function memory(){
   await cdp.send('HeapProfiler.collectGarbage')
   const {usedSize,backingStorageSize}=await cdp.send('Runtime.getHeapUsage')
   return {heapMiB:+(usedSize/1048576).toFixed(2),buffersMiB:+(backingStorageSize/1048576).toFixed(2)}
 }
 const open=async query=>{
   await page.goto(new URL(path+'?vista=impactos&prueba=trafico&fps&'+query,base).href)
   console.log('Carga',page.url())
   await ready()
   await settle()
 }
 async function run(){
   await page.evaluate(()=>{
     window.framesMs=[]
     let last=0
     function sample(t){
       if(document.querySelector('#runTrial').textContent==='Reiniciar'){
         if(last)window.framesMs.push(t-last)
         last=t
       }else if(last)return
       requestAnimationFrame(sample)
     }
     requestAnimationFrame(sample)
   })
   if(touch)await page.tap('#runTrial')
   else await page.keyboard.press('g')
   await page.waitForFunction(()=>window.framesMs.length>0&&document.querySelector('#runTrial').textContent==='Ensayo')
   const ms=await page.evaluate(()=>window.framesMs)
   ms.sort((a,b)=>a-b)
   const q=p=>+ms[Math.floor(ms.length*p)].toFixed(2)
   return {frames:ms.length,medianMs:q(.5),p95Ms:q(.95),result:await page.locator('#measure').textContent()}
 }
 await open('caso=leve')
 console.log(quality,viewport,await page.evaluate(()=>{
   const gl=document.querySelector('#view').getContext('webgl2')
   const info=gl.getExtension('WEBGL_debug_renderer_info')
   return info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)
 }))
 await capture('inicio')
 const result=await run()
 console.log(quality,'Leve',result)
 assert.match(result.result,/km\/h.* m .* s$/)
 await capture('leve')
 const start=await memory()
 await page.keyboard.press('2')
 await page.waitForFunction(()=>document.querySelector('#lab').hidden&&location.search.includes('vista=desert'))
 await page.waitForFunction(()=>/Desert/.test(document.querySelector('#district').textContent+document.querySelector('#street').textContent+document.querySelector('#toast').textContent))
 await page.waitForTimeout(1700)
 await settle()
 const away=await memory()
 await page.keyboard.press('0')
 await ready()
 await page.waitForTimeout(1700)
 await settle()
 await run()
 console.log(quality,'Mohino → Desert → Mohino',{start,away,return:await memory()})
 for(const count of [5,16])for(const line of ['parada','marcha']){
   await open('caso=libre&flota='+count+'&fila='+line)
   const stats=await run()
   assert.match(stats.result,/Sin contacto/)
   assert.match(await page.locator('#compare').textContent(),new RegExp(count+' coches'))
   console.log(quality,count,line,stats)
 }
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
