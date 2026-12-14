// End-to-end controls. Runs with the public URL or local web server and
// the offline standalone file. No simulation hooks or position overrides.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {fleet} from '../src/vehicles.js'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
async function run(touch,flat=false){
 const name=flat?'Cenital':touch?'Eco':'Alta'
 const errors=[],offline=touch&&!process.env.BRISA_TACTIL_WEB
 const viewport=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport,isMobile:touch,hasTouch:touch,deviceScaleFactor:touch?2:1,acceptDownloads:false})
 const cdp=await page.context().newCDPSession(page)
 page.setDefaultTimeout(28000)
 if(flat)await page.addInitScript(()=>{
   const original=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(type,...args){
     return type==='webgl2'?null:original.call(this,type,...args)
   }
 })
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
 if(offline)await page.context().setOffline(true)
 page.on('pageerror',err=>errors.push(String(err)))
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|WebGL.*ERROR/.test(m.text()))errors.push(m.text().slice(-270))})
 page.on('request',r=>{if(offline&&/^https?:/.test(r.url()))errors.push(r.url())})
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 const press=key=>page.keyboard.press(key)
 const hit=selector=>touch?page.tap(selector):page.click(selector)
 const action=(key,button)=>touch?hit(button):press(key)
 const wait=ms=>page.waitForTimeout(ms)
 const ready=async()=>{
   await page.waitForSelector('#load',{state:'hidden',timeout:65000})
   await page.waitForSelector(flat?'#aerial':'#view')
   assert.deepEqual(errors,[])
 }
 const visible=(id,label)=>page.waitForFunction(([id,label])=>{
   const node=document.querySelector(id)
   return node?.getClientRects().length&&node.textContent.includes(label)
 },[id,label])
 async function photo(id,clean=false){
   if(shots)await page.screenshot({path:shots+'/'+name+'-'+id+'.jpg',quality:92,style:clean?'#hud,#perf{visibility:hidden}':''})
 }
 async function held(key,dir,ms){
   if(touch){
     const {x,y,width,height}=await page.locator('[data-key='+dir+']').boundingBox()
     const finger={x:x+width/2,y:y+height/2,id:1}
     await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[finger]})
   }else await page.keyboard.down(key)
   await wait(ms)
   if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   else await page.keyboard.up(key)
   await wait(315)
 }
 const speak=async word=>{
   await visible('#speak',word)
   await action('q','#speak');await wait(190)
 }
 const answer=async i=>{
   await page.waitForSelector('#answers button:nth-child('+i+')')
   await action(String(i),'#answers button:nth-child('+i+')')
 }
 const menu=()=>action('Escape','#pause')
 const world=()=>action('t','#clock')
 const url=offline?pathToFileURL('Brisa.html'):new URL('index.html',base)
 url.searchParams.set('mision','telon')
 try{
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:60000})
   await ready();await wait(1150);await photo('taquilla')
   await speak('Entrar');await page.waitForSelector('#hud.inside')
   await wait(1350);await photo('butacas',true)
   await held('w','up',780)
   await speak('Júlia');await visible('#character','Júlia');await photo('julia')
   await answer(1)
   await held('a','left',581);await held('w','up',492)
   await speak('luces');await answer(1)
   await visible('#role','nuevo');await photo('secuencia')
   for(const i of [3,1,2,1])await answer(i)
   await visible('#jobNo','1 / 3');await wait(2260)
   await photo('estreno',true)
   await action('e','#exit');await page.waitForSelector('#hud.inside',{state:'detached'})
   await menu();await visible('#count','1 /');await visible('#cash','160')
   await photo('misiones')
   await hit('[data-mission=lata]');await speak('Entrar')
   await wait(1280);await photo('vestibulo',true)
   await held('w','up',3080);await speak('Mar');await visible('#character','Mar');await photo('mar')
   await answer(1);await held('d','right',655);await held('w','up',1970)
   await speak('consigna');await answer(1)
   await visible('#toast','llave');await speak('consigna');await answer(2)
   await visible('#task','Sal a la calle');await wait(1980);await photo('consigna',true)
   await action('e','#exit');await visible('#task','Sube al coche')
   await action('e','#exit');await visible('#carKey','Levante')
   await visible('#task','Aparca junto al teatro')
   await held('w','up',750);assert.ok(Number(await page.textContent('#km'))>6)
   await held('Space','brake',750);await visible('#km','000')
   await photo('rumbo')
   for(const car of fleet.slice(1).concat(fleet[0])){
     await action('l','#carKey')
     await hit('[data-car='+car.id+']')
     await hit('[data-color="'+car.color+'"]')
     assert.ok(await page.locator('#takeCar').isEnabled(),await page.textContent('#garageHint'))
     await wait(250);await photo('garaje-'+car.id)
     await hit('#takeCar')
     await visible('#carKey',car.name)
     await held('w','up',462)
     assert.ok(Number(await page.textContent('#km'))>2)
     await held('Space','brake',460);await visible('#km','000')
     await photo('coche-'+car.id,true)
     if(!flat){
       if(touch)for(let i=0;i<3;i++)await hit('#cam')
       else await press('v')
       await wait(380);await photo('cabina-'+car.id,true)
       await action('v','#cam')
     }
   }
   await world();await hit('[data-place=moll]');await wait(1320)
   await photo('galeria',true);await held('w','up',786)
   await speak('Vicent');await photo('vicent');await answer(1)
   if(touch){
     for(const [width,height] of [[320,640],[390,844]]){
       await page.setViewportSize({width,height});await wait(380)
       await photo('vertical-'+width)
       await menu();await hit('[data-tab=garage]');await wait(150)
       assert.equal(await page.evaluate(()=>document.querySelector('#pages').scrollWidth<=document.querySelector('#pages').clientWidth),true)
       await photo('garaje-'+width);await hit('#resume')
     }
   }
   await world();await hit('[data-place=estacion]')
   await wait(800);await photo('estacion')
   assert.equal(new URL(page.url()).searchParams.get('interior'),'estacion')
   await page.reload({waitUntil:'domcontentloaded',timeout:60000});await ready()
   await visible('#jobNo','2 / 3')
   await menu();await visible('#count','1 /');await visible('#cash','160')
   assert.deepEqual(errors,[])
   console.log(name,offline?'archivo sin red':base,'· sellos 2/3 · teatro, estación, galería y cuatro coches · sin errores')
 }catch(error){
   console.log(name,errors,await page.evaluate(()=>['jobNo','task','character','line','speak','toast','garageHint'].map(id=>document.getElementById(id)?.textContent)))
   await photo('fallo')
   throw error
 }finally{await page.close()}
}
try{
 await run(false)
 await run(true)
 await run(false,true)
}finally{await browser.close()}
