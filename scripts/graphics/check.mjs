import {mkdir,readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {launch,serve,watch} from './browser.mjs'
import {difference} from './session.mjs'
import {locations} from '../../src/graphics/diagnostics/scenes.js'
import {profileIds} from '../../src/graphics/quality/profiles.js'
import {surfaces} from '../../src/graphics/materials/surfaces.js'
import {verifyModelMaps} from './verify-model.mjs'
import {collection,collectionId} from '../../src/graphics/assets/collection.js'
import {views} from '../../src/graphics/showcase/layout.js'

const dir=process.env.BRISA_CAPTURAS
if(dir)await mkdir(dir,{recursive:true})
const short=process.argv.includes('--smoke')
const server=await serve(await readFile('.graphics/Brisa-Graphics.html'))
const browser=await launch()
try{
 const exhibit=process.argv.includes('--exhibition')
 for(const offline of exhibit?[false]:[false,true]){
   const tag=offline?'tactil':'web'
   const viewport=offline?{width:844,height:390}:exhibit?{width:1440,height:900}:{width:1280,height:720}
   const page=await browser.newPage({viewport,hasTouch:offline,isMobile:offline,deviceScaleFactor:1})
   const check=watch(page)
   const remote=[]
   page.on('request',req=>{if(/^https?:/.test(req.url()))remote.push(req.url())})
   await page.context().setOffline(offline)
   const url=offline?pathToFileURL('Brisa-Graphics.html'):new URL(server.url)
   url.searchParams.set('prueba','')
   const read=()=>page.evaluate(()=>window.brisaGraphics())
   const snap=async id=>{if(dir)await page.screenshot({path:join(dir,tag+'-'+id+'.png')})}
   async function ready(){
     await page.waitForFunction(()=>window.brisaGraphics?.().ready||!document.getElementById('reload').hidden,null,{timeout:90000})
     check()
     await page.waitForFunction(()=>{
       const state=window.brisaGraphics()
       const w=state.sectors
       return state.models.frame>0&&!state.models.pending&&(!state.city||(!w.pending&&!w.queued&&!w.waiting))&&state.materials!=='loading'
     },null,{timeout:40000})
     await page.evaluate(()=>new Promise(resolve=>{
       let n=0
       const step=()=>++n===12?resolve():requestAnimationFrame(step)
       requestAnimationFrame(step)
     }))
     check()
     const result=await read()
     assert.ok(result.matched,'Cámaras distintas en '+result.scene)
     assert.equal(result.glError,0)
     assert.deepEqual(result.models.errors,[])
     return result
   }
   try{
     await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:90000})
     async function verifyShadow(){
       const mode=(await read()).mode
       if(mode!=='enhanced')await page.click('[data-mode=enhanced]')
       const toggle=async checked=>{
         await page.evaluate(value=>{
           const box=document.getElementById('shadows')
           if(box.checked!==value)box.click()
         },checked)
         await ready()
       }
       await toggle(false)
       await difference(page,true)
       await toggle(true)
       const on=await difference(page,false,true)
       await toggle(false)
       const off=await difference(page,false)
       console.log('Sombras', (await read()).scene,on.delta6,off.delta6)
       assert.ok(on.delta6>on.pixels*.001,'No aparece la sombra')
       assert.ok(off.delta6<on.delta6*.05,'La sombra queda al apagar')
       await toggle(true)
       if(mode!=='enhanced')await page.click('[data-mode="'+mode+'"]')
     }
     const first=await ready()
     console.log(tag,first.scene,first.profile,first.models)
     await snap('inicio')
     const inspect=async id=>{
       await page.selectOption('#scene',id)
       const state=await ready()
       assert.equal(state.scene,id)
       console.log(tag,id,state.models.instances)
       await snap(id)
       return state
     }
     assert.ok(first.outdoor&&first.models.low>0)
     if(offline)assert.equal(first.models.high,0)
     await page.click('[data-mode=enhanced]')
     for(const [id] of short?views.slice(0,2):views){
       const state=await inspect(id)
       assert.equal(state.outdoor,true)
       assert.ok(state.models.low>0)
       if(!offline)assert.ok(state.models.high>0)
       if(exhibit){
         await page.click('[data-mode=original]')
         await ready();await snap(id+'-antes')
         await page.click('[data-mode=enhanced]')
       }
     }
     const here=await inspect('paseo-lab')
     if(!offline){
       await page.click('#settings')
       await page.click('#buffers summary')
       const changed=[['photoSize','256'],['shadowSize','1024'],['samples','0']]
       for(const [id,value] of changed)await page.selectOption('#'+id,value)
       const result=await ready()
       assert.equal(result.settings.samples,0)
       assert.equal(result.settings.shadow,1024)
       assert.equal(result.materials,'256')
       await page.click('#reset')
       const restored=await ready()
       assert.equal(restored.materials,'512')
       assert.equal(restored.settings.samples,4)
       await page.click('#buffers summary')
       await page.click('#close')
       await verifyShadow()
     }
     if(offline){
       const button=await page.locator('[data-key=up]').boundingBox()
       const session=await page.context().newCDPSession(page)
       await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:button.x+10,y:button.y+10}]})
       await ready()
       await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
     }else{
       await page.keyboard.down('w')
       await ready()
       await page.keyboard.up('w')
     }
     assert.notDeepEqual((await ready()).matrices,here.matrices)
     await page.click('#home')
     assert.deepEqual((await ready()).matrices,here.matrices)
     await page.locator('#hour').fill('1260')
     await ready();await snap('ocaso')
     await page.locator('#hour').fill('1340')
     await ready();await snap('noche')
     await page.click('#settings')
     await page.uncheck('#terrace')
     await page.selectOption('#reference','low')
     await page.click('#close')
     await page.click('[data-mode=split]')
     const partial=await ready()
     assert.equal(partial.reference,'low')
     assert.ok(!partial.models.instances['collection.silla-terraza'])
     await page.click('#settings');await page.click('#reset');await page.click('#close')
     if(exhibit)continue
     for(const id of ['street.bench','street.bin','tree.palm']){
       const state=await inspect(id)
       assert.equal(state.models.instances[id],id==='tree.palm'?21:1)
       if(!offline&&id==='street.bench')await verifyShadow()
       if(!short||id==='street.bench'){
         await page.click('#settings')
         for(const mode of ['real','low','prototype','selection']){
           await page.selectOption('#source',mode)
           const model=await ready()
           assert.equal(model.choice,mode)
           assert.equal(model.models.instances[id],state.models.instances[id])
           assert.deepEqual(model.matrices,state.matrices)
         }
         await page.click('#close')
       }
     }
     for(const id of ['tree.pine','tree.olive','tree.cypress','plant.shrub','plant.hedge','plant.grass']){
       const state=await inspect(id)
       assert.equal(state.models.instances[id],id.startsWith('tree.')?2:id==='plant.hedge'?7:1)
     }
     for(const key of short?['banco_paseo','papelera','palmera','sombrilla_terraza','taxi']:Object.keys(collection)){
       const id=collectionId(key),state=await inspect(id)
       assert.equal(state.models.instances[id],1)
       assert.equal(state.models.high,1)
       if(key==='taxi'){
         await page.click('#settings')
         await page.locator('#turn').fill('26')
         await page.locator('#spring').fill('-4')
         await page.selectOption('#paint','blue')
         await page.check('#brake')
         await ready();await snap('chasis')
         await page.click('#close')
         await page.locator('#hour').fill('1280')
         await ready();await snap('taxi-noche')
       }
       if(key==='banco_paseo'){
         await page.click('#settings')
         await page.selectOption('#reference','low')
         await page.click('#close')
         await ready();await snap('banco-low')
       }
     }
     for(const id of short?['wood','brick','plaster']:Object.keys(surfaces))await inspect('surface.'+id)
     await page.click('#settings')
     await page.locator('#swatch-width').fill('1.75')
     await page.locator('#swatch-normal').fill('1.95')
     await ready()
     await snap('material')
     await page.click('#reset')
     assert.equal(+await page.inputValue('#swatch-width'),surfaces[(await read()).scene.slice(8)].width)
     await page.click('#close')
     if(!short){
       for(const [id] of locations)await inspect(id)
       for(const profile of profileIds){
         await page.click('#settings')
         await page.click('[data-id="'+profile+'"]')
         const state=await ready()
         assert.equal(state.profile,profile)
         await page.click('#close')
       }
     }
     const road=await inspect('heliopolis')
     if(!offline)await verifyShadow()
     await page.click('#settings')
     for(const key of ['bench','bin']){
       await page.selectOption('#focus',key)
       const spot=await ready()
       assert.equal(spot.focus,key)
       assert.ok(spot.models.instances['street.bench']&&spot.models.instances['street.bin'])
       assert.deepEqual(spot.point,road.point)
       assert.notDeepEqual(spot.matrices,road.matrices)
       await page.click('#close')
       await snap('acera-'+key)
       await page.click('#settings')
     }
     await page.selectOption('#focus','route')
     const restored=await ready()
     assert.deepEqual(restored.matrices,road.matrices)
     await page.click('#close')
     const town=await inspect('centro')
     await difference(page,true)
     const stand=await inspect('surface.plaster')
     assert.ok(stand.atlases>0)
     const reentry=await inspect('centro')
     assert.deepEqual(town.matrices,reentry.matrices)
     assert.equal(town.time,reentry.time)
     const diff=await difference(page,false)
     console.log('Reentrada',tag,stand.atlases,diff.delta6,diff.pixels)
     assert.ok(diff.delta6<=diff.pixels*.001,'No se recuperó la vista de la ciudad')
     await page.click('#settings')
     for(const mode of ['prototype','real','low','selection']){
       await page.selectOption('#source',mode)
       const result=await ready()
       assert.equal(result.choice,mode)
       assert.ok(result.models.instances['street.bench']>0)
     }
     await snap('panel')
     await page.click('#close')
     await page.click('#stats')
     await page.waitForFunction(()=>!!document.querySelector('#readings div'))
     await snap('stats')
     await page.click('#stats')
     const download=page.waitForEvent('download')
     await page.click('#save')
     const file=await download
     if(dir)await file.saveAs(join(dir,tag+'-captura.png'))
     const buffer=await readFile(await file.path())
     assert.equal(buffer.toString('ascii',1,4),'PNG')
     assert.equal(buffer.readUInt32BE(16),await page.locator('#view').evaluate(c=>c.width))
     await page.click('[data-mode=enhanced]')
     await page.click('[data-mode=original]')
     await page.click('[data-mode=split]')
     await page.focus('#grip');await page.keyboard.press('ArrowRight')
     assert.equal(await page.getAttribute('#grip','aria-valuenow'),'52')
     if(offline){
       await page.setViewportSize({width:390,height:844})
       await ready();await snap('vertical')
       await page.setViewportSize(viewport)
       assert.deepEqual(remote,[])
     }
     if(!short)await verifyModelMaps(page,offline)
     check()
   }catch(error){
     await snap('error').catch(()=>{})
     throw error
   }finally{await page.close()}
 }
}finally{await browser.close();server.close()}
