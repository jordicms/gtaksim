// End-to-end test of the public controls. The long version drives and walks
// on the browser's own clock, without position overrides or extra game hooks.
import {chromium} from 'playwright-core'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const args=process.argv.slice(2)
const full=args.includes('--completo')
const rounds=Number(args.find(arg=>arg.startsWith('--rondas='))?.slice(9)??1)
assert.ok(Number.isInteger(rounds)&&rounds>=1&&rounds<=20,'Usa entre 1 y 20 rondas')
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
console.log('Chrome',browser.version(),full?rounds+' rondas completas':'Controles')

async function check(touch,flat=false){
 const name=flat?'Cenital':touch?'Eco':'Alta'
 const errors=[],offline=touch&&!process.env.BRISA_TACTIL_WEB
 const normal=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport:normal,isMobile:touch,hasTouch:touch,deviceScaleFactor:touch?2:1,acceptDownloads:true})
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
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|GL_OUT_OF_MEMORY|WebGL.*ERROR/.test(m.text()))errors.push(m.text().slice(-270))})
 page.on('request',r=>{if(offline&&/^https?:/.test(r.url()))errors.push(r.url())})
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 const press=key=>page.keyboard.press(key)
 const hit=selector=>touch?page.tap(selector):page.click(selector)
 const action=(key,button)=>touch?hit(button):press(key)
 const wait=ms=>page.waitForTimeout(ms)
 const content=id=>page.textContent('#'+id)
 const has=(id,text)=>page.locator('#'+id).filter({hasText:text}).waitFor()
 const photo=async id=>{if(shots)await page.screenshot({path:shots+'/'+name+'-'+id+'.jpg',quality:90})}
 const speed=async min=>page.waitForFunction(n=>Number(document.getElementById('km').textContent)>=n,min)
 const checkURL=id=>{
   // Some browsers reject history changes for file: URLs.
   if(!offline)assert.equal(new URL(page.url()).searchParams.get('ruta'),id)
 }
 const world=()=>action('t','#clock')
 const stop=()=>action('g','#objective')
 const pace=()=>action('x','#tourRun')
 async function open(id){
   const url=offline?pathToFileURL('Brisa.html'):new URL('index.html',base)
   url.searchParams.set('ruta',id)
   url.searchParams.set('coche','serra')
   if(!flat){
     url.searchParams.set('fps','')
     url.searchParams.set('fisica','rapier')
   }
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:85000})
   await page.waitForSelector('#load',{state:'hidden',timeout:65000})
   await page.waitForSelector(flat?'#aerial':'#view')
   assert.deepEqual(errors,[])
   checkURL(id)
 }
 async function controls(){
   await open('villas')
   await has('jobNo','Ruta guiada');await has('gear','A pie')
   await has('km','014');await pace();await speed(24)
   await stop();await has('jobNo','Parada libre');await has('km','000')
   const time=await content('time'),distance=await content('meters')
   await wait(1600)
   assert.equal(await content('time'),time)
   assert.equal(await content('meters'),distance)
   if(touch){
     for(const width of [320,390]){
       await page.setViewportSize({width,height:width===320?640:844})
       await page.locator('#toast').waitFor({state:'hidden'})
       await wait(420);await photo('parada-'+width)
       const clipping=await page.locator('#touch button:visible').evaluateAll(nodes=>
         nodes.filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.textContent))
       assert.deepEqual(clipping,[])
       assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
     }
     await page.setViewportSize(normal)
   }
   await stop();await speed(24);await pace();await has('km','014')
   await action('e','#exit');await has('jobNo','Paseo libre')
   checkURL(null)
   await world()
   await page.locator('#guided').scrollIntoViewIfNeeded()
   assert.ok(await page.locator('#tourReports').isHidden())
   await photo('ciudad')
   await hit('#driveTour');await has('jobName','La Ratlla');await speed(40)
   checkURL('costa')
   if(!flat)await has('perf','Rapier')
   await stop();await has('jobNo','Parada libre');await has('km','000')
   await action('c','#cam');await photo('detenido')
   await stop();await speed(25)
   if(touch){
     const {x,y,width,height}=await page.locator('#pedal').boundingBox()
     const point={x:x+width/2,y:y+height/2,id:1}
     await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]})
     await has('jobNo','Paseo')
     await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   }else{
     await page.keyboard.down('ArrowLeft');await has('jobNo','Paseo');await page.keyboard.up('ArrowLeft')
   }
   checkURL(null)
   await world();await hit('#walkTour')
   await has('jobName','Paseo marítimo');await has('km','014')
   checkURL('villas')
   await action('Escape','#pause');await hit('[data-mission=lata]')
   await has('jobNo','Misión')
   checkURL(null)
   console.log(name,offline?'archivo sin red':'web','inicio, paradas, ritmo, reanudación, salida, cambio de ruta y misión')
 }
 async function download(id,round){
   const [file]=await Promise.all([page.waitForEvent('download'),hit('#'+id+'Download')])
   assert.equal(file.suggestedFilename(),'Brisa-'+id+'.json')
   assert.equal(await file.failure(),null)
   if(shots)await file.saveAs(shots+'/'+name+'-'+round+'-'+id+'.json')
   const report=JSON.parse(await readFile(await file.path(),'utf8'))
   const {sections,quality,route,model,distance,simulationSeconds,seconds,frames,fps,medianMs,p95Ms,p99Ms,over50Ms,maxDeviation}=report
   const walk=id==='villas'
   assert.equal(route,id)
   assert.equal(model,'Serra')
   assert.deepEqual(quality,[name])
   assert.equal(distance,walk?1869:4456)
   assert.equal(sections.length,walk?9:17)
   assert.equal(sections.at(-1).metres,distance)
   assert.equal(frames,sections.reduce((n,s)=>n+s.frames,0))
   assert.ok(simulationSeconds>(walk?255:340)&&simulationSeconds<(walk?515:430))
   assert.ok(seconds>simulationSeconds-4)
   assert.ok(medianMs<=p95Ms&&p95Ms<=p99Ms)
   assert.ok(maxDeviation<.7)
   for(const s of sections){
     assert.ok(s.frames>0&&s.fps>0)
     assert.equal(s.engine,walk?'A pie':'Rapier')
     assert.ok(s.geometryCount>0&&s.textureCount>0&&s.sectors>0)
     assert.equal(s.misses,0)
   }
   console.log(name,round,id,{simulationSeconds,seconds,frames,fps,medianMs,p95Ms,p99Ms,over50Ms,maxDeviation})
 }
 const samples=[]
 async function memory(round,where){
   // Collect only between stages, when the arrival panel freezes the game.
   await cdp.send('HeapProfiler.collectGarbage')
   const {usedSize,backingStorageSize}=await cdp.send('Runtime.getHeapUsage')
   const mib=n=>+(n/1048576).toFixed(2)
   const m={round,where,jsMiB:mib(usedSize),backingMiB:mib(backingStorageSize)}
   samples.push(m)
   console.log(name,m)
   if(shots)await writeFile(shots+'/'+name+'-memoria.json',JSON.stringify(samples,null,2))
 }
 async function arrive(round,id){
   const start=Date.now()
   let last=''
   while(Date.now()-start<1000000){
     await wait(1800)
     const [a,b,c,dialog,damage,paused]=await page.evaluate(()=>{
       const el=id=>document.getElementById(id)
       return [el('jobName').textContent,el('meters').textContent,el('jobNo').textContent,
         !el('dialog').hidden,el('damage').textContent,!el('menu').hidden]
     })
     assert.deepEqual(errors,[])
     assert.ok(!damage&&!paused)
     if(dialog)break
     assert.equal(c,'Ruta guiada',a+' · '+b)
     if(a!==last){
       console.log(name,round,id,Math.round((Date.now()-start)/1000)+' s',a,b)
       last=a
     }
   }
   await has('character',id==='costa'?'Fin de la avenida':'Llegada a Voramar')
   await has('km','000')
   await photo(round+'-'+id)
   await memory(round,id)
   checkURL(null)
 }
 async function complete(){
   await open('costa')
   for(let round=1;round<=rounds;round++){
     if(round>1)await hit('#driveTour')
     await has('jobNo','Ruta guiada')
     await speed(38)
     await has('perf','Rapier')
     checkURL('costa')
     await arrive(round,'costa')
     await action('1','#answers button:first-child')
     await has('jobNo','Ruta guiada')
     await has('km','014')
     checkURL('villas')
     if(!args.includes('--andar')){await pace();await speed(24)}
     await arrive(round,'villas')
     await action('2','#answers button:nth-child(2)')
     await has('jobNo','Paseo')
     await page.locator('#gear').filter({hasText:'Punto muerto'}).waitFor()
     await world();await page.locator('#reports').scrollIntoViewIfNeeded()
     await photo(round+'-resumen')
     for(const id of ['costa','villas'])await download(id,round)
   }
 }
 try{
   if(full)await complete()
   else await controls()
   assert.deepEqual(errors,[])
 }catch(e){
   console.error(name,page.url(),errors)
   await photo('error').catch(()=>{})
   throw e
 }finally{await page.close()}
}
try{
 if(!args.includes('--eco'))await check(false)
 if(!args.includes('--alta'))await check(true)
 if(!full&&!args.includes('--alta')&&!args.includes('--eco'))await check(false,true)
}finally{await browser.close()}
