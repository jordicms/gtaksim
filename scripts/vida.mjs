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
 await page.clock.install()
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
   // The same key duration must work even when a test host drops frames.
   const now=await page.evaluate(()=>Date.now())
   await page.clock.pauseAt(new Date(now+1500))
   if(touch){
     const {x,y,width,height}=await page.locator('[data-key='+dir+']').boundingBox()
     const finger={x:x+width/2,y:y+height/2,id:1}
     await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[finger]})
   }else await page.keyboard.down(key)
   const n=Math.ceil(ms/75)
   for(let i=0;i<n;i++)await page.clock.fastForward(Math.round(ms*(i+1)/n)-Math.round(ms*i/n))
   // Read the gauge at the end of the controlled input, before releasing
   // the pedal and returning the clock to the host's variable frame rate.
   const km=Number(await page.textContent('#km'))
   if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   else await page.keyboard.up(key)
   await page.clock.resume()
   await wait(340)
   return km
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
   assert.ok(await held('w','up',750)>6,'Salida de la estación')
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
     const km=await held('w','up',462)
     assert.ok(km>2,car.name+' · '+km+' km/h al acelerar')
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
   // Walk round the table using the same legs as the simulation replay.
   let x=0,z=5.98-.786*2.72,a=0
   async function walk(u,v){
     const heading=Math.atan2(u-x,z-v)
     const turn=Math.atan2(Math.sin(heading-a),Math.cos(heading-a))
     if(Math.abs(turn)>.018)await held(turn<0?'a':'d',turn<0?'left':'right',Math.round(Math.abs(turn)*1000/2.7))
     await held('w','up',Math.round(Math.hypot(u-x,v-z)*1000/2.72))
     x=u;z=v;a=heading
   }
   for(const p of [[1.94,3.54],[2.13,-4.73],[0,-6.25]])await walk(...p)
   await speak('Bartolo');await photo('cima')
   await walk(-4.59,-.84);await speak('pueblo');await photo('pueblo')
   for(const p of [[-2.27,1.04],[2.13,1.12],[4.63,-.52]])await walk(...p)
   await speak('orilla');await visible('#jobNo','3 / 3');await wait(850)
   await photo('triptico',true)
   await world();await hit('[data-place=estacion]')
   await wait(800);await photo('estacion')
   assert.equal(new URL(page.url()).searchParams.get('interior'),'estacion')
   await page.reload({waitUntil:'domcontentloaded',timeout:60000});await ready()
   await visible('#jobNo','3 / 3')
   await menu();await visible('#count','1 /');await visible('#cash','160')
   await hit('#resume')
   await action('e','#exit')
   await world();await photo('ciudad');await hit('[data-door=teatre]')
   await visible('#task','Entra en Teatre')
   await action('e','#exit');await visible('#task','Aparca y baja')
   await action('j','#tripKey');await hit('[data-vista=cruce-bartolo]')
   await speak('Subida');await visible('#jobName','00:00')
   await held('w','up',760);await action('r','#exit')
   await visible('#toast','+5 s');await photo('rescate')
   assert.deepEqual(errors,[])
   console.log(name,offline?'archivo sin red':base,'· sellos 3/3 · teatro, estación, galería, GPS, cuatro coches y salida al Bartolo · sin errores')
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
