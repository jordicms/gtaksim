// Check the actual buffer size in WebGL at the same viewport and DPR,
// also when the phone is rotated, the menu reopens or storage is private.
import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {resolutionKey,displayProfile} from '../src/resolution.js'

const target=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
async function run(mode){
 const touch=mode!=='ordenador',privateTab=mode==='privado',file=mode==='sin red'
 const viewport=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport,deviceScaleFactor:touch?3:2,hasTouch:touch,isMobile:touch})
 const url=file?pathToFileURL('Brisa.html'):new URL('index.html',target)
 url.searchParams.set('vista',file?'local-red-burger':privateTab?'local-coaliment':'local-maui-sup-surf')
 const errors=[],traffic=[]
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|GL_OUT_OF_MEMORY|Error compiling/.test(m.text()))errors.push(m.text().slice(-440))})
 page.on('request',r=>{if(/^https?:/.test(r.url()))traffic.push(new URL(r.url()).pathname)})
 await page.route('**/favicon.ico',r=>r.fulfill({status:204}))
 if(file)await page.context().setOffline(true)
 if(privateTab)await page.addInitScript(key=>{
   const read=Storage.prototype.getItem,write=Storage.prototype.setItem
   Storage.prototype.getItem=function(k){if(k===key)throw Error('Privado');return read.call(this,k)}
   Storage.prototype.setItem=function(k,v){if(k===key)throw Error('Privado');return write.call(this,k,v)}
 },resolutionKey)
 const hit=selector=>touch?page.tap(selector):page.click(selector)
 const clickMode=id=>hit('[data-clarity="'+id+'"]')
 const menu=async()=>{await hit('#pause');await hit('[data-tab="settings"]')}
 const start=async()=>{
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:85000})
   await page.waitForSelector('#load',{state:'hidden',timeout:75000})
   await page.waitForFunction(()=>['256','512'].includes(document.querySelector('#view').dataset.materials))
 }
 const size=()=>page.locator('#view').evaluate(c=>[c.width,c.height])
 const check=async(id,high=false)=>{
   const {width,height}=page.viewportSize()
   const profile=displayProfile({width,height,dpr:3,high,mobile:true,mode:id})
   const sizes=profile.steps.map(s=>[Math.floor(width*s),Math.floor(height*s)])
   await page.waitForFunction(options=>{
     const c=document.querySelector('#view')
     return options.some(([w,h])=>w===c.width&&h===c.height)&&document.querySelector('#renderSize').textContent===c.width+' × '+c.height+' px'
   },sizes,{timeout:5000})
   assert.equal(await page.locator('[data-clarity][aria-pressed=true]').getAttribute('data-clarity'),id)
   assert.equal(await page.textContent('#quality'),high?'Calidad alta':'Calidad eco')
   assert.ok(await page.locator('#clarity').isVisible())
   await page.locator('#clarity').scrollIntoViewIfNeeded()
   assert.ok(await page.evaluate(()=>{
     const tabs=[...document.querySelectorAll('[data-clarity]')]
     return tabs.every(el=>{
       const b=el.getBoundingClientRect()
       return b.width>=44&&b.height>=44&&b.left>=0&&b.right<=innerWidth&&el.scrollWidth===el.clientWidth
     })&&document.documentElement.scrollWidth<=innerWidth
   }))
   console.log(mode,id,high?'Alta':'Eco',width+'×'+height,(await size()).join('×'))
 }
 try{
   await start()
   await menu()
   if(!touch){
     assert.ok(await page.locator('#clarity').isHidden())
     assert.deepEqual(await size(),[1728,972])
     await hit('#quality')
     assert.deepEqual(await size(),[1088,612])
   }else{
     await check('auto')
     // Inspect the actual hit area during the press as well as after
     // release. The common :active effect shrinks the 44 px row.
     const choice=page.locator('[data-clarity="original"]')
     await choice.scrollIntoViewIfNeeded()
     const b=await choice.boundingBox()
     await page.mouse.move(b.x+b.width/2,b.y+b.height/2)
     await page.mouse.down()
     try{
       const bounds=await choice.boundingBox()
       console.log(mode,'pulsación',bounds.width,bounds.height)
       assert.ok(bounds.width>=44&&bounds.height>=44)
     }finally{
       await page.mouse.move(1,1)
       await page.mouse.up()
     }
     await clickMode('original')
     await check('original')
     assert.deepEqual(await size(),[717,331])
     await hit('#quality')
     await check('original',true)
     assert.deepEqual(await size(),[1139,526])
     await clickMode('sharp')
     await check('sharp',true)
     await hit('#quality')
     await check('sharp')
     assert.deepEqual(await size(),[1688,780])
     await hit('#resume')
     if(shots)await page.screenshot({path:shots+'/'+mode+'.jpg',quality:94,style:'#hud{visibility:hidden}'})
     if(!privateTab){
       assert.equal(await page.evaluate(k=>localStorage.getItem(k),resolutionKey),'sharp')
       await start()
     }
     await menu()
     await check('sharp')
     for(const [width,height] of [[390,844],[320,568],[568,320],[844,390]]){
       await page.setViewportSize({width,height})
       await check('sharp')
       if(shots&&mode==='web')await page.screenshot({path:shots+'/'+width+'.png'})
     }
     await hit('#flat')
     await menu()
     assert.ok(await page.locator('#clarity').isHidden())
     await hit('#flat')
     await menu()
     await check('sharp')
     await clickMode('auto')
     await check('auto')
     await hit('#resume')
     if(mode==='web'){
       await page.waitForTimeout(5400)
       await menu()
       await check('auto')
     }
   }
   if(file)assert.deepEqual(traffic,[])
   assert.deepEqual(errors,[])
   console.log(mode,'sin errores')
 }finally{await page.close()}
}
try{
 for(const mode of ['web','sin red','privado','ordenador'])await run(mode)
}finally{await browser.close()}
