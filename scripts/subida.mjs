// Drive the shipped game with real key events. A separate simulation only
// calculates the key sequence. No access to the browser's game state.
// Virtual time keeps the intervals between inputs reproducible. The results
// below measure route, memory and persistence, never the display frame rate.
import {chromium} from 'playwright-core'
import {readFile,mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {arch,cpus} from 'node:os'
import assert from 'node:assert/strict'
import {simulation,jobs} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {dist,segment} from '../src/geo.js'
import {steer} from './volante.mjs'
import {course,timeLabel,climbKey} from '../src/hill.js'

const data=JSON.parse(await readFile('data/benicassim.json','utf8'))
data.street=survey(data)
parking(data.street)
const profile=data.street.height.corridor.profiles.find(p=>p.kind==='bartolo')
const {path,length}=course(profile)
const id=jobs.findIndex(j=>j.hill)
const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
console.log(arch(),cpus()[0]?.model,'Chrome',browser.version())

function controls(model,pace){
 const s=simulation(data,()=>{},{},{id:model})
 s.start(id)
 let i=0
 const moves=[]
 while(s.race&&moves.length<4600){
   while(i<path.length-2&&segment(...s.car,path[i],path[i+1]).d>=segment(...s.car,path[i+1],path[i+2]).d)i++
   const q=segment(...s.car,path[i],path[i+1])
   const input=steer(s,path,i,q,pace)
   moves.push({input,step:s.step,at:s.race.metres})
   for(let left=.08;left>0;left-=1/60)s.tick(Math.min(left,1/60),input)
   assert.ok(!s.race?.penalty&&!s.damage)
 }
 assert.ok(s.dialog)
 return {moves,best:s.bests[model].splits}
}
async function run(eco){
 const name=eco?'Eco':'Alta',model=eco?'pinar':'serra'
 const url=eco&&!process.env.BRISA_TACTIL_WEB?pathToFileURL('Brisa.html'):new URL('index.html',base)
 url.searchParams.set('mision','bartolo')
 url.searchParams.set('coche',model)
 url.searchParams.set('fps','1')
 const viewport=eco?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport,isMobile:eco,hasTouch:eco,deviceScaleFactor:1})
 const cdp=await page.context().newCDPSession(page)
 const errors=[],zones=new Set()
 page.on('pageerror',err=>errors.push(String(err)))
 page.on('response',resp=>{
   if(resp.status()>=400)errors.push([resp.status(),resp.url()])
   if(resp.url().includes('/zones/'))zones.add(resp.url())
 })
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|WebGL.*ERROR/.test(m.text()))errors.push(m.text().slice(-270))})
 await page.route('**/favicon.ico',r=>r.fulfill({status:204}))
 if(url.protocol==='file:')await page.context().setOffline(true)
 const photo=async(file,clean=false)=>{
   if(shots)await page.screenshot({path:shots+'/'+name+'-'+file+'.jpg',quality:92,style:clean?'#hud,#perf{display:none!important}':'#perf{display:none!important}'})
 }
 const text=id=>page.locator('#'+id).textContent()
 const memory=async()=>{
   await cdp.send('HeapProfiler.collectGarbage')
   const {usedSize,backingStorageSize}=await cdp.send('Runtime.getHeapUsage')
   return [usedSize,backingStorageSize].map(n=>+(n/1048576).toFixed(2))
 }
 const clock=new Date('2026-03-01T10:00:00Z')
 const wait=ms=>page.clock.fastForward(ms)
 const key=k=>page.keyboard.press(k)
 const time=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),climbKey)
 const held={}
 async function drive(input){
   for(const [name,code] of [['up','w'],['brake','Space'],['left','a'],['right','d']]){
     if(!!held[name]===!!input[name])continue
     if(input[name])await page.keyboard.down(code)
     else await page.keyboard.up(code)
     held[name]=input[name]
   }
   await wait(80)
 }
 try{
   const records=[]
   for(const [index,pace] of [14,17].entries()){
     const {moves,best}=controls(model,pace)
     if(index)await page.clock.resume()
     else await page.clock.install({time:clock})
     await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:65000})
     await page.waitForSelector('#load',{state:'hidden',timeout:65000})
     await page.waitForSelector('#view')
     await page.waitForTimeout(1200)
     await page.clock.pauseAt(new Date(+clock+(index+1)*600000))
     await wait(80)
     assert.equal(await text('jobName'),'00:00,00')
     if(index)assert.ok((await text('lap')).includes(timeLabel(records[0])))
     else await photo('salida')
     console.log(name,'inicio',index+1,await memory())
     let last=-1,seen=false
     for(const [n,{input,step,at}] of moves.entries()){
       await drive(input)
       if(n%220===0){
         assert.ok(Math.abs(Number((await text('jobNo')).match(/\d+/)?.[0])-step-1)<=1,'Control en el paso '+n)
         assert.deepEqual(errors,[])
       }
       if(index&&!seen&&at>210){await photo('referencia');seen=true}
       if(step!==last){
         if(step===4||step===8||step===11){
           console.log(name,index+1,step,Math.round(at)+' m',await text('jobName'),await memory())
           await photo('paso-'+index+'-'+step,true)
         }
         last=step
       }
       if(n===moves.length-21)await photo('meta-'+index)
     }
     await drive({});await wait(180)
     await photo('resultado-'+index)
     assert.ok((await text('role')).includes('12 controles'))
     const result=(await time())[model]
     assert.equal(result.splits.length,best.length)
     for(const [j,ms] of result.splits.entries())assert.ok(Math.abs(ms-best[j])<=1,'Parcial '+j+' · '+ms+' / '+best[j])
     assert.ok(result.trail.length>0)
     const end=result.splits.at(-1)
     assert.ok((await text('line')).includes(timeLabel(end)))
     assert.equal((await text('line')).includes('480 €'),index===0)
     console.log(name,'meta',index+1,timeLabel(end),'·',length.toFixed(2)+' m',await memory())
     records.push(end)
     if(index){
       await key('1');await wait(200)
       for(let n=0;n<6;n++)await drive({up:true})
       for(let n=0;n<18;n++)await drive({brake:true})
       await drive({})
       await photo('referencia-delante',true)
     }else{await key('2');await wait(200)}
     await key('Escape')
     assert.ok((await text('cash')).includes('480'))
     assert.ok((await text('podium')).includes(timeLabel(end)))
     await key('Escape')
     assert.deepEqual(errors,[])
   }
   assert.ok(records[1]<records[0])
   console.log(name,'dos subidas completas ·',zones.size,'paquetes web · sin errores')
 }catch(error){
   console.log(name,errors,await page.evaluate(()=>['jobNo','jobName','task','toast','role','line','perf'].map(id=>document.getElementById(id)?.textContent)))
   await photo('fallo')
   throw error
 }finally{await page.close()}
}
try{
 if(!process.argv.includes('--eco'))await run(false)
 if(!process.argv.includes('--alta'))await run(true)
}finally{await browser.close()}
