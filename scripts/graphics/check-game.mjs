import assert from 'node:assert/strict'
import {readFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {launch,serve,watch} from './browser.mjs'

const dir=process.env.BRISA_CAPTURAS
if(dir)await mkdir(dir,{recursive:true})
const server=await serve(await readFile('web/index.html'),0,'index.html')
const browser=await launch()
try{
 for(const touch of [false,true]){
   const tag=touch?'Eco':'Alta'
   const viewport=touch?{width:844,height:390}:{width:1280,height:720}
   const page=await browser.newPage({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
   const check=watch(page),requests=[],notices=[]
   // Heliòpolis has both the bench and the bin. Check what actually
   // reaches WebGL, since the playable build has no showroom update loop.
   await page.addInitScript(()=>{
     const gl=WebGL2RenderingContext.prototype
     const {getUniformLocation,uniform4f}=gl,finishes=new WeakSet()
     gl.getUniformLocation=function(program,name){
       const value=getUniformLocation.call(this,program,name)
       if(value&&name==='v2Settings')finishes.add(value)
       return value
     }
     gl.uniform4f=function(location,x,y,z,w){
       if(finishes.has(location))window.streetTrim=y
       return uniform4f.call(this,location,x,y,z,w)
     }
   })
   page.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())})
   await page.context().setOffline(touch)
   const url=touch?pathToFileURL('Brisa.html'):new URL('index.html',server.url)
   url.searchParams.set('vista','heliopolis')
   url.searchParams.set('fps','')
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:90000})
   await page.locator('#load').waitFor({state:'hidden',timeout:90000})
   // scripts/navegador.mjs reads the game's performance output by tag.
   assert.equal(await page.evaluate(()=>document.querySelector('output')?.id),'perf')
   await page.waitForFunction(()=>/\b0 pendientes/.test(document.querySelector('output').textContent))
   const shot=async label=>{if(dir)await page.screenshot({path:join(dir,tag+'-'+label+'.png')})}
   const click=selector=>touch?page.tap(selector):page.click(selector)
   async function state(on){
     const key=on?'mejorados':'originales'
     assert.equal(await page.getAttribute('#view','data-graphics'),key)
     assert.equal(await page.getAttribute('#graphicsMode','aria-pressed'),String(on))
     assert.equal(await page.textContent('#graphicsMode'),on?'Gráficos · Mejorados':'Gráficos · Originales')
     assert.equal(new URL(page.url()).searchParams.get('vista'),'heliopolis')
     notices.push(await page.textContent('#graphicsNotice'))
     check()
   }
   await state(true)
   if(!touch){
     await page.keyboard.press('y')
     await state(false)
   }
   await click('#pause')
   await click('[data-tab="settings"]')
   if(touch){
     await click('#graphicsMode')
     await state(false)
   }
   await click('#graphicsMode')
   await state(true)
   await shot('ajustes')
   await click('#quality')
   assert.equal(await page.textContent('#quality'),touch?'Calidad alta':'Calidad eco')
   await state(true)
   await click('#resume')
   await page.locator('#graphicsNotice').waitFor({state:'hidden'})
   await shot('calidad-invertida')
   await click('#pause')
   await click('[data-tab="settings"]')
   await click('#quality')
   assert.equal(await page.textContent('#quality'),'Calidad '+tag.toLowerCase())
   await click('#resume')
   await page.locator('#toast').waitFor({state:'hidden'})
   await page.waitForFunction(()=>window.streetTrim===1)
   if(!touch){
     await page.keyboard.down('w')
     await page.waitForFunction(()=>Number(document.querySelector('#km').textContent)>18)
     await page.keyboard.press('y')
     await state(false)
     await page.keyboard.press('y')
     await state(true)
     assert.ok(Number(await page.textContent('#km'))>15)
     await page.keyboard.up('w')
   }
   await page.locator('#graphicsNotice').waitFor({state:'hidden'})
   await shot('paseo')
   await state(true)
   assert.ok(!notices.some(n=>n.includes('reserva')))
   url.searchParams.set('graficos',touch?'actual':'original')
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:90000})
   await page.locator('#load').waitFor({state:'hidden',timeout:90000})
   await state(false)
   if(touch)assert.deepEqual(requests,[])
   assert.ok(!requests.some(r=>r.endsWith('.glb')))
   console.log(tag,touch?'archivo sin red':'web','· alternancia, calidad y regreso verificados')
   await page.close()
   check()
 }
}finally{await browser.close();server.close()}
