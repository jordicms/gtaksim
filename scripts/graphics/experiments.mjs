import {writeFile,readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {cpus,platform,release,loadavg} from 'node:os'
import assert from 'node:assert/strict'
import {session,difference} from './session.mjs'
import {profileIds} from '../../src/graphics/quality/profiles.js'
import {locations} from '../../src/graphics/diagnostics/scenes.js'
import {prototype,collectionId} from '../../src/graphics/assets/collection.js'

const args=process.argv.slice(2)
const output=args.find(t=>t.endsWith('.json'))
if(!output)throw Error('Indica un archivo .json para los resultados')
const suite=args.find(t=>t.startsWith('--')&&t!=='--smoke')?.slice(2)??'profiles'
const smoke=args.includes('--smoke')
const frames=smoke?12:suite==='techniques'?90:120,warm=smoke?3:30
const report={
 suite,smoke,start:new Date(),frames,warm,node:process.version+' '+process.arch,
 platform:platform()+' '+release(),cpu:cpus()[0].model,
 revision:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
 cases:[]
}
const save=()=>writeFile(output,JSON.stringify(report,null,2)+'\n')
const desktop={width:1280,height:720,profile:'alto',offline:false,mobile:false}
const touch={width:844,height:390,profile:'eco',offline:true,mobile:true}

// Render intervals and GPU time exclude screenshots, UI selections, GC
// and waiting for model decodes. Each treatment draws a single view.
async function run(display,task){
 const file=display.offline?'Brisa-Graphics.html':'.graphics/Brisa-Graphics.html'
 const raw=await readFile(file)
 const start=performance.now()
 await session(display,async api=>{
   const {page,system,chrome,select,read,measure}=api
   const rows=[]
   const group={display,system,chrome,html:{bytes:raw.length,sha256:createHash('sha256').update(raw).digest('hex')},rows}
   report.cases.push(group)
   const ready=await api.settle(15)
   group.launchToStableMs=performance.now()-start
   group.initial=ready.settings
   console.log(display,system)
   const reset=()=>page.evaluate(()=>document.getElementById('reset').click())
   async function shot(test,variant,settings,extra={}){
     const t=performance.now()
     const before=await select({...settings,steps:smoke?5:15})
     const settleMs=+(performance.now()-t).toFixed(2)
     const metrics=await measure(frames,warm)
     const after=await read()
     assert.equal(after.glError,0)
     assert.equal(after.models.pending,0)
     assert.deepEqual(after.models.errors,[])
     assert.deepEqual(before.matrices,after.matrices)
     assert.equal(before.time,after.time)
     assert.ok(metrics.calls.median>0&&metrics.triangles.median>0)
     if(system.timer&&!metrics.gpu)console.warn('Consultas no disponibles',test,variant)
     const {scene,profile,mode,time,choice,reference,focus,models,settings:config}=after
     const {instances,high,low,triangles,transitions,bytes,active,loads,hits}=models
     const row={test,variant,scene,profile,mode,time,focus,choice,...extra,settleMs,...metrics,
       ...((mode!=='original'||reference==='low'&&!after.city)?{models:{instances,high,low,triangles,transitions}}:{}),
       cache:{bytes,active,loads,hits},texture:config.texture,samples:config.samples,shadow:config.shadow,load:loadavg()}
     rows.push(row)
     console.log(test,variant,metrics.fps,metrics.ms.p95,metrics.gpu?.median,metrics.calls.median,metrics.triangles.median)
     await save()
     return {row,state:after}
   }
   await task({...api,group,reset,shot})
   group.requests=await page.evaluate(()=>{
     const resources=performance.getEntriesByType('resource').filter(r=>r.name.startsWith('http'))
     const result={}
     for(const r of resources){
       const type=r.name.split('.').at(-1)
       const item=result[type]??={n:0,encodedBytes:0,decodedBytes:0}
       item.n++;item.encodedBytes+=r.encodedBodySize;item.decodedBytes+=r.decodedBodySize
     }
     return result
   })
   await save()
 })
}

async function profiles({group,shot,select}){
 const names=group.display.mobile?['eco']:smoke?['eco','alto']:profileIds
 for(const profile of names){
   for(const scene of smoke?['paseo-lab']:['paseo-lab','heliopolis']){
     const id=scene+'-'+profile
     const a=await shot(id,'original',{profile,scene,mode:'original'})
     if(scene==='paseo-lab'){
       const low=await shot(id,'low',{mode:'original',values:{reference:'low'}})
       assert.equal(low.state.models.high,0)
       await select({values:{reference:'existing'}})
     }
     const b=await shot(id,'enhanced',{mode:'enhanced'})
     assert.deepEqual(a.state.matrices,b.state.matrices)
     assert.equal(a.state.time,b.state.time)
     if(scene==='paseo-lab'){
       assert.ok(b.state.models.low>0)
       assert.equal(b.state.models.high===0,profile==='eco')
     }
   }
 }
 if(smoke)return
 const profile=group.display.profile
 for(const scene of ['terraza-lab','orilla-lab','coches-lab','jardin-lab','bancos-lab','duna-lab',
   ...locations.map(l=>l[0]).filter(id=>id!=='heliopolis')]){
   const a=await shot(scene,'enhanced',{profile,scene,mode:'enhanced'})
   const b=await shot(scene,'original',{mode:'original'})
   assert.deepEqual(a.state.matrices,b.state.matrices)
   assert.equal(a.state.time,b.state.time)
 }
}

async function models({shot,select}){
 for(const [key,asset] of Object.entries(prototype)){
   const base=await shot(key,'original',{scene:collectionId(key),mode:'original',values:{reference:'original'}})
   for(const choice of ['prototype','low','real']){
     const flags=choice==='real'?{mode:'enhanced'}:{values:{reference:choice}}
     const picture=await shot(key,choice,flags)
     assert.deepEqual(picture.state.matrices,base.state.matrices)
   }
   if(['street.bench','street.bin','tree.palm'].includes(asset)){
     // Repeat at the closer camera of the final street model.
     await select({scene:asset})
     const a=await shot(key,'street-original',{mode:'original'})
     for(const source of ['prototype','selection']){
       const b=await shot(key,'street-'+source,{mode:'enhanced',values:{source}})
       assert.deepEqual(a.state.matrices,b.state.matrices)
     }
   }
   if(smoke)return
 }
 await select({scene:'heliopolis',mode:'original'})
 const anchor=await shot('street','original',{values:{focus:'bench'}})
 assert.equal(anchor.state.focus,'bench')
 for(const source of ['prototype','real','low','selection']){
   const b=await shot('street',source,{mode:'enhanced',values:{source}})
   assert.deepEqual(anchor.state.matrices,b.state.matrices)
   assert.ok(b.state.models.instances['street.bench']&&b.state.models.instances['street.bin'])
 }
}

const switches=[
 ['canopy','paseo-lab','eco'],['flowers','terraza-lab'],['culling','terraza-lab'],
 ['street','bancos-lab'],['terrace','terraza-lab'],['beach','orilla-lab'],['vehicle','coches-lab'],
 ['plant','jardin-lab'],['visitors','paseo-lab'],['lamps','coches-lab','alto',{hour:1290}],
 ['palm','voramar'],['wind','voramar'],['pine','heliopolis'],['olive','tree.olive'],
 ['shadows','paseo-lab'],['shadowSize','paseo-lab','alto',{},1024,2048],
 ['samples','paseo-lab','alto',{},0,4],['photoSize','vitrinas-bayer','alto',{},256,512],
 ['materials','vitrinas-bayer'],['antiTile','vitrinas-bayer'],['haze','vuelo'],
 ['bounce','centro'],['ao','centro'],['bloom','centro-noche'],['natural','vitrinas-bayer'],
 ['reflections','coches-lab'],['lighting','centro-noche'],['ev','centro','alto',{},1,1.065]
]

async function techniques({reset,page,select,shot,group}){
 for(const [key,scene,profile='alto',values={},off=false,on=true] of switches){
   if(smoke&&!['canopy','samples','ao'].includes(key))continue
   await reset()
   await select({profile,scene,mode:'enhanced',values})
   let start
   const variants=smoke?[off,on]:[off,on,on,off]
   for(const [i,v] of variants.entries()){
     const {row,state}=await shot(key,v===on?'on':'off',{values:{[key]:v}},{setting:v,iteration:i+1})
     const input=await page.locator('#'+key).evaluate(e=>e.type==='checkbox'?e.checked:Number(e.value))
     assert.equal(input,v)
     start??=state
     assert.deepEqual(start.matrices,state.matrices)
     assert.equal(start.time,state.time)
     if(i===0)await difference(page,true)
     if(i===1){
       row.delta=await difference(page,false)
       if(key==='shadows')assert.ok(row.delta.delta6>row.delta.pixels*.01)
     }
   }
   await save()
 }
}

async function street({select,shot}){
 await select({scene:'heliopolis',mode:'original'})
 const {matrices,time}=await select({values:{focus:'bench'}})
 // Original, new lighting only, high prototypes, raw v2, low v2, fitted
 // selection and a control without the procedural finishes. Rotate the
 // order between laps and reverse each second pass to vary cache effects.
 const disable=['bench','bin','palm','pine','olive','cypress','shrub','hedge','grass']
 const options=[
   ['original',{mode:'original'}],
   ['light',{values:Object.fromEntries(disable.map(k=>[k,false]))}],
   ...['prototype','real','low','selection'].map(source=>[source,{values:{source}}]),
   ['plain',{values:{source:'selection',materials:false}}]
 ]
 for(let lap=0;lap<(smoke?1:4);lap++){
   const offset=lap<2?0:3
   const order=[...options.slice(offset),...options.slice(0,offset)]
   if(lap%2)order.reverse()
   for(const [key,settings] of order){
     const values={...Object.fromEntries(disable.map(k=>[k,true])),source:'selection',materials:true,...settings.values}
     const {state}=await shot('street',key,{mode:settings.mode??'enhanced',values},{lap:lap+1})
     assert.equal(state.focus,'bench')
     assert.deepEqual(matrices,state.matrices)
     assert.equal(time,state.time)
     if(!['original','light'].includes(key))assert.ok(state.models.instances['street.bench'])
   }
 }
}

async function memory({heap,group,select,read}){
 const names=smoke?['paseo-lab','heliopolis','collection.taxi','paseo-lab']:[
   'paseo-lab','terraza-lab','jardin-lab','coches-lab','orilla-lab','centro','vitrinas-bayer',
   'heliopolis','voramar','horquilla','centro-noche','vuelo','street.bench','street.bin','tree.palm',
   'collection.taxi','surface.plaster','paseo-lab'
 ]
 for(let lap=1;lap<=(smoke?1:4);lap++){
   for(const [index,scene] of names.entries()){
     const start=performance.now()
     const before=await select({scene,mode:'enhanced',steps:smoke?8:24})
     const waitMs=+(performance.now()-start).toFixed(2)
     const memory=await heap()
     const status=await read()
     const {active,entries,pending,bytes,limit,loads,dropped,hits,failures}=status.models
     assert.equal(pending+failures,0)
     assert.deepEqual(memory.gpu.unknownFormats,[])
     const row={lap,index,scene,waitMs,cache:{active,entries,bytes,limit,loads,dropped,hits},
       sectors:before.sectors.blocks,atlases:before.atlases,memory}
     group.rows.push(row)
     console.log(lap,scene,Math.round(memory.gpu.total/1048576),entries,active)
     await save()
   }
 }
}

switch(suite){
 case 'profiles':
   await run(desktop,profiles)
   await run(touch,profiles)
   break
 case 'models':
   await run({...desktop,scene:'collection.banco-paseo'},models)
   break
 case 'techniques':
   await run(desktop,techniques)
   break
 case 'street':
   await run({...desktop,scene:'heliopolis'},street)
   break
 case 'memory':
   report.frames=0;report.warm=smoke?8:24
   await run({...desktop,memory:true},memory)
   await run({...touch,memory:true},memory)
   break
 default:throw Error('Prueba desconocida '+suite)
}
report.end=new Date()
await save()
