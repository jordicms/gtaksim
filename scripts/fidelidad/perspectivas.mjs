// Ejecutar desde la raíz después de npm run build. Inyecta la sonda
// de diagnóstico solo en el HTML temporal. Ver docs/fidelidad/viario.
import {mkdir} from 'node:fs/promises'
import os from 'node:os'
import {build} from 'esbuild'
import {sinListas} from '../listas.mjs'
import {createHash} from 'node:crypto'
import {readFile,writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {launch,watch} from '../graphics/browser.mjs'
const cameras=JSON.parse(await readFile(process.env.FRAMES,'utf8'))
const dir=process.env.DIR
// ANCHO=1376 para las parejas que se archivan.
const ANCHO=Number(process.env.ANCHO||1280)
const eyes=process.env.BEFORE?Object.fromEntries(JSON.parse(await readFile(process.env.BEFORE+'/data.json','utf8')).profiles[0].rows.map(r=>[r.id,r.camera[13]])):{}
await mkdir(dir,{recursive:true})
function replace(s,match,value){
 if(s.split(match).length!==2)throw Error('Punto de medición ausente o ambiguo: '+match.slice(0,90))
 return s.replace(match,()=>value)
}
const options={plugins:[sinListas],entryPoints:['src/main.js'],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'}
const script=async opt=>(await build(opt)).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')

const original=await script(options)
const instrument=()=>script({...options,plugins:[sinListas,{name:'diagnostico',setup(b){
 b.onLoad({filter:/\/src\/(render|main|stream|graphics\/diagnostics\/scenes)\.js$/},async({path})=>{
   let contents=await readFile(path,'utf8')
   if(path.endsWith('/render.js')){
     contents=replace(contents,'const ground=height(...p)+','const ground=window.fixedEye!=null?window.fixedEye-1.66:height(...p)+')
   }else if(path.endsWith('/scenes.js')){
    contents=`import {jump} from '../../trips.js'
    const list=${JSON.stringify(cameras)}
    export function gotoScene(s,id){
      // Si cambia la altura de un tablero, usar la misma cota de ojo
      // en las dos versiones para evitar fotografiar el interior del puente.
      const [,,x,z,look,lift=-1.24,time=943,eye]=list.find(t=>t[0]===id)
      s.resetTrafficClock()
      window.fixedEye=${JSON.stringify(eyes)}[id]??eye
      jump(s,{point:[-990,0],walk:[x,z],look,time})
      return {mode:3,lift}
    }`
   }else if(path.endsWith('/stream.js')){
     const mark='build(c.root,c.group,c.x,c.z,SIZE)'
     contents=replace(contents,mark,'const tBuild=performance.now();'+mark+';window.sectorTimes.push(performance.now()-tBuild)')
   }else{
     contents="import {probe} from './graphics/diagnostics/probe.js';import {observeStorage} from './graphics/diagnostics/gpu.js';window.sectorTimes=[];\n"+contents
     contents=replace(contents,'if(gl){','if(gl){const storage=observeStorage(gl)')
     contents=replace(contents,"view.format=grain?'KTX2':'procedural'",`
       view.format=grain?'KTX2':'procedural'
       window.profileName=profileName;window.state=s;window.view=view;window.probe=probe(view,s,storage,pose=>{resetCamera();cam=pose.mode;lift=pose.lift},window.sectorTimes)`)
     contents=replace(contents,'const dt=Math.max(0,Math.min(.1,(ms-previous)/1000))',
       'const dt=window.probe.hold?0:Math.max(0,Math.min(.1,(ms-previous)/1000))')
     contents=replace(contents,'tours.frame(now,active)','tours.frame(now,active);window.probe.frame(now)')
     contents=replace(contents,'brisaLoading.done()\n keepOnDevice()', 'window.firstFrame=performance.now();brisaLoading.done()\n keepOnDevice()')
   }
   return {contents,loader:'js'}
 })
}}]})
const instrumented=await instrument()

const html=await readFile('Brisa.html','utf8')
const file=dir+'/local.html'
await writeFile(file,replace(html,original,instrumented))
const browser=await launch()
try{
 const report={date:new Date(),cpu:os.cpus()[0].model,sha256:createHash('sha256').update(html).digest('hex'),chrome:browser.version(),profiles:[]}
 for(const mode of (process.env.MODES||'Alta,Eco').split(',')){
  const touch=mode==='Eco',viewport=touch?{width:844,height:390}:{width:ANCHO,height:Math.round(ANCHO*9/16)}
  const page=await browser.newPage({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
  const check=watch(page)
  await page.context().setOffline(true)
  await page.goto(pathToFileURL(file).href,{waitUntil:'domcontentloaded',timeout:90000})
  await page.waitForFunction(()=>window.firstFrame||document.querySelector('#loadAgain')?.hidden===false,null,{timeout:90000})
  check()
  const profile={mode,viewport,...await page.evaluate(()=>({system:probe.system,firstFrame,actual:window.profileName()})),rows:[]}
  if(profile.actual!==mode)throw Error('Calidad esperada '+mode+', activa '+profile.actual)
  console.log(mode,profile.system.renderer,profile.firstFrame)
  report.profiles.push(profile)
  for(const [id] of cameras){
   if(process.env.ONLY&&!process.env.ONLY.split(',').includes(id))continue
   const frame=await page.evaluate(async id=>{
     const {png,...data}=await probe.sample(id,0,13)
     const stamps=[]
     for(let i=0;i<32;i++)stamps.push(await new Promise(requestAnimationFrame))
     return {...data,png,id,ms:stamps.slice(1).map((u,i)=>u-stamps[i]),footFree:state.safe(state.foot,.34),mem:probe.memory().geometryBytes}
   },id)
   check()
   const {png,...row}=frame
   console.log(id,row.footFree,row.pose.p.join(' '),row.triangles,row.calls)
   await writeFile(dir+'/'+mode+'-'+id+'.png',Buffer.from(png.split(',')[1],'base64'))
   profile.rows.push(row)
   await writeFile(dir+'/data.json',JSON.stringify(report,null,1))
  }
  await page.close()
 }
}finally{await browser.close()}
