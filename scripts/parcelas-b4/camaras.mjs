// Run from the game checkout to photograph, after npm run build.
// The default list lives next to this tool, including when taking
// pictures of a previous checkout. Nothing is written to either checkout.
import {strict as assert} from 'node:assert'
import {readFile,mkdtemp,writeFile,unlink} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {pathToFileURL} from 'node:url'
import {build} from 'esbuild'
import {sinListas} from '../listas.mjs'
import {chromium} from 'playwright-core'
import {watch} from '../graphics/browser.mjs'

// For development, an external list of arrivals can be frozen before
// applying an intervention. The default replays the published contact sheet.
const input=process.env.BRISA_PUNTOS
const file=new URL('../../docs/fidelidad/parcelas/b4/vistas.js',import.meta.url)
const records=JSON.parse(input?await readFile(input,'utf8'):(await readFile(file,'utf8')).split('const pares=')[1])
const names=process.argv.slice(2)
const complete=names[0]==='--serie'
if(complete)names.shift()
if(!names.length||names.includes('--help')){
 console.log('node scripts/parcelas-b4/camaras.mjs [--serie] 41-querol   (o --todas)')
 process.exit(0)
}
const all=names.length===1&&names[0]==='--todas'
const selected=all?records:records.filter(v=>names.includes(v.id))
const requested=new Set(selected.map(v=>v.id))
if(!all)for(const id of names)assert.ok(selected.some(v=>v.id===id),'Vista desconocida '+id)

// Like scripts/fidelidad/perspectivas.mjs, replace the bundled script
// only in a temporary page. Keep the actual camera, terrain and stream.
const html=await readFile('Brisa.html','utf8')
const options={plugins:[sinListas],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'}
const bundle=async entry=>(await build({...options,...entry})).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
const original=await bundle({entryPoints:['src/main.js']})
assert.ok(html.includes(original)&&html.indexOf(original)===html.lastIndexOf(original),
 'Brisa.html no coincide con esta copia del juego. Ejecuta npm run build en ella.')
// Count submitted triangles in one settled frame. This observer is present
// only in the temporary diagnostic page and never ships in Brisa.
const profile=process.env.BRISA_DESGLOSE
const inspect=profile?`
 let draws=[],original
 const restore=()=>{
   if(original)view.renderer.renderBufferDirect=original
   const rows={}
   for(const [name,n] of draws){
     if(n===0)continue
     const v=rows[name]??=[0,0]
     v[0]+=n;v[1]++
   }
   return rows
 }
 const start=renderer=>{
   if(original)renderer.renderBufferDirect=original
   draws=[]
   original=renderer.renderBufferDirect
   renderer.renderBufferDirect=function(camera,scene,g,m,o,group){
     const before=this.info.render.triangles
     // Three resets its counters between a shadow update and the view.
     if(before===0)draws.length=0
     const result=original.call(this,camera,scene,g,m,o,group)
     const name=o.name||o.parent?.name||g.name||m.name||(o.isInstancedMesh?'instancias '+(g.index?.count??g.attributes.position.count)/3:m.type)
     draws.push([name,this.info.render.triangles-before])
     return result
   }
 }`:''
const contents=await readFile('src/main.js','utf8')+`
window.captureLot=async(t)=>{
 ${inspect}
 jump(s,t);resetCamera();lastTrip=-1;keys={};cam=t.mode;lift=t.lift;orbit=0
 if(high!==t.high){high=t.high;resize()}
 s.t=0;s.tick(.01);hud();if(paused)resume()
 for(let n=0,stable=0;n<2500;n++){
   await new Promise(resolve=>requestAnimationFrame(resolve))
   const {camera,renderer,stream}=view
   const {pending,queued,waiting,blocks}=stream.stats()
   stable=pending||queued||waiting?0:stable+1
   ${profile?'if(stable===8)start(renderer)':''}
   if(stable===9)return {
     ${profile?'draws:restore(),':''}
     time:s.time,high,xz:s.player(),angle:s.angle,cam,orbit,lift,
     p:camera.position.toArray(),rot:camera.quaternion.toArray(),fov:camera.fov,
     quality:$('view').dataset.graphics,dimensions:[$('view').width,$('view').height],
     stats:[renderer.info.render.triangles,renderer.info.render.calls,blocks]
   }
 }
 throw Error('Carga sin estabilizar en '+t.id)
}
`
const script=await bundle({stdin:{contents,resolveDir:resolve('src'),loader:'js'}})
const folder=process.env.BRISA_SALIDA||await mkdtemp(join(tmpdir(),'brisa-b4-'))
const pageFile=join(folder,'copia.html')
console.log(folder)
console.log('Vista · Triángulos / llamadas / sectores')
if(!all&&!complete)console.log('Recorrido corto. Para repetir los sectores anteriores usa --serie.')
await writeFile(pageFile,html.replace(original,()=>script))

async function series(browser,items){
 const page=await browser.newPage({viewport:{width:1376,height:774},deviceScaleFactor:1})
 const check=watch(page)
 page.setDefaultTimeout(190000)
 try{
   await page.context().setOffline(true)
   await page.addInitScript(()=>{
     const raf=window.requestAnimationFrame.bind(window)
     window.requestAnimationFrame=f=>raf(t=>f(window.stillFrame?100:t))
   })
   // The loading animation needs its own clock. Freeze only the visit.
   await page.goto(pathToFileURL(pageFile).href+'?vista=plaza',{waitUntil:'domcontentloaded'})
   await page.waitForSelector('#load',{state:'hidden',timeout:360000})
   await page.evaluate(()=>{window.stillFrame=true})
   check()
   await page.addStyleTag({content:'#hud,#perf{display:none!important}'})
   for(const profile of ['Alta','Eco']){
     console.log(profile,items.length,'vistas desde',items[0].id)
     // Same out-of-town start before both passes to unload the last street.
     await page.evaluate(t=>window.captureLot(t),{point:[-5456.96,-8.11],walk:[-5462,-2],
       look:-1.78,lift:.166,mode:3,time:615,high:profile==='Alta'})
     for(const {id,arrival,views} of items){
       const {stats,...reference}=views?.[profile]||{}
       const {cam:mode,xz,angle:look,lift,high}=reference
       const t=views?{...arrival,id,mode,look,lift,high,walk:mode?xz:undefined}:{...arrival,id,high:profile==='Alta'}
       const {stats:counts,draws,...actual}=await page.evaluate(v=>window.captureLot(v),t)
       check()
       const label=id+(t.high?'':'-eco')
       assert.equal(actual.cam,t.mode,label)
       assert.equal(actual.high,t.high,label)
       assert.equal(actual.quality,'mejorados',label)
       assert.ok(Math.abs(actual.time-t.time)<.05,label)
       if(views)assert.deepEqual(actual,reference,label+' · la cámara ha cambiado')
       if(!requested.has(id))continue
       const path=join(folder,label)
       if(draws){
         assert.equal(Object.values(draws).reduce((s,[n])=>s+n,0),counts[0],label+' · triángulos')
         await writeFile(path+'.coste.json',JSON.stringify(draws)+'\n')
       }
       await page.screenshot({path:path+'.jpg',quality:94})
       await writeFile(path+'.json',JSON.stringify({...actual,stats:counts})+'\n')
       if(views&&(all||complete)&&counts[2]!==stats[1][2])console.warn(label,'· antes se cargaron',stats[1][2],'sectores')
       console.log(label,counts.join(' / '))
     }
   }
   check()
 }finally{await page.close()}
}

try{
 const executablePath=process.env.BRISA_CHROME
 const args=['--enable-gpu']
 if(process.platform==='darwin')args.push('--use-angle=metal')
 const browser=await chromium.launch({executablePath,channel:executablePath?undefined:'chrome',
   args,headless:true,timeout:190000})
 try{
   if(all||complete){
     // Loading and unloading depend on previous stops. Mirror the
     // original order and group size, Alta before Eco.
     const groups=Object.groupBy(records,v=>v.group||v.sector)
     for(const group of Object.values(groups))while(group.length){
       const batch=group.splice(0,40)
       if(batch.some(row=>requested.has(row.id)))await series(browser,batch)
     }
   }else await series(browser,selected)
 }finally{await browser.close()}
}finally{await unlink(pageFile)}
console.log(selected.length,input?'cámaras guardadas en Alta y Eco':'cámaras coincidentes en Alta y Eco')
