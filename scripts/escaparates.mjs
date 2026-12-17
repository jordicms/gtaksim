// Compare every result with the catalogue, then visit a cross-section of
// the town, the hills and the beach with the game's actual controls.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {commerce} from '../src/shopRoutes.js'
import {tripGroups,matchingTrips} from '../src/trips.js'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
async function check(touch){
 const mode=touch?'Eco':'Alta',errors=[]
 const client=touch&& !process.env.BRISA_TACTIL_WEB
 const normal=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport:normal,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
 page.setDefaultTimeout(45000)
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|GL_OUT_OF_MEMORY|CONTEXT_LOST|GLSL.*ERROR/.test(m.text()))errors.push(m.text().slice(-300))})
 page.on('request',r=>{if(client&&r.url().startsWith('http')||r.url().includes('rapier.gz'))errors.push(r.url())})
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 if(client)await page.context().setOffline(true)
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
 const url=client?pathToFileURL('Brisa.html'):new URL('index.html',base)
 url.searchParams.set('vista','local-mamma-luisa');url.searchParams.set('fps','')
 const click=selector=>touch?page.tap(selector):page.click(selector)
 const open=()=>touch?click('#tripKey'):page.keyboard.press('j')
 const search=page.locator('#tripSearch')
 const filter=g=>click('#tripFilters [data-group="'+g+'"]')
 const results=()=>page.locator('#stops [data-vista]').evaluateAll(nodes=>nodes.map(el=>el.dataset.vista))
 const pins=()=>page.locator('#stops [data-gps]').evaluateAll(nodes=>nodes.map(el=>el.dataset.gps))
 const resize=async(width,height)=>page.setViewportSize({width,height})
 const snap=async (name,hud=false)=>{
   if(shots)await page.screenshot({path:shots+'/'+mode+'-'+name+'.jpg',quality:90,style:hud?'':'#hud,#perf{visibility:hidden}'})
 }
 async function size(){
   assert.ok(await page.locator('#pages').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
   assert.ok(await page.locator('#stops .shopChoice').evaluateAll(rows=>rows.every(r=>r.scrollWidth<=r.clientWidth+1)))
 }
 async function arrive(id){
   const t=commerce.find(t=>t.id===id)
   await page.waitForFunction(({id,name})=>document.querySelector('#load').hidden&&document.querySelector('#menu').hidden&&
     new URLSearchParams(location.search).get('vista')===id&&document.querySelector('#street').textContent===name,{id,name:t.shop.sign||t.name})
   assert.equal(await page.textContent('#gear'),'A pie')
   assert.equal(await page.textContent('#quality'),'Calidad '+mode.toLowerCase())
   await page.evaluate(()=>new Promise(resolve=>{
     const meter=document.querySelector('#perf')
     const observer=new MutationObserver(()=>{
       if(/\b0 pendientes/.test(meter.textContent)){
         observer.disconnect();resolve()
       }
     })
     observer.observe(meter,{childList:true})
   }))
   assert.match(await page.textContent('#perf'),/\b0 fallos$/)
   assert.deepEqual(errors.slice(0,4),[])
 }
 try{
   await page.goto(url.href)
   await arrive('local-mamma-luisa')
   await open()
   await filter('Todos')
   assert.equal((await results()).length,tripGroups.Todos.length)
   assert.equal((await pins()).length,commerce.length)
   for(const name of ['Dynamic','Coworking','Dinamic','Plaza de los Dolores Dynamic']){
     await search.fill(name)
     assert.equal((await results())[0],'local-dinamic',name)
   }
   await search.fill('')
   for(const g of ['Comer','Servicios','Pubs','Tiendas']){
     await filter(g)
     assert.deepEqual(await results(),tripGroups[g])
     assert.deepEqual(await pins(),tripGroups[g])
     await size()
   }
   for(const [w,h] of touch?[[320,568],[568,320],[390,844]]:[[1280,720]]){
     await resize(w,h);await filter('Tiendas')
     await search.fill('bayer 26')
     await size()
     assert.ok((await results()).includes('local-veintiseis'))
     await page.locator('[data-vista="local-veintiseis"]').scrollIntoViewIfNeeded()
     await snap('bayer-'+w,true)
     await search.fill('sin resultados 876')
     assert.equal((await pins()).length,0)
     await search.fill('veintiseis')
     assert.deepEqual(await results(),['local-veintiseis'])
   }
   if(touch)await click('#nextTrip')
   else await search.press('Enter')
   await arrive('local-veintiseis')
   await page.setViewportSize(normal)
   await open()
   await filter('Comer')
   await search.fill('heladeria')
   const hits=matchingTrips(tripGroups.Comer,'heladeria')
   assert.deepEqual(await pins(),hits)
   const destination=commerce.find(t=>t.id===hits.at(-1))
   assert.ok(hits.length>1)
   await click('[data-gps="'+destination.id+'"]')
   await page.waitForFunction(label=>document.querySelector('#jobName').textContent===label,destination.shop.sign||destination.name)
   assert.match(await page.textContent('#meters'),/m$/)
   assert.equal(new URL(page.url()).searchParams.has('vista'),false)
   await snap('gps',true)
   for(const key of ['mamma-luisa','red-burger','casal-jove','la-lluna','piropo','el-corb','casa-vicente','casablanca','la-maranya','st-pauli','el-tinglao-pub','el-tinglao','fuit-lounge','abella','oii-sushi','portal-castello-62','centre-de-salut','templat','caravanas-tauro','nanos','lucio','amori-e-sapori','flora-i-fauna','la-manduca','hotel-canada','taste-of-india','farmacia-alfredo-garcia','montesol','la-taverna','la-vina','carmelitano','4-bis-bistro','antonio-mata','bruno','restaurante-azahar','hotel-albades','hotel-sunna','intelier-bonaire','camping-florida','servigroup-trinimar',
     'puente-de-hierro','siomara','siomara-carrer-de-sant-a','salvador-anticuarios','benigraphic','solet','ochentaynueve',
     'piscina-municipal','cafeteria-piscina','pabellon-municipal','lavamac-benicassim',
     'club-montornes','masia-rodriguez',
     'el-refugio','desierto-de-las-palmas','bruno',
     'aquarama','buddha-benicassim','benikarts','kristal-bolera','el-barko',
     'aluminios-soliva','reformamos','morales-air-cooled','benimat-gamma','motorcasim-s-l',
     'almacen-municipal','fobesa','hielos-la-polar','eventos-molimar',
     'enredados','33studio','mitacci','tintoreria-les-torres','aigua-sens','ujibike',
     'aura','istanbul','sedano-interiorismo','kushala',
     'snap','centro-educativo-mediterraneo','clinica-urko-tarrega','mara-brasa','carmelitano',
     'santa-rita','montecasim-i','montecasim-ii','repsol',
     'mundo-mascota','maros-estilistas','vivis','clinica-miguel-gimeno','camping-tauro','la-cabana',
     'hotel-montreal','hotel-bersoca','les-barraques','lopera','intelier-bonaire','intelier-orange',
     'coaliment','hula-hula-bar','thelma','b-i-ptanegra','farmacia-azulmar','tele-y-salva',
     'dinamic','nou-cafe','clinica-miriam-arbas','casa-moldova',
     'autoservicio-heliopolis','casa-sergio','estetica-152','prensa-152','pasteleria-152','frutas-paradis','lucuma-beach',
     'serviverd','forn-garcia','consum-gimeno-tomas','mas-dels-frares','gorilla-box-benicassim','farmacia-m-luz-guimera',
     'el-punto','tacos-3-mexicanos','la-rosa-de-los-vientos','boca-pez','360-on-air','merca-benisol',
     'pizzeria-san-luis','estanco-benisol','bazar-pinilla','marydor','angelo-eurosol','villalmar','stivan',
     'iberian-kebab','la-goldonera','pinguin-s','belumar',
     '2000','tasca-el-pollo-186','alemi','orange-costa-sl','peluqueria-estetica-unisex','cesar-ruiz',
     'bora-bora','columbretes','supermercado-kon-tiki','biblioteca-del-mar-heliopolis','acta2',
     'il-tartufo','sara-tiendas','minim','mares-benicassim','saona','torreon','centro-veterinario-maria-pardo',
     'farmacia-saura','vicente-bayo','giulianis-beach','pizzeria-l-etrusquino','maui-sup-surf','hotel-tramontana','la-garnatxa-del-mar']){
     const id='local-'+key,t=commerce.find(t=>t.id===id)
     await open()
     await filter(t.group)
     await click('[data-vista="'+id+'"]')
     try{
       await arrive(id)
     }catch(error){
       console.error('Llegada',id,mode,page.url(),await page.textContent('#street'),errors.slice(0,4))
       await snap('fallo-'+key,true)
       throw error
     }
     await snap(key)
     if(key==='torreon'||key==='saona'||key==='mares-benicassim'||key==='farmacia-azulmar'||key==='hula-hula-bar'||key==='intelier-orange'||key==='mamma-luisa'||key==='red-burger'||key==='farmacia-alfredo-garcia'||key==='bora-bora'||key==='templat'||key==='il-tartufo'||key==='2000'||key==='tacos-3-mexicanos'||key==='belumar'){
       await click('#clock');await page.fill('#hour','22:20');await click('#apply')
       await page.waitForFunction(()=>document.querySelector('#time').textContent.startsWith('22:'))
       await snap(key+'-noche')
     }
   }
   await open()
   await filter('Servicios');await search.fill('intelier bonaire')
   await click('[data-vista="local-intelier-bonaire"]')
   await arrive('local-intelier-bonaire')
   await open();await filter('Servicios')
   await click('[data-gps="local-intelier-bonaire"]')
   await page.waitForFunction(()=>document.querySelector('#toast').textContent.includes('Has llegado a Intelier Bonaire'))
   assert.deepEqual(errors.slice(0,4),[])
   console.log(mode,client?'sin red':'web',commerce.length,'locales en el menú, filtros, búsqueda, GPS, llegadas y noche')
 }finally{await page.close()}
}
try{
 await check(false)
 await check(true)
}finally{await browser.close()}
