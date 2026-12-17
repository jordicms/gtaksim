import {mkdir,readFile} from 'node:fs/promises'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {launch,serve} from './browser.mjs'

// A real HTTP miss in the inspector, then a late GLB while saving from
// reference-only mode. Keep the ordinary browser error policy unchanged.
const dir=process.env.BRISA_CAPTURAS
if(dir)await mkdir(dir,{recursive:true})
const server=await serve(await readFile('.graphics/Brisa-Graphics.html'))
const browser=await launch()
try{
 const page=await browser.newPage({viewport:{width:1144,height:690}})
 page.setDefaultTimeout(75000)
 const errors=[],missing=[]
 page.on('pageerror',err=>errors.push(err.message))
 page.on('response',r=>{if(r.status()>=400)missing.push([r.status(),new URL(r.url()).pathname])})
 page.on('console',m=>{
   if(m.type()==='error'&&!m.text().includes('404')||/GL_INVALID|CONTEXT_LOST|GL_OUT_OF_MEMORY/.test(m.text()))errors.push(m.text())
 })
 const see=id=>dir?page.screenshot({path:join(dir,id+'.png')}):null
 async function wait(fn){
   await page.waitForFunction(fn)
   assert.deepEqual(errors,[])
   const r=await page.evaluate(()=>window.brisaGraphics())
   assert.equal(r.glError,0)
   return r
 }
 const van='**/graphics/v2-furgoneta-*.glb'
 await page.route(van,route=>route.fulfill({status:404}))
 await page.goto(server.url+'?vista=collection.furgoneta&modo=enhanced&prueba')
 const first=await wait(()=>window.brisaGraphics?.().models.standIn&&window.brisaGraphics().models.errors.length===2)
 assert.equal(first.models.high+first.models.low,0)
 await page.click('#settings')
 await page.waitForSelector('#retry:visible')
 await see('reserva')
 await page.unroute(van)
 await page.click('#retry')
 const second=await wait(()=>window.brisaGraphics().models.high===1&&!window.brisaGraphics().models.errors.length)
 assert.deepEqual(first.matrices,second.matrices)
 assert.equal(second.models.standIn,false)
 assert.deepEqual(missing,[[404,'/graphics/v2-furgoneta-real.glb'],[404,'/graphics/v2-furgoneta-low.glb']])
 await page.click('#close')
 await see('recuperado')
 const hold=Promise.withResolvers()
 await page.route('**/graphics/v2-taxi-real.glb',async route=>{
   await hold.promise
   await route.continue()
 })
 await page.click('[data-mode=original]')
 await page.selectOption('#scene','collection.taxi')
 await wait(()=>window.brisaGraphics().models.low===1)
 const binary=async promise=>{
   const file=await promise
   if(dir)await file.saveAs(join(dir,'comparacion.png'))
   return readFile(await file.path())
 }
 let done=false
 const expected=page.waitForEvent('download').then(d=>{done=true;return d})
 try{
   const requested=page.waitForRequest('**/graphics/v2-taxi-real.glb')
   await page.click('#save')
   await requested
   await page.evaluate(()=>new Promise(resolve=>{
     let n=0
     const poll=()=>++n===8?resolve():requestAnimationFrame(poll)
     requestAnimationFrame(poll)
   }))
   assert.equal(done,false)
   assert.equal(await page.isDisabled('#save'),true)
 }finally{hold.resolve()}
 const cold=await binary(expected)
 await page.click('[data-mode=split]')
 await wait(()=>window.brisaGraphics().models.high===1)
 const warm=page.waitForEvent('download')
 await page.click('#save')
 const comparison=await binary(warm)
 assert.ok(cold.equals(comparison),'Las capturas fría y caliente difieren')
 assert.deepEqual(errors,[])
 console.log('Reserva local, reintento y comparación idéntica tras la descarga retrasada',cold.length)
}finally{await browser.close();server.close()}
