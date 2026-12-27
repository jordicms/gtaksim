// Test the arrival of optional textures before, during and after a slow
// download. The user must be able to enter the game in all cases.
import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
const target=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
async function run(mode){
 const touch=mode==='táctil',file=mode==='sin red'
 const page=await browser.newPage({viewport:touch?{width:844,height:390}:{width:1280,height:720},
   deviceScaleFactor:touch?3:1,isMobile:touch,hasTouch:touch})
 const url=file?pathToFileURL('Brisa.html'):new URL('index.html',target)
 url.searchParams.set('vista','torreon')
 const faults=[],traffic=[]
 page.on('pageerror',e=>faults.push(String(e)))
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|GL_OUT_OF_MEMORY|Error compiling/.test(m.text()))faults.push(m.text().slice(-440))})
 page.on('request',r=>{if(/^https?:/.test(r.url()))traffic.push(new URL(r.url()).pathname)})
 await page.route('**/favicon.ico',r=>r.fulfill({status:204}))
 if(file)await page.context().setOffline(true)
 let release
 const gate=new Promise(resolve=>{release=resolve})
 if(mode==='demora')await page.route('**/relieve.webp',async r=>{await gate;await r.continue()})
 if(mode==='dañado')await page.route('**/relieve.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:'incompleto'}))
 const status=()=>page.locator('#view').getAttribute('data-materials')
 try{
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:85000})
   await page.waitForSelector('#load',{state:'hidden',timeout:75000})
   assert.ok(await page.locator('#view').isVisible())
   if(mode==='demora'){
     assert.equal(await status(),'loading')
     await page.keyboard.press('w')
     release()
   }
   await page.waitForFunction(()=>['512','256','fallback'].includes(document.querySelector('#view').dataset.materials))
   assert.equal(await status(),mode==='dañado'?'fallback':touch?'256':'512')
   if(file)assert.deepEqual(traffic,[])
   else{
     assert.equal(traffic.filter(v=>v.endsWith(touch?'/relieve-movil.webp':'/relieve.webp')).length,1)
     assert.equal(traffic.filter(v=>/\/(cubiertas|huerta)(-movil)?\.webp$/.test(v)).length,0)
   }
   if(shots)await page.screenshot({path:shots+'/'+mode+'.png'})
   assert.deepEqual(faults,[])
   console.log(mode,await status(),'Torre de Sant Vicent · sin descargas aéreas · 0 errores')
 }finally{release();await page.close()}
}
try{
 for(const mode of ['demora','dañado','táctil','sin red'])await run(mode)
}finally{await browser.close()}
