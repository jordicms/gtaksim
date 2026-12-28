import {countPasses,distribution,geometryBytes} from './graphics/diagnostics/metrics.js'
import {observeStorage} from './graphics/diagnostics/gpu.js'
import {medidor,enchufa,informe,copia,reparto} from './medidor.js'

const key='brisa-diagnostico-1'
export function cadence(ms){
 if(!ms.length)return null
 const {median,p95,p99,max}=distribution(ms)
 return {fps:+(1000*ms.length/ms.reduce((a,b)=>a+b,0)).toFixed(1),p50:median,p95,p99,max,n:ms.length}
}
export function classify(previous,nav,discarded){
 if(discarded)return 'Descarte indicado por el navegador'
 if(nav==='reload'&&previous?.request&&(!previous.requestAt||Date.now()-previous.requestAt<60000))return 'Recarga solicitada por Brisa · '+previous.request
 if(previous?.lost)return 'Contexto perdido sin restauración registrada'
 if(previous&&!previous.closed)return 'Sesión sin cierre registrado · posible interrupción, otra pestaña o terminación'
 if(nav==='reload')return 'Recarga sin petición registrada de Brisa'
 return nav==='back_forward'?'Historial':'Navegación'
}
export function downloadReport(data,name){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
 link.download=name+'.json'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),10000)
}
export function overview(data){
 if(!data)return 'Sin registro anterior'
 const row=data.samples?.at(-1)
 const mb=v=>Number.isFinite(v)?(v/1048576).toFixed(1)+' MiB':'no disponible'
 const heading=[new Date(data.start).toLocaleString('es-ES'),data.reason,
   'WebGL · '+data.losses+' pérdidas · '+data.restores+' recuperaciones']
 if(row){
   const q=row.sectors
   heading.push(row.profile+' · '+row.size.join(' × ')+' px · DPR '+row.dpr,
     (row.fps??'…')+' FPS · p50 / p95 / p99 en ms',
     [row.p50,row.p95,row.p99].map(v=>v??'…').join(' / '),
     row.calls+' llamadas · '+row.triangles+' triángulos',
     row.geometries+' geometrías · '+row.textures+' texturas',
     'JS '+mb(row.js)+' · WebGL estimado '+mb(row.gpu?.total),
     'Sectores · '+q.blocks+' activos · '+q.queued+' en cola',
     q.created+' cargados · '+q.released+' retirados',
     'Workers '+q.worker+' · tareas '+q.pending+' · lecturas '+q.waiting,
     'Posición '+row.position.map(n=>n.toFixed(1)).join(', '))
 }
 return heading.join('\n')
}
export function diagnostics(canvas){
 let previous,latest,storage=true
 try{
   const stored=JSON.parse(localStorage.getItem(key))
   previous=latest=stored?.session??stored
   // Keep one last useful sample through a second failed boot.
   if(!previous?.samples?.length&&stored?.prior)previous=stored.prior
 }catch{storage=false}
 const nav=performance.getEntriesByType('navigation')[0]?.type
 const session={start:Date.now(),version:window.brisaVersion?.id,nav,reason:classify(previous,nav,document.wasDiscarded),events:[],samples:[],
   standalone:matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches||!!navigator.standalone,
   userAgent:navigator.userAgent,losses:0,restores:0}
 let written=0,last=0,anotado=0,stamp=0,frames=[],cursor=0,passes,storageBytes,info,crono,visto,perfil
 const badge=document.createElement('button'),panel=document.createElement('dialog')
 const frecuencia=document.createTextNode('Diagnóstico'),coste=document.createElement('span')
 badge.id='mobileMeter';badge.setAttribute('aria-haspopup','dialog')
 badge.append(frecuencia,coste)
 panel.id='mobileReport'
 panel.innerHTML='<button autofocus>Copiar</button> <button>Cerrar</button> <button>Descargar JSON</button> <button>Compartir</button><pre></pre><details><summary>Pruebas automáticas · reinician el paseo</summary><p>Incluyen una pérdida de contexto simulada. Mantén la pestaña en primer plano.</p></details><details><summary>Registro completo</summary><pre></pre></details>'
 for(const [label,ensayo] of [['Breve','breve'],['33 min','30'],['63 min','60']]){
   const button=document.createElement('button')
   button.textContent=label
   button.onclick=()=>{
     const url=new URL(location.href)
     url.search='';url.searchParams.set('ensayo',ensayo)
     event('test-navigation',ensayo,true);location.assign(url)
   }
   panel.querySelector('details').append(button)
 }
 document.body.append(badge,panel)
 const report=()=>({session,previous,storage})
 const [copiar,close,save,share]=panel.querySelectorAll('button')
 const texto=(mallas,anterior=previous)=>crono&&visto?informe(crono,{view:visto,s:crono.s,perfil,gpu:storageBytes?.(),sesion:session,anterior,mallas}):null
 // Se copia lo que se está leyendo, no lo que haya cambiado mientras.
 copiar.onclick=async()=>{
   copiar.textContent=await copia(panel.querySelector('pre').textContent,panel)?'Copiado ✓':'Mantén pulsado el texto para copiarlo'
   setTimeout(()=>copiar.textContent='Copiar',2500)
 }
 // Las marcas del juego llegan vacías; aquí empiezan a contar.
 function medir(reloj,view,s){
   crono=medidor();crono.s=s;visto=view;enchufa(crono,view,s)
   session.pausas=crono.pausas
   reloj.pon=crono.pon;reloj.cuadro=crono.cuadro;reloj.turno=crono.turno
 }
 close.onclick=()=>panel.close()
 save.onclick=()=>downloadReport(report(),'Brisa-'+session.start)
 share.hidden=!navigator.share
 share.onclick=async()=>{
   const file=new File([JSON.stringify(report())],'Brisa.json',{type:'application/json'})
   try{
     if(navigator.canShare?.({files:[file]}))await navigator.share({files:[file]})
     else save.click()
   }catch(e){if(e.name!=='AbortError')save.click()}
 }
 badge.onclick=()=>{
   const [summary,raw]=panel.querySelectorAll('pre')
   summary.textContent=texto()??'SESIÓN ACTUAL\n'+overview(session)+'\n\nSESIÓN ANTERIOR\n'+overview(previous)
   raw.textContent=JSON.stringify(report(),null,2)
   panel.scrollTop=0
   panel.showModal()
 }
 function persist(force=false){
   const now=Date.now()
   if(!force&&now-written<15000)return
   written=now
   session.saved=now
   try{localStorage.setItem(key,JSON.stringify({session,prior:session.samples.length?undefined:previous}))}catch{storage=false}
 }
 function event(type,detail,force=false){
   session.events.push([Date.now(),type,detail])
   if(session.events.length>48)session.events.shift()
   persist(force)
 }
 function reset(){stamp=0;frames=[];cursor=0;crono?.reset();crono?.gpu?.reset()}
 for(const type of ['pagehide','pageshow','orientationchange','error','unhandledrejection'])addEventListener(type,e=>{
   if(type.startsWith('page')){session.closed=type==='pagehide'&&!e.persisted;reset()}
   event(type,e.message?.slice(0,160)??e.reason?.name??e.persisted,type==='pagehide')
 })
 for(const type of ['visibilitychange','freeze','resume'])document.addEventListener(type,()=>{
   reset();event(type,document.visibilityState,document.hidden)
 })
 canvas.addEventListener('webglcontextlost',()=>{session.lost=true;session.losses++;reset();event('contextlost',null,true)})
 canvas.addEventListener('webglcontextrestored',()=>{session.lost=false;session.restores++;event('contextrestored',null,true)})
 document.getElementById('loadAgain')?.addEventListener('click',()=>request('Reintentar'),true)
 function request(reason){session.request=reason;session.requestAt=Date.now();event('reload',reason,true)}
 event('boot',nav)
 function observe(gl){
   if(typeof WeakRef==='function')try{storageBytes=observeStorage(gl)}catch{event('gpu-unavailable')}
 }
 function sample(view,s,profile){
   const q=view.stream.stats(),assets=view.graphicsStats?.()
   return {at:Date.now(),...cadence(frames),...session.draw,...view.renderer.info.memory,
     visibles:crono&&{...crono.visible,intervalos:crono.cadenciaVisible},respuesta:crono?.mando.resumen,dibujoGpu:crono?.dibujoGpu,
     js:performance.memory?.usedJSHeapSize??null,gpu:storageBytes?.(),sectors:q,signs:view.signs?.stats(),
     models:assets&&{active:assets.active,bytes:assets.bytes,pending:assets.pending,limit:assets.limit},
     position:[...s.player()],profile,dpr:devicePixelRatio,viewport:[innerWidth,innerHeight],size:[canvas.width,canvas.height]}
 }
 let ancho,alto
 function frame(now,active,view,s,profile){
   const cambio=perfil!==profile
   perfil=profile
   if(!view||!active){stamp=0;return}
   if(cambio||ancho!==canvas.width||alto!==canvas.height){
     crono?.gpu?.reset()
     ancho=canvas.width;alto=canvas.height
     event('buffer',[ancho,alto,profile])
   }
   // La bajada del principio no es juego.
   if(view.arrival)crono?.reset()
   if(info!==view.renderer.info){
     passes?.dispose();info=view.renderer.info;passes=countPasses(info)
   }
   session.draw=passes.take()
   if(stamp&&now>stamp){frames[cursor++%300]=now-stamp}
   stamp=now
   if(now-last<2000)return
   last=now
   const row=sample(view,s,profile)
   session.samples.push(row)
   if(session.samples.length>18)session.samples.shift()
   const t=crono?.tramos.at(-1)
   if(t)badge.title=reparto(t.cuenta,t.n)
   frecuencia.data=(row.fps??'…')+' FPS'
   coste.textContent=(t?((t.ms-t.cuenta.espera)/t.n).toFixed(1)+' ms de juego':row.sectors.blocks+' sectores')+(storage?'':' · sin guardar')
   badge.setAttribute('aria-label','Abrir diagnóstico. '+frecuencia.data+' · '+coste.textContent)
   // La sesión anterior se añade al abrir el panel. Si se guarda otra vez
   // aquí, una serie de cierres encadena todos los informes en el almacén.
   if(crono&&now-anotado>15000){anotado=now;session.texto=texto(NaN,null)}
   persist()
 }
 return {observe,medir,get crono(){return crono},request,frame,sample,reset,event,report,open:badge.onclick}
}

// Fixed Eco comparison. Keep captures out of localStorage and out of timed frames.
export function comparison(diag,travel){
 const stops=['centro','torreon','gran-avinguda-217','voramar']
 const rows=[],images={}
 let start=0,warm=0,index=0
 return (now,view,s)=>{
   if(index>=12)return
   const q=view.stream.stats()
   if(!start){
     if(q.pending+q.queued+q.waiting||view.graphicsStats?.().pending||warm++<18)return
     diag.reset();start=now;return
   }
   if(now-start<3000)return
   const id=stops[index%4]
   rows.push({id,...diag.sample(view,s,'Eco'),geometryBytes:geometryBytes(view.scene)})
   if(index<4)images[id]=view.renderer.domElement.toDataURL('image/jpeg',.94)
   index++;warm=start=0
   if(index<12)return travel(stops[index%4])
   const save=document.createElement('button')
   save.id='saveComparison';save.textContent='Descargar comparativa'
   save.onclick=()=>downloadReport({rows,images,userAgent:navigator.userAgent},'Brisa-muestra-'+Date.now())
   document.body.append(save)
 }
}
