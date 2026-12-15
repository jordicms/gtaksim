// Walk using public controls. Advancing animation frames also exercises
// the slow-frame limit. No scene, coordinates or clock in the game are set.
import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'

import {tripGroups} from '../src/trips.js'
export async function checkWalk(options){
 const {stops,group,route,link,tour,start,end,shop:initial,distance,short}=options
 const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
 const folder=process.env.BRISA_CAPTURAS
 if(folder)await mkdir(folder,{recursive:true})
 const executablePath=process.env.BRISA_CHROME
 const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
 async function walk(touch){
  const mode=touch?'Eco':'Alta',errors=[]
  const file=touch&&!process.env.BRISA_TACTIL_WEB
  const normal=touch?{width:844,height:390}:{width:1280,height:720}
  const page=await browser.newPage({viewport:normal,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
  const clock=new Date('2026-03-01T10:00:00Z')
  await page.clock.install({time:clock})
  const url=file?pathToFileURL('Brisa.html'):new URL('index.html',base)
  if(file)await page.context().setOffline(true)
  if(touch)url.searchParams.set('vista',initial)
  else url.searchParams.set('ruta',route)
  url.searchParams.set('fps','')
  await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
  page.on('pageerror',err=>errors.push(String(err)))
  page.on('request',r=>{if(file&&/^https?:/.test(r.url()))errors.push(r.url())})
  page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|GL_OUT_OF_MEMORY|GLSL.*ERROR/.test(m.text()))errors.push(m.text().slice(-420))})
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
  const content=id=>page.textContent('#'+id)
  const key=k=>page.keyboard.press(k)
  const hit=async selector=>{
    const p=await page.evaluate(selector=>{
      const node=document.querySelector(selector)
      if(!node)return null
      node.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
      const b=node.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2
      return {x,y,found:node.contains(document.elementFromPoint(x,y))}
    },selector)
    assert.ok(p?.found,mode+' no puede pulsar '+selector+' '+JSON.stringify(p))
    if(touch)await page.touchscreen.tap(p.x,p.y)
    else await page.mouse.click(p.x,p.y)
  }
  async function steps(n=3){
    for(let i=0;i<n;i++)await page.clock.fastForward(100)
  }
  async function photo(name,hud=false){
    if(folder)await page.screenshot({path:folder+'/'+mode+'-'+name+'.jpg',quality:94,style:hud?'':'#hud,#perf{display:none!important}'})
  }
  const action=(code,sel)=>touch?hit(sel):key(code)
  const pause=()=>action('g','#objective')
  const replay=()=>action('3','#answers button:nth-child(3)')
  try{
    console.log(mode,file?'HTML sin red':'Web',browser.version())
    await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:85000})
    await page.waitForSelector('#load',{state:'hidden',timeout:78000})
    await page.clock.pauseAt(new Date(+clock+600000))
    assert.deepEqual(errors.slice(0,4),[])
    if(touch){
      await hit('#tripKey');await steps()
      await hit('[data-group="'+group+'"]');await steps()
      assert.equal(await page.locator('#stops [data-vista]').count(),tripGroups[group].length)
      for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
        await page.setViewportSize({width,height});await steps()
        await page.locator(link).scrollIntoViewIfNeeded()
        const box=await page.locator(link).boundingBox()
        assert.ok(box&&box.x>=0&&box.x+box.width<=width&&box.y>=0&&box.y+box.height<=height,JSON.stringify(box))
        await photo('menu-'+width,true)
      }
      await hit(link)
    }
    await steps()
    assert.match(await content('jobName'),start)
    if(!file)assert.equal(new URL(page.url()).searchParams.get('ruta'),route)
    await pause();await steps()
    assert.match(await content('jobNo'),/Parada/)
    const still=[await content('time'),await content('meters')]
    await steps(19)
    assert.deepEqual([await content('time'),await content('meters')],still)
    await pause();await steps()
    if(touch){await hit('#tourRun');await steps();assert.equal(await content('tourRun'),'Andar')}
    const seen=new Set(),pictures=new Set()
    for(let i=0;i<2600;i+=4){
      if(await page.locator('#dialog').isVisible())break
      const m=distance-parseInt(await content('meters'),10)
      const title=await content('jobName'),index=stops.findIndex(t=>t[1]===title)
      assert.ok(index>=0,mode+' fuera del paseo en '+m+' m · '+title)
      const [begin,,,focus,until,from=begin]=stops[index]
      const shop=Array.isArray(focus)?'tramo-'+index:focus
      if(!seen.has(title)){
        seen.add(title)
        console.log(m,title,await content('time'))
      }
      if(shop&&m>=(short?Math.min(from+10,from+(until-from)*.42):Math.min(until-6,from+13))&&!pictures.has(shop)){
        await photo(shop)
        if(index===0||index===10||index===19||index===21)await photo(shop+'-hud',true)
        pictures.add(shop)
      }
      await steps(4)
    }
    assert.deepEqual([...seen],stops.map(t=>t[1]))
    assert.match(await content('character'),end)
    await photo('llegada',true)
    await replay();await steps()
    assert.match(await content('jobName'),start)
    await action('e','#exit');await steps()
    assert.notEqual(await content('jobNo'),'Ruta guiada')
    if(!file)assert.equal(new URL(page.url()).searchParams.has('ruta'),false)
    await action('t','#clock');await steps()
    await hit(tour);await steps()
    assert.match(await content('jobName'),start)
    assert.deepEqual(errors.slice(0,4),[])
    console.log(mode,seen.size,'tramos, pausa, llegada, repetición y salida')
  }finally{await page.close()}
 }
 try{
  await walk(false)
  await walk(true)
 }finally{await browser.close()}
}
