// Check the public mission menu, an existing local record, timed starts,
// and the short walk from Farcha on keyboard and touch.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
async function run(touch,flat=false){
 const name=flat?'Cenital':touch?'Eco':'Alta'
 const errors=[],offline=touch&&!process.env.BRISA_TACTIL_WEB
 const viewport=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport,isMobile:touch,hasTouch:touch,deviceScaleFactor:touch?2:1})
 page.setDefaultTimeout(25000)
 const cdp=await page.context().newCDPSession(page)
 const press=key=>page.keyboard.press(key)
 const hit=selector=>touch?page.tap(selector):page.click(selector)
 const action=(key,button)=>touch?hit(button):press(key)
 const snap=async label=>{
   if(shots)await page.screenshot({path:shots+'/'+name+'-'+label+'.jpg',quality:94})
 }
 const menu=()=>action('Escape','#pause')
 const params=()=>new URL(page.url()).searchParams
 const layouts=touch?[[320,568],[390,844],[568,320],[844,390]]:[[1280,720]]
 async function layout(label,w,h){
   await page.setViewportSize({width:w,height:h})
   await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[w,h])
   await page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))))
   const check=await page.evaluate(()=>{
     const nodes=document.querySelectorAll('#mapKey,#tip,#objective,#speed,nav,#touch button,#speak')
     const visible=[...nodes].filter(n=>n.getClientRects().length)
     const boxes=visible.map(n=>[n.id||n.dataset.key||n.tagName,n.getBoundingClientRect()])
     for(const [id,b] of boxes){
       if(b.top<0||b.left<0||b.right>innerWidth+.5||b.bottom>innerHeight+.5)return id+' fuera'
       for(const [other,r] of boxes){
         if(id!==other&&b.left<r.right-.5&&r.left<b.right-.5&&b.top<r.bottom-.5&&r.top<b.bottom-.5)return id+' sobre '+other
       }
     }
     return ''
   })
   await snap(label+'-'+w)
   assert.equal(check,'',label+' '+w+' × '+h+' · '+check)
 }
 async function move(running,start){
   const keys=running?['ShiftLeft','w']:['w']
   if(touch){
     const points=[]
     for(const selector of running?['#hand','[data-key=up]']:['[data-key=up]']){
       const p=await page.locator(selector).boundingBox()
       assert.ok(p,selector)
       points.push({x:p.x+p.width/2,y:p.y+p.height/2,id:points.length+1})
       await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points})
     }
   }else for(const key of keys)await page.keyboard.down(key)
   try{
     if(running)await page.waitForFunction(start=>Number(document.querySelector('#km').textContent)>19&&
       parseFloat(document.querySelector('#meters').textContent)<start-3,start)
     else await page.waitForFunction(()=>!document.querySelector('#lap').textContent.includes('5:40')&&
       +document.querySelector('#km').textContent>5)
   }finally{
     if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
     else for(const key of keys)await page.keyboard.up(key)
   }
 }
 async function waitText(selector,value){
   await page.waitForFunction(([selector,value])=>{
     const node=document.querySelector(selector)
     return node?.getClientRects().length&&node.textContent.includes(value)
   },[selector,value])
 }
 const init=async()=>{
   await page.waitForSelector('#load',{state:'hidden',timeout:55000})
   await page.waitForSelector(flat?'#aerial':'#view')
   assert.deepEqual(errors,[])
 }
 page.on('pageerror',err=>errors.push(String(err)))
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|WebGL.*ERROR/.test(m.text()))errors.push(m.text().slice(-270))})
 page.on('request',r=>{if(offline&&/^https?:/.test(r.url()))errors.push(r.url())})
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 if(flat)await page.addInitScript(()=>{
   const original=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(type,...args){
     return type==='webgl2'?null:original.call(this,type,...args)
   }
 })
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
 if(offline)await page.context().setOffline(true)
 const url=offline?pathToFileURL('Brisa.html'):new URL('index.html',base)
 url.searchParams.set('mision','timbre')
 try{
   await page.goto(url.href);await init()
   // Isolated browser profile with a pre-existing gold mark.
   await page.evaluate(()=>localStorage.setItem('brisa-1',JSON.stringify({1:229})))
   await page.reload();await init()
   await waitText('#lap','Quedan 7:')
   await waitText('#lap','Oro')
   await menu()
   await waitText('#count','1 / 10');await waitText('#cash','240')
   await waitText('[data-mission=timbre] b','Oro · 3:49')
   await waitText('[data-gold=timbre].won b','3:49')
   await waitText('[data-gold=punta] b','5:40')
   assert.equal(await page.locator('[data-gold]').count(),2)
   await page.locator('#sprints').scrollIntoViewIfNeeded()
   assert.ok(await page.evaluate(()=>document.querySelector('#pages').scrollWidth<=document.querySelector('#pages').clientWidth+1))
   await snap('retos')
   await hit('[data-gold=punta]')
   await waitText('#task','Acelera para empezar')
   assert.equal(params().get('reto'),'oro')
   assert.equal(params().get('mision'),'punta')
   await page.reload();await init()
   await waitText('#task','Acelera para empezar')
   await page.waitForSelector('#toast',{state:'hidden'})
   for(const [w,h] of layouts)await layout('oro',w,h)
   await waitText('#lap','Reto de oro · 5:40')
   assert.equal(await page.textContent('#km'),'000')
   await move(false)
   await waitText('#task','Els Terrers')
   await snap('salida')
   await menu();await hit('[data-mission=punta]')
   await waitText('#lap','Quedan')
   assert.equal(params().get('reto'),null)
   assert.equal(params().get('mision'),'punta')
   await menu();await hit('[data-mission=torre]')
   await waitText('#tip',touch?'Toca «A pie»':'Baja del coche')
   await page.waitForSelector('#toast',{state:'hidden'})
   for(const [w,h] of layouts)await layout('torre',w,h)
   assert.equal(params().get('mision'),'torre')
   await action('e','#exit')
   await waitText('#gear','A pie')
   const meters=()=>page.locator('#meters').textContent().then(parseFloat)
   const start=await meters()
   assert.ok(start>160&&start<200)
   for(const [w,h] of layouts){
     await layout('puente',w,h)
     await waitText('#task','Cruza el puente')
   }
   await move(true,start)
   await snap('a-pie')
   if(touch){await menu();await hit('[data-tab=settings]');await hit('#reset')}
   else await press('r')
   await waitText('#tip',touch?'Toca «A pie»':'Baja del coche')
   await waitText('#gear','Punto muerto')
   await menu();await hit('[data-gold=timbre]')
   await waitText('#lap','Reto de oro · 4:00')
   await menu();await hit('#free')
   await waitText('#jobNo','Paseo libre')
   assert.equal(params().get('reto'),null)
   assert.equal(params().get('mision'),null)
   assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('brisa-1'))),{1:229})
   assert.deepEqual(errors,[])
   console.log(name,offline?'archivo sin red':'web','dos retos, marca anterior, carrera a pie y rescate',start,'m')
 }catch(err){
   console.error(errors)
   await snap('error')
   throw err
 }finally{await page.close()}
}
try{
 const all=!process.argv.slice(2).length
 if(all||process.argv.includes('--alta'))await run(false)
 if(all||process.argv.includes('--eco'))await run(true)
 if(all||process.argv.includes('--cenital'))await run(true,true)
}finally{await browser.close()}
