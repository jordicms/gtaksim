import {build} from 'esbuild'
import {cpus,release,platform,loadavg} from 'node:os'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile,writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {relative} from 'node:path'
import {gzipSync} from 'node:zlib'
import {launch,serve,watch} from './browser.mjs'
import {pixels} from './pixels.mjs'
import {candidatePlugin} from './candidate.mjs'
import {trips} from '../../src/trips.js'
import {locations} from '../../src/graphics/diagnostics/scenes.js'
import {distribution,summarize} from '../../src/graphics/diagnostics/metrics.js'

// Add probes only in a measurement build, leaving both releases unchanged.
// Fail loudly if an integration point changed since the last inspection.
function replace(s,match,value){
 if(s.split(match).length!==2)throw Error('Punto de medición ausente o ambiguo: '+match.slice(0,90))
 return s.replace(match,()=>value)
}
const options={entryPoints:['src/main.js'],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'}
const script=async opt=>(await build(opt)).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
const snapshots=process.argv.includes('--pixels')
const repeat=snapshots&&process.argv.includes('--repeat-base')
const paired=snapshots||process.argv.includes('--paired')
const candidate=process.argv.includes('--candidate')
const disabled=candidate&&process.argv.includes('--actual')
const baseline=JSON.parse(await readFile('docs/graphics/city-base.json','utf8'))
const reference=process.env.BRISA_REFERENCIA||baseline.commit
const web=candidate?'web/Brisa-Candidata.html':'web/index.html'
const local=candidate?'Brisa-Candidata.html':'Brisa.html'
// For the paired run read the six integration points from the recorded
// revision in memory. Recreate both bundles and verify the full HTML hash.
const overlay=old=>({name:'referencia',setup(b){
 if(!old)return
 b.onLoad({filter:/\/src\/(botany|materials|optics|relief|render|stream)\.js$/},({path})=>({
   contents:readOriginal(path),loader:'js'
 }))
}})
function readOriginal(path){
 return execFileSync('git',['show',reference+':'+relative(process.cwd(),path).replaceAll('\\','/')],{encoding:'utf8'})
}
const normal=await script(options)
const original=candidate?await script({...options,plugins:[candidatePlugin]}):normal
const instrument=old=>script({...options,plugins:[{name:'diagnostico',setup(b){
 b.onLoad({filter:/\/src\/(main|stream)\.js$/},async({path})=>{
   let contents=old?readOriginal(path):await readFile(path,'utf8')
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
}},overlay(old),...(!old&&candidate?[candidatePlugin]:[])]})
const instrumented=await instrument(false)
const scenes=['centro','ferrandis','horquilla','centro-noche','vitrinas-bayer','vuelo']
const pictures=locations.map(([id])=>id)
if(process.argv.includes('--city')){
 scenes.push('heliopolis','botavara','los-olivos-de-cremaller')
 pictures.push('botavara','torreon','marquesina','biblioteca-porche','cuando-abre-la-terraza',
   'nueve-portales-de-abril','balaustres-de-fleming','los-setos-del-palmeral',
   'la-verja-de-ribalta','las-casas-de-cremaller','los-olivos-de-cremaller')
 // Only use camera poses supplied by the city under review.
 for(const id of ['los-arcos-de-turina','palmeras-de-machado','dos-rampas','desde-el-olivo','las-cumbreras-de-turina',
   'las-tejas-de-vicent','diecisiete-azoteas','cuatro-aguas-en-fleming',
   'la-piscina-de-remolins','la-sombrilla-de-les-agulles','las-tumbonas-de-fleming','las-piscinas-de-sant-roc',
   'las-flores-de-sant-roc','el-paso-de-sant-roc','los-cinco-jardines','los-setos-de-andromeda']){
   if(trips.some(t=>t.id===id))pictures.push(id)
 }
 if(pictures.includes('las-tejas-de-vicent'))scenes.push('las-tejas-de-vicent')
 if(pictures.includes('la-piscina-de-remolins'))scenes.push('la-piscina-de-remolins')
}
const quick=process.argv.includes('--smoke'),frames=quick?12:180,warm=quick?3:40
const laps=quick?1:paired&&!process.argv.includes('--soak')?2:3
const output=process.argv.slice(2).find(a=>a.endsWith('.json'))||'graphics-results.json'
const releaseInfo={}
const fingerprint=html=>({bytes:Buffer.byteLength(html),sha256:createHash('sha256').update(html).digest('hex')})
async function prepare(file){
 const html=await readFile(file,'utf8')
 releaseInfo[file]=fingerprint(html)
 return replace(html,original,instrumented)
}
const server=await serve(await prepare(web))
const report={commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
 candidate,disabled,
 platform:platform()+' '+release(),node:process.version+' '+process.arch,cpu:cpus()[0].model,
 start:new Date(),frames,warm,laps,releaseInfo,cases:[]}
let browser
try{
 const file='Brisa-Metrics.html'
 await writeFile(file,await prepare(local))
 const oldFile='Brisa-Reference.html'
 if(paired){
   const html=await readFile('Brisa.html','utf8')
   const baseScript=await script({...options,plugins:[overlay(true)]})
   const worker=await build({entryPoints:['src/worker.js'],bundle:true,minify:true,write:false,target:'es2022',plugins:[overlay(true)]})
   // gzip output differs between Node versions. Allow reusing the executable
   // that built the original release when Chrome runs under another arch.
   const encoded=(process.env.BRISA_BUILD_NODE?
     execFileSync(process.env.BRISA_BUILD_NODE,['-e',"process.stdout.write(require('node:zlib').gzipSync(require('node:fs').readFileSync(0)))"],
       {input:worker.outputFiles[0].contents}):gzipSync(worker.outputFiles[0].contents)).toString('base64')
   const current=html.match(/window\.workerCode="([^"]+)"/)[1]
   const restored=replace(replace(html,normal,baseScript),current,encoded)
   const hash=releaseInfo[reference]=fingerprint(restored)
   const expected=process.env.BRISA_ORIGINAL?fingerprint(await readFile(process.env.BRISA_ORIGINAL,'utf8')):baseline.releaseInfo['Brisa.html']
   if(hash.sha256!==expected.sha256)throw Error('La referencia no coincide. Comprueba los datos, la revisión y BRISA_BUILD_NODE (Node 23.10.0).')
   await writeFile(oldFile,replace(restored,baseScript,await instrument(true)))
   report.reference=reference
 }
 browser=await launch()
 report.chrome=browser.version()
 const reverse=process.argv.includes('--reverse')
 const pair=pixels(process.env.BRISA_CAPTURAS)
 if(snapshots)Object.assign(report,{frames:0,warm:24,laps:1,method:'pixels',repeat})
 const plan=snapshots?['Alta','Eco'].flatMap(mode=>[[mode,true,true],[mode,true,false]]):
   paired?[true,false,false,true].map(old=>[process.argv.includes('--eco')?'Eco':'Alta',true,reverse?!old:old]):
   [['Alta',false],['Eco',true],['Eco',false],['Alta',true]]
 for(const [mode,offline,old] of plan){
   const touch=mode==='Eco',viewport=touch?{width:844,height:390}:{width:1280,height:720}
   const page=await browser.newPage({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
   const check=watch(page)
   const cdp=await page.context().newCDPSession(page)
   if(offline)await page.context().setOffline(true)
   const run={mode,offline,viewport,rows:[],revision:old||repeat?reference:report.commit,load:loadavg()}
   report.cases.push(run)
   console.log(mode,offline?'archivo':'web',run.revision)
   try{
     const url=offline?pathToFileURL(old||repeat?oldFile:file):new URL(server.url)
     if(disabled&&!old&&!repeat)url.searchParams.set('graficos','actual')
     await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:90000})
     await page.waitForFunction(()=>window.firstFrame||document.querySelector('#loadAgain')?.hidden===false,null,{timeout:90000})
     check()
     Object.assign(run,await page.evaluate(()=>({system:probe.system,firstFrameMs:firstFrame,
       instrumentedHTML:performance.getEntriesByType('navigation')[0].encodedBodySize})))
     console.log(run.firstFrameMs,run.system.renderer)
     if(snapshots){
       for(const id of pictures){
         run.rows.push(await pair(page,id,mode,old,repeat))
         if(candidate&&!old&&!repeat)verifySelection(run.rows.at(-1),mode,disabled)
         check()
         await writeFile(output,JSON.stringify(report,null,2)+'\n')
       }
     }
     for(let lap=1;!snapshots&&lap<=laps;lap++)for(const id of scenes){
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
         count:sectors.length,memory:{usedSize,backingStorageSize,...memory},load:loadavg()}
       if(!row.calls.median||!row.triangles.median||!row.stats.worker)throw Error('Faltan datos de WebGL o worker')
       if(candidate&&!old)verifySelection(row,mode,disabled)
       if(['centro-noche','vuelo','heliopolis'].includes(id)&&Math.hypot(...row.from.p.map((v,i)=>v-row.to.p[i]))<.01)throw Error('No hay movimiento')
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
   if(quick&&!paired&&offline)break
 }
 report.end=new Date()
 await writeFile(output,JSON.stringify(report,null,2)+'\n')
}finally{await browser?.close();server.close()}

function verifySelection({id,graphics:g},mode,disabled){
 if(!g||g.enabled===disabled||g.profile!==(mode==='Alta'?'alto':'eco'))throw Error('Perfil inesperado '+id)
 if(g.errors.length||g.failures)throw Error('Fallo de modelos '+id+' '+g.errors.join(' · '))
 if((disabled||id==='vuelo')&&g.active)throw Error('Sustituciones activas en '+id)
}
