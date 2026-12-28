// End-to-end flight using only player controls. Default runs advance
// the browser clock, never the game state. --real counts actual frames.
import {chromium} from 'playwright-core'
import {finger,press} from './palancas.mjs'
import {mkdir,writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {timings} from '../src/tourMeter.js'
import {sightseeing} from '../src/airPath.js'
const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
const real=process.argv.includes('--real')
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
async function check(mode){
 const touch=mode!=='Alta',flat=mode==='Cenital',errors=[]
 const file=touch&&!process.env.BRISA_TACTIL_WEB
 const normal=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport:normal,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
 const cdp=await page.context().newCDPSession(page)
 const clock=new Date('2026-03-01T10:00:00Z')
 if(!real)await page.clock.install({time:clock})
 const url=file?pathToFileURL('Brisa.html'):new URL('index.html',base)
 if(file)await page.context().setOffline(true)
 if(flat)await page.addInitScript(()=>{
   const original=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(type,...args){
     return type==='webgl2'?null:original.call(this,type,...args)
   }
 })
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
 page.on('pageerror',err=>errors.push(String(err)))
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|GL_OUT_OF_MEMORY|GLSL.*ERROR/.test(m.text()))errors.push(m.text().slice(-420))})
 page.on('request',r=>{if(file&&/^https?:/.test(r.url()))errors.push(r.url())})
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 const content=id=>page.textContent('#'+id)
 const key=k=>page.keyboard.press(k)
 const aim=async selector=>{
   const point=await page.evaluate(selector=>{
     const node=document.querySelector(selector)
     if(!node)return null
     node.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
     const b=node.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2
     return {x,y,found:node.contains(document.elementFromPoint(x,y))}
   },selector)
   assert.ok(point?.found,mode+' no puede pulsar '+selector+' '+JSON.stringify(point))
   return {x:point.x,y:point.y}
 }
 async function hit(selector){
   const {x,y}=await aim(selector)
   if(touch)await page.touchscreen.tap(x,y)
   else await page.mouse.click(x,y)
 }
 async function steps(n){
   if(real)return page.waitForTimeout(100*n)
   for(let i=0;i<n;i++)await page.clock.fastForward(100)
 }
 async function hold(control,n){
   if(touch){
     const point=await finger(page,control)
     await press(cdp,point)
     await steps(n)
     await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   }else{
     const code={up:'w',right:'d',left:'a',down:'s',run:'Shift'}[control]
     await page.keyboard.down(code);await steps(n);await page.keyboard.up(code)
   }
 }
 const action=(code,selector)=>touch?hit(selector):key(code)
 async function photo(name,hud=false){
   if(shots&&!real)await page.screenshot({path:shots+'/'+mode+'-'+name+'.jpg',quality:94,style:hud?'':'#hud,#perf{display:none!important}'})
 }
 async function until(id,expected,seconds,step=5){
   for(let j=0;j<=seconds*10;j+=step){
     if(expected.test(await content(id)))return
     await steps(step)
   }
   assert.fail(mode+' · '+id+' · '+expected+' · '+(await content(id))+' · '+await content('jobName'))
 }
 async function layout(stage){
   if(!touch||flat||real)return
   for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
     await page.setViewportSize({width,height})
     await page.waitForTimeout(95)
     await steps(6)
     await photo(stage+'-'+width,true)
     const problems=await page.evaluate(()=>{
       const nodes=[...document.querySelectorAll('#exit,#hand,#cam,.stick,[data-key],#speak,#objective,#answers button')]
       const list=[]
       // El margen invisible que alarga las palancas sale del círculo a propósito: no es texto cortado.
       const margen=[...document.querySelectorAll('.stick .reach')]
       for(const r of margen)r.style.display='none'
       for(const el of new Set(nodes)){
         const {x,y,width,height}=el.getBoundingClientRect()
         if(!width||!height||el.closest('[inert]'))continue
         if(x<-.5||x+width>innerWidth+.5||y<-.5||y+height>innerHeight+.5||
            el.scrollWidth>el.clientWidth+1||!el.contains(document.elementFromPoint(x+width/2,y+height/2)))list.push(el.id||el.textContent)
       }
       if(document.documentElement.scrollWidth>innerWidth)list.push('página')
       // El botón no pisa lo que tiene a los lados.
       const caja=id=>document.getElementById(id).getBoundingClientRect(),q=caja('speak')
       if(q.width)for(const id of ['speed','mapKey']){const o=caja(id);if(o.width&&q.x<o.right&&q.right>o.x&&q.y<o.bottom&&q.bottom>o.y)list.push('speak sobre '+id)}
       for(const r of margen)r.style.display=''
       return list
     })
     assert.deepEqual(problems,[],stage+' · '+width+' · '+problems)
   }
 }
 async function startWatch(){
   await page.evaluate(()=>{
     const samples=[]
     let last
     function frame(now){
       if(last!==undefined)samples.push([document.getElementById('jobName').textContent,now-last])
       last=now;requestAnimationFrame(frame)
     }
     requestAnimationFrame(frame)
     window.flightReport=samples
   })
 }
 async function report(){
   const samples=await page.evaluate(()=>window.flightReport)
   const all=timings(),sections=[]
   let title,part
   for(const [name,dt] of samples){
     if(title!==name){
       if(part)sections.push({name:title,...part.report()})
       title=name;part=timings()
     }
     part.add(dt);all.add(dt)
   }
   sections.push({name:title,...part.report()})
   const data={quality:mode,chrome:browser.version(),...all.report(),sections}
   console.log(JSON.stringify(data))
   if(shots)await writeFile(shots+'/'+mode+'-vuelo.json',JSON.stringify(data,null,2))
 }
 const answer=()=>action('1','#answers button:first-child')
 try{
   console.log(mode,file?'HTML sin red':'Web',real?'Reloj del navegador':'Controles')
   const direct=touch&&!flat
   if(flat)url.searchParams.set('punto','1616,5955')
   else if(direct)url.searchParams.set('destino','26')
   else url.searchParams.set('ruta','aeroclub')
   url.searchParams.set('coche','pinar')
   if(!touch)url.searchParams.set('fps','')
   if(direct)url.searchParams.set('fisica','rapier')
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:85000})
   await page.waitForSelector('#load',{state:'hidden',timeout:78000})
   if(!real)await page.clock.pauseAt(new Date(+clock+600000))
   assert.ok(await page.locator(flat?'#aerial':'#view').isVisible())
   assert.deepEqual(errors.slice(0,4),[])
   if(touch){
     assert.match(await content('jobName'),/Aeròdrom del Pinar/)
     assert.match(await content('meters'),/^1[.,]7.*km/)
     await hit('#mapKey');await steps(2)
     assert.match(await content('travel'),/Ratlla/)
     await photo('mapa',true);await hit('#travel');await steps(2)
     assert.match(await content('meters'),/^1[.,]7.*km/)
     await hit('#clock');await steps(2);await hit('#airTour');await steps(2)
   }
   assert.match(await content('jobName'),/La Ratlla/)
   if(!flat)assert.equal(await page.locator('#view').getAttribute('data-roofs'),null)
   if(!file)assert.equal(new URL(page.url()).searchParams.get('ruta'),'aeroclub')
   if(real)await startWatch()
   await steps(74);await photo('serradal')
   await steps(398);await photo('gurugu')
   await steps(449);await photo('puerta')
   await until('character',/Aeròdrom del Pinar/,20)
   await photo('aparcamiento',true)
   await layout('entrada')
   await answer();await steps(37)
   assert.match(await content('gear'),/A pie/)
   await photo('camino')
   await steps(114);await photo('plataforma')
   await until('character',/Avioneta lista/,15)
   await photo('listo',true);await answer();await steps(27)
   assert.match(await content('jobName'),/Avioneta ·/)
   assert.match(await content('task'),/despegar/)
   await layout('cabina')
   await photo('avioneta')
   await photo('mandos',true)
   if(!touch){
     await key('v');await steps(3);await photo('panel')
     await key('g');await steps(140);await photo('rodaje')
     await until('jobName',/Despegue/,18,2)
     await steps(37);await photo('morro')
     await key('v');await steps(56);await photo('salida')
     await until('jobName',/Gurugú/,10)
     for(const [i,[,,place]] of sightseeing.entries()){
       await until('jobName',new RegExp(place),60,9)
       console.log(mode,i+1,place,await content('lap'))
       await steps(71)
       await photo('costa-'+String(i+1).padStart(2,'0'))
       if(i===4)await photo('heliopolis',true)
       if(i===4&&process.env.BRISA_PORTADA&&!real)await page.screenshot({path:process.env.BRISA_PORTADA,style:'#hud,#perf{display:none!important}'})
       if(i===10)assert.match(await content('gear'),/Alt\. 1[3-4]\d m/)
     }
     await until('jobName',/Regreso/,45)
   }else{
     await hold('up',2);await steps(8)
     assert.match(await content('jobName'),/Rodaje/)
     await until('jobName',/Despegue/,33,4)
     await until('jobName',/Gurugú/,19,2)
     await hold('right',37)
     assert.match(await content('jobName'),/Vuelo libre/)
     const h=Number((await content('meters')).split(' ')[0])
     await hold('up',60)
     assert.ok(Number((await content('meters')).split(' ')[0])>h+35)
     await hold('left',12);await hold('down',22)
     await layout('pilotar')
     await hold('run',20)
     assert.ok(Number(await content('km'))>166)
     await hit('#speak');await steps(2)
     assert.match(await content('jobNo'),/Paseo guiado/)
     await hit('#speak');await steps(2)
     assert.match(await content('jobName'),/Vuelo libre/)
     await hit('#exit');await steps(3)
     assert.match(await content('jobName'),/Regreso/)
   }
   await until('jobName',/Aproximación/,115,4)
   await steps(93);await photo('aproximacion')
   await steps(113);await photo('pista')
   await until('jobName',/Aterrizaje/,15,1)
   await photo('toma')
   await until('jobName',/Rodaje al aparcamiento/,20)
   await until('jobName',/Avioneta ·/,70)
   if(real)await report()
   assert.equal(await content('km'),'000')
   assert.equal(await content('meters'),'0 m')
   await photo('llegada',true)
   await action('e','#exit');await steps(3)
   assert.equal(await content('gear'),'A pie')
   assert.match(await content('speak'),/Volver al coche/)
   await photo('vuelta',true)
   await action('q','#speak');await steps(4)
   assert.match(await content('jobName'),/Al aparcamiento/)
   await action('x','#tourRun')
   await until('character',/Junto al coche/,25)
   await photo('coche',true);await answer();await steps(4)
   assert.equal(await content('gear'),'Punto muerto')
   await action('j','#tripKey')
   await hit('#tripFilters [data-group="Todos"]')
   await page.locator('#tripSearch').fill('avión')
   await steps(2)
   assert.ok(await page.locator('[data-vista="aeroclub"]').isVisible())
   if(!flat){
     const surface=await page.locator('#view').evaluate(canvas=>({...canvas.dataset}))
     assert.equal(surface.materials,touch?'256':'512')
     assert.equal(surface.roofs,touch?'1024':'2048')
     assert.equal(surface.fields,'ready')
   }
   await photo('busqueda',true)
   await hit('[data-vista="aeroclub"]');await steps(4)
   // El viaje se monta detrás del velo; hasta que se levanta sigue lo de antes.
   for(let j=0;j<60&&await page.locator('#velo.puesto').count();j++)await steps(1)
   assert.equal(await page.locator('#velo.puesto').count(),0,mode+' · el velo no se levanta')
   await steps(3)
   assert.match(await content('meters'),/^1[.,]7.*km/)
   assert.match(await content('jobName'),/Aeròdrom del Pinar/)
   if(!touch)assert.match(await content('perf'),/0 fallos/)
   assert.deepEqual(errors.slice(0,4),[])
   console.log(mode,'De vuelta al coche · 0 errores')
 }catch(error){
   await photo('error',true).catch(()=>{})
   console.log(mode,errors.slice(0,3))
   throw error
 }finally{await page.close()}
}
try{
 const cases=real?['Alta']:['Alta','Eco','Cenital']
 for(const mode of cases)if(!process.env.BRISA_MODOS||process.env.BRISA_MODOS.split(',').includes(mode))await check(mode)
}finally{await browser.close()}
