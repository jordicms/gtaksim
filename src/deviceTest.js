import {modeName} from './resolution.js'
import {trafficLap,lapClock,sameRoute} from './trafficRun.js'
import {loadPhysics} from './labUI.js'

const format=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2})
const engine=rapier=>rapier?'Rapier':'Clásico'

export function openTrafficTest(high){
 const url=new URL(location.href)
 url.searchParams.set('medir','trafico')
 url.searchParams.set('calidad',high?'alta':'eco')
 location.assign(url)
}

// Deliberately isolated from the game's input loop, timers and persistence.
// The only output is a local download after two complete runs.
export function deviceTest(s,view,atlas,coarse,clarity='auto'){
 const el=id=>document.getElementById(id)
 const say=(id,t)=>{if(el(id).textContent!==t)el(id).textContent=t}
 const host=el('device'),bar=el('testBar'),panel=el('testWindow')
 const requested=new URL(location.href).searchParams.get('calidad')
 let high=requested==='alta'||requested!=='eco'&&!coarse
 const quality=()=>!view?'Cenital':high?'Alta':'Eco'
 let reverse=false,version=0,report,running=false,opening,raf,pass=0
 const width=()=>[innerWidth,innerHeight,devicePixelRatio]
 const metrics=()=>{
   const gpu=view?.renderer.info.memory,stats=view?.stream.stats()
   const heap=performance.memory?.usedJSHeapSize
   return {
     jsHeapMiB:heap?+(heap/1048576).toFixed(2):null,
     sectors:stats?.blocks,geometries:gpu?.geometries,textures:gpu?.textures,
     queued:stats?stats.pending+stats.waiting+stats.queued:0,
     failed:stats?.misses||0
   }
 }
 function paint(dt){
   if(view)view.draw(dt,0,0,0)
   else atlas.draw(el('aerial'),false,-1,true)
 }
 function update(){
   if(view)view.resize(high,clarity)
   else{el('aerial').width=innerWidth;el('aerial').height=innerHeight}
   say('testQuality','Calidad · '+quality())
   if(coarse&&view){
     const canvas=el('view')
     const next=report?'Si repites ahora, se usará la calidad '+quality()+' con nitidez ':''
     say('testResolution',next+modeName[clarity]+(clarity==='auto'?' al inicio':'')+' · '+canvas.width+' × '+canvas.height+' px durante ambas vueltas.')
     el('testResolution').hidden=false
   }
   el('testQuality').hidden=!view
 }
 function show(message=''){
   running=false;version++
   cancelAnimationFrame(raf)
   s.physics.select(null)
   host.classList.remove('running')
   el('testForm').hidden=false
   el('testProgress').hidden=true
   say('deviceMessage',message)
   say('testStart',report?'Repetir':'Empezar')
   el('testStart').focus({preventScroll:true})
   panel.scrollTop=0
 }
 function stop(reason){
   if(!running)return
   show(reason+(report?' Se conserva el último informe completo.':''))
 }
 function failed(){
   stop('No se pudo completar el recorrido. Repite la prueba.')
 }
 function present(data){
   const f=el('comparison')
   f.replaceChildren()
   for(const row of data.laps){
     const result=document.createElement('article')
     const add=(tag,label)=>{
       const node=document.createElement(tag);node.textContent=label;result.append(node)
     }
     add('h2',row.engine)
     add('strong',format(row.fps)+' FPS')
     add('span','p95 · '+format(row.p95Ms)+' ms')
     add('span',row.over50Ms+' '+(row.over50Ms===1?'pausa':'pausas')+' > 50 ms')
     f.append(result)
   }
   const count=data.laps[0].samples
   say('deviceTitle',data.quality+' · '+data.canvas[0]+' × '+data.canvas[1]+' px')
   const info='Las dos pasadas coinciden en '+count+' muestras de posición y rumbo.'
   const warning=data.laps.some(r=>r.end.failed)?' Hubo fallos al cargar sectores.':''
   say('verdict',info+warning)
   // The title describes the completed laps. Future runs may use a
   // different orientation or resolution, so keep that preview in details.
   if(coarse&&view){
     const details=el('testSummary').querySelector('details')
     details.open=false
     details.append(el('testResolution'))
     update()
   }
   el('deviceIntro').hidden=el('deviceHelp').hidden=true
   el('testSummary').hidden=el('testSave').hidden=false
 }
 async function start(){
   if(running||document.hidden)return
   running=true
   const token=++version
   cancelAnimationFrame(raf)
   host.classList.add('running')
   el('testForm').hidden=true;el('testProgress').hidden=false
   el('testStop').focus({preventScroll:true});panel.scrollTop=0
   opening=width()
   const [w,h,dpr]=opening,canvas=el(view?'view':'aerial')
   const data={version:1,test:'Santa Àgueda',car:s.vehicle.id,quality:quality(),
     width:w,height:h,dpr,clarity:view&&coarse?clarity:null,canvas:[canvas.width,canvas.height],laps:[]}
   let baseline,physics
   bar.value=0;pass=0
   say('testIndex','Brisa · '+quality())
   say('testStatus','Preparando Rapier…')
   try{physics=await loadPhysics()}catch{
     if(token===version)stop('No se pudo cargar Rapier. Comprueba la conexión y vuelve a intentarlo.')
     return
   }
   async function run(){
     if(token!==version)return
     const rapier=reverse?pass===0:pass===1
     const name=engine(rapier)
     say('testIndex',(pass+1)+' / 2 · '+quality())
     say('testStatus','Preparando '+name+'…')
     await s.physics.select(rapier?async()=>physics:null)
     if(token!==version)return
     const lap=trafficLap(s),clock=lapClock(lap)
     let since,ready=0,started=false,begin
     function frame(now){
       if(token!==version)return
       if(document.hidden)return stop('Prueba interrumpida al ocultar la pestaña.')
       if(width().some((value,i)=>value!==opening[i]))return resized()
       try{
         if(!started){
           // Prepare shaders and nearby sectors on both passes.
           paint(0)
           since??=now
           ready=metrics().queued?0:ready+1
           if(now-since>=1500&&ready>=8){
             begin=metrics()
             started=true
           }else if(now-since>30000)return stop('No ha terminado la carga de los sectores. Vuelve a intentarlo.')
         }else{
           const dt=clock.advance(now)
           paint(dt)
           if(rapier&&!s.physics.selected)return stop('Rapier dejó de estar disponible. Repite la prueba.')
           bar.value=pass+lap.progress
           say('testStatus',name+' · '+Math.round(lap.progress*100)+' %')
           clock.present(performance.now())
           if(lap.done){
             const row=clock.report()
             if(!row.frames||rapier&&(!row.rapier?.steps||row.rapier.hits))return failed()
             data.laps.push({...row,engine:name,samples:lap.samples.length,begin,end:metrics()})
             bar.value=++pass
             if(pass===1){
               baseline=lap.samples
               run().catch(failed)
               return
             }
             if(!sameRoute(baseline,lap.samples))return stop('Las trayectorias han sido distintas. Repite la prueba.')
             report=data
             reverse=!reverse
             present(data)
             show()
             return
           }
         }
         raf=requestAnimationFrame(frame)
       }catch{failed()}
     }
     raf=requestAnimationFrame(frame)
   }
   await run()
 }
 function resized(){
   if(running&&width().every((n,i)=>n===opening[i]))return
   if(running)stop('Ha cambiado el tamaño de pantalla. Vuelve a empezar en esta orientación.')
   update();paint(0)
 }
 function leave(){
   const url=new URL(location.href)
   url.searchParams.delete('medir');url.searchParams.delete('calidad')
   location.replace(url)
 }
 el('testStart').onclick=()=>start().catch(failed)
 el('testExit').onclick=leave
 el('testQuality').onclick=()=>{high=!high;update();paint(0)}
 el('testStop').onclick=()=>stop('Prueba cancelada.')
 el('testSave').onclick=()=>{
   if(!report)return
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}))
   a.download='Brisa-Trafico-'+report.quality+'.json';a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 addEventListener('keydown',e=>{
   if(e.code!=='Escape'||e.repeat)return
   if(running)stop('Prueba cancelada.')
   else leave()
 })
 addEventListener('resize',resized)
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden)stop('Prueba interrumpida al ocultar la pestaña.')
 })
 el('hud').hidden=true;host.hidden=false
 el('view').hidden=!view;el('aerial').hidden=!!view
 trafficLap(s);update();paint(0);show()
}
