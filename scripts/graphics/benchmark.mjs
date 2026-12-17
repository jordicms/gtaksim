import {build} from 'esbuild'
import {cpus,release,platform} from 'node:os'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile,writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {launch,serve,watch} from './browser.mjs'
import {distribution,summarize} from '../../src/graphics/diagnostics/metrics.js'

// Add probes only in a measurement build, leaving both releases unchanged.
// Fail loudly if an integration point changed since the last inspection.
function replace(s,match,value){
 if(s.split(match).length!==2)throw Error('Punto de medición ausente o ambiguo: '+match.slice(0,90))
 return s.replace(match,()=>value)
}
const options={entryPoints:['src/main.js'],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'}
const script=async opt=>(await build(opt)).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
const original=await script(options)
const instrumented=await script({...options,plugins:[{name:'diagnostico',setup(b){
 b.onLoad({filter:/\/src\/(main|stream)\.js$/},async({path})=>{
   let contents=await readFile(path,'utf8')
   if(path.endsWith('/stream.js')){
     const mark='build(c.root,c.group,c.x,c.z,SIZE)'
     contents=replace(contents,mark,'const tBuild=performance.now();'+mark+';window.sectorTimes.push(performance.now()-tBuild)')
   }else{
     contents="import {probe} from './graphics/diagnostics/probe.js';import {observeStorage} from './graphics/diagnostics/gpu.js';window.sectorTimes=[];\n"+contents
     contents=replace(contents,'if(gl){','if(gl){const storage=observeStorage(gl)')
     contents=replace(contents,"view.format=grain?'KTX2':'procedural'",`
       view.format=grain?'KTX2':'procedural'
       window.probe=probe(view,s,storage,pose=>{resetCamera();cam=pose.mode;lift=pose.lift},window.sectorTimes)`)
     contents=replace(contents,'const dt=Math.max(0,Math.min(.1,(ms-previous)/1000))',
       'const dt=window.probe.hold?0:Math.max(0,Math.min(.1,(ms-previous)/1000))')
     contents=replace(contents,'const input=touch.input(keys,s.foot&&!s.flight)','const input=touch.input({up:window.probe.accelerate},s.foot&&!s.flight)')
     contents=replace(contents,'requestAnimationFrame(loop)','window.probe.frame(now);requestAnimationFrame(loop)')
     contents=replace(contents,'loop(now)\n brisaLoading.done()','loop(now)\n window.firstFrame=performance.now();brisaLoading.done()')
   }
   return {contents,loader:'js'}
 })
}}]})
const scenes=['centro','ferrandis','horquilla','centro-noche','vitrinas-bayer','vuelo']
const quick=process.argv.includes('--smoke'),frames=quick?12:180,warm=quick?3:40,laps=quick?1:3
const output=process.argv.slice(2).find(a=>a.endsWith('.json'))||'graphics-results.json'
const releaseInfo={}
async function prepare(file){
 const html=await readFile(file,'utf8')
 releaseInfo[file]={bytes:Buffer.byteLength(html),sha256:createHash('sha256').update(html).digest('hex')}
 return replace(html,original,instrumented)
}
const server=await serve(await prepare('web/index.html'))
const report={commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
 platform:platform()+' '+release(),node:process.version+' '+process.arch,cpu:cpus()[0].model,
 start:new Date(),frames,warm,laps,releaseInfo,cases:[]}
let browser
try{
 const file='Brisa-Metrics.html'
 await writeFile(file,await prepare('Brisa.html'))
 browser=await launch()
 report.chrome=browser.version()
 for(const [mode,offline] of [['Alta',false],['Eco',true],['Eco',false],['Alta',true]]){
   const touch=mode==='Eco',viewport=touch?{width:844,height:390}:{width:1280,height:720}
   const page=await browser.newPage({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
   const check=watch(page)
   const cdp=await page.context().newCDPSession(page)
   if(offline)await page.context().setOffline(true)
   const run={mode,offline,viewport,rows:[]}
   report.cases.push(run)
   console.log(mode,offline?'archivo':'web')
   try{
     await page.goto(offline?pathToFileURL(file).href:server.url,{waitUntil:'domcontentloaded',timeout:90000})
     await page.waitForFunction(()=>window.firstFrame||document.querySelector('#loadAgain')?.hidden===false,null,{timeout:90000})
     check()
     Object.assign(run,await page.evaluate(()=>({system:probe.system,firstFrameMs:firstFrame,
       instrumentedHTML:performance.getEntriesByType('navigation')[0].encodedBodySize})))
     console.log(run.firstFrameMs,run.system.renderer)
     for(let lap=1;lap<=laps;lap++)for(const id of scenes){
       const data=await page.evaluate(async([id,n,warm])=>{
         let timer
         const limit=new Promise((_,fail)=>{timer=setTimeout(()=>fail(Error('Muestra agotada '+id)),90000)})
         try{return await Promise.race([probe.sample(id,n,warm),limit])}finally{clearTimeout(timer)}
       },[id,frames,warm])
       check()
       const {sectors,samples,...result}=data
       await cdp.send('HeapProfiler.collectGarbage')
       const {usedSize,backingStorageSize}=await cdp.send('Runtime.getHeapUsage')
       const memory=await page.evaluate(()=>probe.memory())
       const row={lap,id,...result,...summarize(samples),buildMs:sectors.length?distribution(sectors):null,
         count:sectors.length,memory:{usedSize,backingStorageSize,...memory}}
       if(!row.calls.median||!row.triangles.median||!row.stats.worker)throw Error('Faltan datos de WebGL o worker')
       if((id==='centro-noche'||id==='vuelo')&&Math.hypot(...row.from.p.map((v,i)=>v-row.to.p[i]))<.01)throw Error('No hay movimiento')
       if(row.stats.created-row.stats.released!==row.stats.blocks)throw Error('Sectores sin contabilizar')
       run.rows.push(row)
       console.log(lap,id,row.fps,row.ms,row.calls.median,row.triangles.median,Math.round(memory.gpu.total/1048576)+' MiB')
       await writeFile(output,JSON.stringify(report,null,2)+'\n')
     }
     run.resources=await page.evaluate(()=>performance.getEntriesByType('resource').filter(r=>r.name.startsWith('http')).reduce((a,r)=>{
       a.requests++;a.encodedBytes+=r.encodedBodySize;a.transferBytes+=r.transferSize;return a
     },{requests:0,encodedBytes:0,transferBytes:0}))
     if(offline&&run.resources.requests)throw Error('Petición de red en el autónomo')
   }finally{await page.close();check()}
   if(quick&&offline)break
 }
 report.end=new Date()
 await writeFile(output,JSON.stringify(report,null,2)+'\n')
}finally{await browser?.close();server.close()}
