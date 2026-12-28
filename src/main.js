import {decodeBase64} from './base64.js'
import {qualityController,stages} from './mobileQuality.js'
import {checkpoint,frameLoop} from './mobileSession.js'
import {touchControls,pickAction} from './touch.js'
import {sprintSpeed} from './motion.js'
import {shopPin} from './shopRoutes.js'
import {resolutionKey,preferredResolution} from './resolution.js'
import {alivio,vigia} from './alivio.js'
import {turnos} from './acabado/piloto/obra.js'
import {deviceTest,openTrafficTest} from './deviceTest.js'
import {photoControls} from './photoUI.js'
import {scenicAngle} from './coastTour.js'
import {galleryGlance,galleryTilt} from './galleryTour.js'
import {streetGlance} from './nightTour.js'
import {atPlane,atParking,byGate,canWalkBack} from './flight.js'
import {flightHud} from './flightUI.js'
import {linkAirport} from './airfield.js'
import {tourControls} from './tourUI.js'
import {breakdown,detour} from './incidents.js'
import {venues,venue,stampsKey} from './venues.js'
import {climbKey,loadBests,timeLabel} from './hill.js'
import {fleet,byId,faults,profileKey} from './vehicles.js'
import {garageUI} from './garageUI.js'
import {labControls,loadPhysics} from './labUI.js'
import {frameCounter,meterLabel} from './meter.js'
import {reloj} from './reloj.js'
import {trips,jump,paseoLibre,tripIndex,mapLink,tripGroups,matchingTrips,nextTripIndex,walkingPlace} from './trips.js'
import {survey,inlandPlan} from './survey.js'
import {prepareSurfaces} from './surfaceMaps.js'
import {surfaceMap} from './texture.js'
import {momentos,momentoDe} from './momentos.js'
import {simulation,jobs,hhmm,days,diff} from './sim.js'
import {dist,clamp} from './geo.js'
import {litoral} from './litoral.js'
import {levante} from './levante.js'
import {vistaPorPartes} from './graphics/game.js'
import {recoge,porPartes} from './recoge.js'
import {radar} from './radar.js'
import {bike} from './bici.js'
import {phoneTilt,gamepad,blend} from './bikeControls.js'
import {descent} from './llegada/bajada.js'
import {bikeTips,bikeGear,bikeSound,chime} from './bikeUI.js'

const $=id=>document.getElementById(id)
const text=(id,t)=>{if($(id).textContent!==String(t))$(id).textContent=t}
const events=[
 ['La doble fila','Lunes · 08:35 · CEIP Santa Àgueda',4,515],
 ['Una mochila olvidada','Miércoles · 08:50 · Doloretes',5,3410],
 ['¿Dónde cabe la sombrilla?','Sábado · 12:15 · Els Terrers',9,7935],
 ['La última y nos vamos','Viernes · 23:35 · Carrer dels Dolors',12,7175],
 ['Amanecer en el Voramar','Domingo · 06:55 · Junto al hotel',2,9055]
]
const recordsKey='brisa-1'
const diagnosticParams=new URLSearchParams(location.search)
let lost=false,ready=false,resizeTimer,restorePending=false
const clock=frameLoop(loop)
const compare=diagnosticParams.get('ensayo')==='comparar'
const soak=diagnosticParams.get('ensayo')
const testing=['breve','30','60'].includes(soak)
let run
const canvas=$('view'),diagnostic=window.brisaTools?.diagnostics(canvas),avisos=window.brisaAvisos
avisos?.etapa('programa')
const compareFrame=compare&&diagnostic?window.brisaTools.comparison(diagnostic,id=>quick(trips.findIndex(t=>t.id===id))):null
const coarse=testing||compare||matchMedia('(pointer:coarse)').matches||
 (navigator.maxTouchPoints>1&&matchMedia('(any-pointer:coarse)').matches)
const savePoint=coarse&&!compare&&!diagnosticParams.has('ensayo')?checkpoint():null
const controller=qualityController(coarse)
const pedido=diagnosticParams.get('alivio')
const ayuda=coarse&&!compare&&pedido!=='no'?vigia({menosPuntos:()=>!!view?.menosPuntos(),fijo:pedido?+pedido||0:null}):null
let policy='manual'
const stage=()=>policy==='auto'?controller.stage:policy==='stable'?5:high?0:4
const profileName=()=>flat?'Cenital':policy==='manual'?high?'Alta':'Eco':(policy==='auto'?'Auto · ':'')+stages[stage()]
function setPolicy(mode){
 policy=mode
 controller.suspend()
 high=stage()<3
 diagnostic?.event('profile',profileName())
 resize()
}
let clarity='auto'
if(compare)clarity='original'
else if(coarse)try{clarity=preferredResolution(localStorage)}catch{}
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
// The game owns every gesture. Safari ignores user-scalable=no, so cancel
// its pinch here; touch-action in the style sheet covers the double tap.
for(const type of ['gesturestart','gesturechange','gestureend'])
 document.addEventListener(type,e=>e.preventDefault(),{passive:false})
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false})
document.addEventListener('dblclick',e=>e.preventDefault())
addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false})
document.addEventListener('contextmenu',e=>{if(coarse&&!e.target.closest?.('input,a'))e.preventDefault()})
import {visits} from './visits.js'
import {pieza,FalloCarga} from './acabado/pieza.js'
import {abre} from './trazado/abre.js'
import {ponCaras} from './parcelasA/alzados.js'
import {abrePozo,sueltaPlano} from './sueltaPlano.js'
let panelYa=false
let s,view,map,atlas,records={},keys={},paused=false,high=!coarse,flat=false,cam=0,orbit=0,lift=0,touch,selected=0,timeout,sound,frameTime,previous=0
try{
 const saved=JSON.parse(localStorage.getItem(recordsKey))
 for(const i of jobs.keys())if(Number.isSafeInteger(saved?.[i])&&saved[i]>0)records[i]=saved[i]
}catch{}
function notice(t,save=false){
 if(save)try{localStorage.setItem(recordsKey,JSON.stringify(records))}catch{}
 text('toast',t);$('toast').hidden=false
 clearTimeout(timeout);timeout=setTimeout(()=>$('toast').hidden=true,save?4800:2400)
}
function duration(seconds){
 const t=Math.max(0,Math.ceil(seconds))
 return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}
function button(parent,label,fn,detail='',badge=''){
 const el=document.createElement('button'),span=document.createElement('span')
 span.textContent=label;el.append(span)
 if(detail){const small=document.createElement('small');small.textContent=detail;span.append(small)}
 if(badge){const b=document.createElement('b');b.textContent=badge;el.append(b)}
 el.onclick=fn;$(parent).append(el);return el
}
const benchmarkStart=params=>['prueba','fisica','motor','caso'].some(name=>params.has(name))
// La bici se conduce en primera persona salvo que se cambie la cámara.
function resetCamera(){cam=s?.riding()&&!s.foot&&!s.flight?3:0;orbit=lift=0;frameTime=0}
let pad,tips,tilt
let lastTrip=-1,tripGroup='Todos',labUI,garagePanel,tours,pictures
const tripButtons=new Map()
function routeShop(t){
 const pin=shopPin(s,t)
 s.free(pin);shareLocation();resetCamera();lastTrip=-1;resume()
 notice('GPS · '+pin.label+' · '+Math.round(pin.metres)+' m a pie desde la vía')
}
function searchTrips(){
 const query=$('tripSearch').value.trim(),ids=tripGroups[tripGroup]
 const results=matchingTrips(ids,query)
 $('stops').replaceChildren(...results.map(id=>tripButtons.get(id)))
 $('pubWalk').hidden=tripGroup!=='Pubs'||!!query
 $('galleryWalk').hidden=tripGroup!=='Costa'||!!query
 text('matches',query?(results.length?results.length+' / '+ids.length:'Sin resultados'):'')
 text('nextTrip',query?'Ir al primero':'Siguiente →')
 $('nextTrip').disabled=!results.length
}
function openResult(){
 if(!$('tripSearch').value.trim())return cycleTrip(1)
 $('stops').querySelector('[data-vista]')?.click()
}
function filterTrips(group){
 tripGroup=group
 for(const el of $('tripFilters').children)el.setAttribute('aria-pressed',el.dataset.group===group)
 $('tripSearch').value=''
 $('tripSearch').placeholder=group==='Todos'?'Buscar lugar, calle o comercio':'Buscar en '+group
 searchTrips()
 for(const el of $('stops').querySelectorAll('[data-vista]')){
   const current=el.dataset.vista===trips[lastTrip]?.id
   el.classList.toggle('current',current)
   if(current)el.setAttribute('aria-current','location')
   else el.removeAttribute('aria-current')
 }
 $('pages').scrollTop=0
}
function shareLocation(key,value){
 try{
   const url=new URL(location.href)
   for(const name of ['vista','punto','destino','mision','interior','suceso','ruta','reto'])url.searchParams.delete(name)
   if(value!=='impactos'){url.searchParams.delete('prueba');url.searchParams.delete('motor');url.searchParams.delete('caso')}
   if(key)url.searchParams.set(key,value)
   if(key==='mision'&&s.goldRun)url.searchParams.set('reto','oro')
   if(url.searchParams.has('coche'))url.searchParams.set('coche',s.riding()?bike.id:s.garage.id)
   history.replaceState(null,'',url)
 }catch{}
}
function mapTravel(){
 if(s.coastalStop(selected)){
   s.free()
   s.travel(selected)
   s.free(map.airfield.index)
   shareLocation('destino',map.airfield.index+1)
   resetCamera()
   if(paused)resume()
   notice('Desde la Ratlla · Sigue recto por la costa hacia el aeródromo')
   return
 }
 s.free();s.travel(selected);resetCamera()
 if(paused)resume()
 if(selected.p)shareLocation('punto',selected.p.map(v=>v.toFixed(2)).join(','))
 else shareLocation('destino',selected+1)
 notice(selected.label||map.sites[selected][0])
}
function quick(i,auto=false){
 const t=trips[i]
 if(!tripGroups[tripGroup].includes(t.id))tripGroup='Todos'
 const ids=tripGroups[tripGroup]
 jump(s,t);lastTrip=i;keys={};touch?.clear();resetCamera()
 if(t.shop||t.first){cam=3;lift=t.lift??0}
 else if(t.overlook){cam=1;lift=t.lift??0}
 if(paused)resume()
 shareLocation('vista',t.id)
 if(s.lab){
   $('toast').hidden=true;labUI.start(auto)
   if(s.lab.mode==='cadena'||s.lab.mode==='derrape'||s.lab.mode==='trafico')cam=1
   return
 }
 if(t.airport)return notice('Aeroclub · Sigue la recta del litoral y aparca junto a la entrada')
 if(t.shop)return notice((t.shop.sign||t.name)+' · '+t.shop.address)
 notice(t.name+' · '+(s.foot?'A pie':s.riding()?'En bici':'En coche')+' · '+(ids.indexOf(t.id)+1)+' / '+ids.length)
}
const cycleTrip=dir=>quick(nextTripIndex(lastTrip,dir,tripGroup))
function streetEvent(){
 breakdown(s)
 lastTrip=-1;keys={};resetCamera();shareLocation('suceso','averia')
 if(paused)resume()
 notice('Avería en Ausiàs March · Espera a que pase la furgoneta')
}
function diversionEvent(){
 detour(s)
 lastTrip=-1;keys={};resetCamera();shareLocation('suceso','desvio')
 if(paused)resume()
 notice('Santa Àgueda · Sigue al coche por Santa Rita')
}
function story(i,challenge=false){
 s.start(i,challenge);lastTrip=-1;shareLocation('mision',jobs[i].id);resetCamera()
 if(paused)resume()
 notice((s.goldRun?'Reto de oro · ':'')+jobs[i].title)
}
function indoors(v){
 s.free();s.time=659;s.culture.visit(v);s.culture.enter(v);lastTrip=-1
 shareLocation('interior',v.id);resetCamera()
 if(paused)resume()
 notice(v.label+' · '+v.title)
}
let shown
function dialogue(){
 if(s.dialog===shown)return
 shown=s.dialog
 $('dialog').hidden=!shown
 if(!shown)pictures.review(null)
 for(const el of $('hud').children)if(el!==$('dialog'))el.inert=!!shown
 keys={};touch?.clear()
 if(!shown){document.activeElement?.blur();return}
 $('toast').hidden=true
 text('character',shown.name);text('role',shown.role);text('line',shown.line);pictures.review(shown)
 $('answers').replaceChildren()
 shown.options.forEach((value,i)=>{
   const answer=button('answers',value,()=>respond(i))
   const n=document.createElement('kbd');n.textContent=i+1;answer.prepend(n)
 })
 $('answers').firstElementChild.focus({preventScroll:true})
}
function respond(i){
 const finish=s.dialog?.at==='finish'||s.dialog?.at==='sprint'
 const album=s.dialog?.at==='picture'&&!s.photos.active()&&i===0
 if(i===-1)s.dialog=null
 else s.choose(i)
 if(finish){if(!s.race&&!s.goldRun)shareLocation();resetCamera()}
 if(s.dialog==null&&s.photos.active())resetCamera()
 dialogue()
 if(album)openAlbum()
}
function openAlbum(){
 menu('world')
 $('book').scrollIntoView({block:'start'})
 $($('saveSheet').hidden?'startAlbum':'saveSheet').focus({preventScroll:true})
}
function physicsLabel(){
 const {pending,selected,stats}=s.physics
 const button=$('contacts')
 button.disabled=pending
 button.setAttribute('aria-pressed',String(selected))
 text('contacts',pending?'Preparando Rapier…':selected?'Usar contactos clásicos':'Probar contactos Rapier')
 text('solver',pending?'Cargando el motor de física':selected?
   (stats?'Rapier · '+stats.active+' cerca · '+stats.hits+(stats.hits===1?' impacto':' impactos'):'Rapier · Listo para el paseo libre'):'Contactos clásicos')
}
async function setContacts(value){
 const ready=s.physics.select(value?loadPhysics:null)
 physicsLabel()
 await ready
 physicsLabel()
 try{
   const url=new URL(location.href)
   if(s.physics.selected)url.searchParams.set('fisica','rapier')
   else url.searchParams.delete('fisica')
   history.replaceState(null,'',url)
 }catch{}
}
function controls(){
 const entrada=diagnostic?t=>diagnostic.crono?.mando.entrada(t):undefined
 const controls={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'brake',ShiftLeft:'run',ShiftRight:'run'}
 function command(code,target){
  // Lo que dice el panel cambia ya, sin esperar a su turno.
  panelYa=true
  if(s.dialog)return
  if(code==='Escape'||code==='KeyP'){return paused?resume():menu('jobs')}
  if(code==='KeyL')return paused&&!$('garage').hidden?resume():menu('garage')
  if(code==='KeyM')return paused?resume():menu('map')
  if(code==='KeyJ')return paused&&!$('trips').hidden?resume():menu('trips')
  if(!paused||!$('trips').hidden){
    if(/^(Digit|Numpad)[0-9]$/.test(code))return quick((Number(code.at(-1))||10)-1)
    if(code==='KeyN'||code==='KeyB')return cycleTrip(code==='KeyN'?1:-1)
  }
  if(paused)return
  if(s.flight){
    if(code==='KeyW'||code==='ArrowUp')return s.pilot.depart()
    if(code==='KeyG'||code==='KeyQ')return s.pilot.tour()
    if(['KeyR','KeyE','KeyF'].includes(code))return s.pilot.back()
  }
  if(code==='KeyQ'&&atParking(s))return tours.begin(true,true,true)
  if(code==='KeyQ'&&atPlane(s)&&!s.tour)return canWalkBack(s)?tours.begin(true,true,'parking'):s.toggle()
  if(s.tour&&code==='KeyG')return tours.pause()
  if(s.tour?.walk&&code==='KeyX')return tours.pace()
  if(s.tour&&code==='KeyQ')return
  labUI.key(code)
  if(code==='KeyE'||code==='KeyF'){
    if(s.photos.active())shareLocation()
    touch.clear(true)
    s.toggle(target);resetCamera()
  }
  if(code==='KeyC'){
    if(s.room)s.room.show=false
    cam=(cam+1)%(s.room?3:4)
    orbit=lift=0
    if(cam===1&&s.foot&&!flat&&!s.room&&!s.tour&&!s.lab&&!s.flight)
      notice(coarse?'Vista alta · Baja la palanca derecha para subir':'Vista alta · Arrastra hacia abajo para subir')
  }
  if(code==='KeyV'&&!flat&&!s.room){cam=cam===3?0:3;orbit=lift=0}
  if(code==='KeyI'&&!flat&&!s.foot&&Math.abs(s.speed)<.3){
    const show=cam!==0||Math.abs(orbit)<.01
    cam=orbit=lift=0;frameTime=0
    if(show){orbit=.78;lift=-.32}
  }
  if(code==='KeyK'&&!flat)photoPending=true
  if(code==='KeyR')repair()
  if(code==='KeyQ'){
    if(s.photos.active())return pictures.open()
    if(s.nearStart())return story(jobs.findIndex(j=>j.hill))
    if(!s.culture.nearby()&&s.incidents.call(s))return notice('Taller avisado · Aléjate 65 m para que retiren el coche')
    const room=s.room
    if(!s.culture.act()){if(!s.room)notice(s.talk());else notice('Acércate al rombo amarillo')}
    if(room!==s.room){touch.clear(true);resetCamera()}
    dialogue()
  }
  if(code==='KeyH'&&s.riding()&&!s.foot)ringBell()
  if(code==='KeyT')menu('world')
 }
 pad=gamepad(command)
 addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||paused&&e.target.matches('input,select')&&e.code!=='Escape')return
   if(s.photos.lens)return pictures.key(e)
   if(s.dialog){
     if(e.code==='Tab'){
       const list=Array.from($('dialog').querySelectorAll('button'))
       const step=e.shiftKey?-1:1
       list[(list.indexOf(document.activeElement)+list.length+step)%list.length].focus()
       e.preventDefault();return
     }
     e.preventDefault()
     if(e.repeat)return
     if(e.code==='Escape')respond(-1)
     else if(/^(Digit|Numpad)[1-9]$/.test(e.code))respond(Number(e.code.at(-1))-1)
     else if((e.code==='Enter'||e.code==='Space')&&$('dialog').contains(document.activeElement))document.activeElement.click()
     else if(e.code==='KeyQ'&&s.dialog.options.length===1)respond(0)
     else if(['ArrowLeft','ArrowRight'].includes(e.code)){
       const list=[...$('answers').children],i=list.indexOf(document.activeElement)
       list[(i+list.length+(e.code==='ArrowRight'?1:-1))%list.length].focus()
     }
     return
   }
   if(!paused&&controls[e.code]){e.preventDefault();keys[controls[e.code]]=true;if(!e.repeat)entrada?.(e.timeStamp)}
   if(!e.repeat)command(e.code)
 })
 addEventListener('keyup',e=>{pictures.release(e.code);if(controls[e.code])keys[controls[e.code]]=false})
 addEventListener('blur',()=>{keys={};touch?.clear();if(s.photos.lens)return pictures.clear();if(!s.dialog&&!paused&&s.t>2)menu('jobs')})
 touch=touchControls($,{
   entrada,
   active:()=>!paused&&!s.dialog&&!s.photos.lens,
   depart(){if(s.flight)s.pilot.depart()},
   cycling:()=>s.riding()&&!s.foot&&!s.flight&&!s.room,
   look(dx,dy){
     if(s.room)s.room.show=false
     if(coarse&&s.foot&&!s.flight&&!s.tour)s.angle+=dx
     else orbit+=dx
     lift=clamp(lift+dy,-1.4,6)
   },
   context(x,y){
     if(s.tour||s.lab||s.race||s.readyToGo)return
     if(x!=null)return pickAction(s,x,y,flat?atlas.project:view.project)
     if(s.flight)return s.flight.mode==='stand'?{key:'KeyE'}:null
     if(s.photos.active())return s.photos.near()?{key:'KeyQ'}:null
     if(atPlane(s))return {key:'KeyE'}
     if(s.culture.nearby()||s.foot&&s.speaker||atParking(s))return {key:'KeyQ'}
     if(s.room||s.foot&&s.rides().length||!s.foot&&Math.abs(s.speed)<=2.5)return {key:'KeyE'}
   },
   action({person,key,target}){
     if(person){s.speaker=person;notice(s.talk());return}
     command(key,target)
   }
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden){keys={};touch.clear()}})
 $('leaveChat').onclick=()=>respond(-1)
 $('speak').onclick=()=>command('KeyQ')
 $('openAlbum').onclick=openAlbum
 $('startAlbum').onclick=()=>story(jobs.findIndex(j=>j.photos))
 $('carKey').onclick=()=>menu('garage')
 $('bell').onclick=()=>command('KeyH')
 tilt=phoneTilt();tips=bikeTips($('bikeTip'),coarse)
 $('tilt').hidden=!coarse||!globalThis.DeviceOrientationEvent
 $('tilt').onclick=async()=>{
   const problem=await tilt.toggle()
   $('tilt').setAttribute('aria-pressed',String(tilt.on))
   if(problem)$('tilt').textContent=problem
 }
 $('exit').onclick=()=>command(s.race?'KeyR':'KeyE');$('cam').onclick=()=>command('KeyC')
 $('pause').onclick=()=>menu('jobs')
 $('objective').onclick=()=>s.flight?s.pilot.tour():s.tour?tours.pause():menu('jobs')
 $('mapKey').onclick=()=>menu('map');$('clock').onclick=()=>menu('world')
 $('close').onclick=$('resume').onclick=resume
 $('showGhost').onchange=e=>{
   s.showGhost=e.target.checked
   try{localStorage.setItem('brisa-referencia-1',JSON.stringify(s.showGhost))}catch{}
 }
 $('free').onclick=()=>{s.free();shareLocation();resume()}
 $('tripKey').onclick=()=>menu('trips')
 $('nextTrip').onclick=openResult
 $('tripSearch').oninput=()=>{
   searchTrips()
   const finder=$('tripFinder'),box=$('pages').getBoundingClientRect()
   if(box.bottom-finder.getBoundingClientRect().bottom<85)finder.scrollIntoView({block:'start'})
 }
 $('tripSearch').onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing){e.preventDefault();openResult()}
   if(e.key==='Escape'&&e.currentTarget.value){
     e.stopPropagation();e.preventDefault();e.currentTarget.value='';searchTrips()
   }
 }
 for(const [group,ids] of Object.entries(tripGroups)){
   const el=button('tripFilters',group,()=>filterTrips(group),'',String(ids.length))
   el.dataset.group=group
 }
 trips.forEach((t,i)=>{
   const el=button('stops',t.name,()=>quick(i),t.detail,t.visit!=null||t.walk?'A pie':'Coche')
   el.dataset.vista=t.id
   if(t.shop||t.airport){
     const row=document.createElement('div')
     row.className='shopChoice'
     const pin=document.createElement('button')
     pin.textContent='GPS'
     if(t.airport){
       pin.id='airportGPS'
       pin.setAttribute('aria-label','Marcar ruta al aeródromo por la costa')
       pin.onclick=()=>{s.free(s.airIndex);shareLocation();resetCamera();lastTrip=-1;resume();notice('GPS · Al aeroclub por la Ratlla')}
       el.setAttribute('aria-label','Ir a la Ratlla para conducir hasta la avioneta')
     }else{
       pin.dataset.gps=t.id
       pin.setAttribute('aria-label','Marcar ruta a '+t.name+' · '+t.shop.address)
       pin.onclick=()=>routeShop(t)
       el.setAttribute('aria-label','Viaje rápido a '+t.name+' · '+t.shop.address)
     }
     row.append(el,pin)
     tripButtons.set(t.id,row)
   }else tripButtons.set(t.id,el)
   const n=document.createElement('i');n.textContent=i<10?(i+1)%10:'↗';el.prepend(n)
 })
 $('go').onclick=()=>{s.free(selected);shareLocation();resetCamera();resume()}
 $('travel').onclick=mapTravel
 $('full').onclick=e=>{
   const r=e.currentTarget.getBoundingClientRect()
   selected=atlas.select((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);places();$('places').children[selected]?.scrollIntoView({block:'nearest'})
 }
 $('apply').onclick=()=>{
   const value=$('hour').valueAsNumber
   if(!Number.isFinite(value))return
   s.free();shareLocation();s.time=Number($('choose').value)*1440+value/60000;s.ponHora(s.time);s.people=[];s.traffic=[];s.incidents.reset();s.diversions.clear();resume()
 }
 $('export').onclick=()=>{
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(map,(key,value)=>key==='roofRecord'?undefined:value)],{type:'application/json'}));a.download='benicassim.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 visits.forEach(([name],i)=>button('tour',name,()=>{s.visit(i);shareLocation();resetCamera();resume();notice(name+' · R para volver al coche')},'','↗'))
 for(const m of momentos)button('momentos',m.nombre,()=>{s.ponHora(s.rhythm.day*1440+m.h*60);resume();notice(m.nombre)}).dataset.momento=m.nombre
 button('times','Una avería en Ausiàs March',streetEvent,'Lunes · 17:17 · Observa el desvío y avisa al taller','Ir ▸').id='breakdown'
 button('times','Desvío en Santa Àgueda',diversionEvent,'Lunes · 17:17 · Sigue al compacto por Santa Rita y la Vinya','Ir ▸').id='diversion'
 for(const [title,detail,id,time] of events)button('times',title,()=>{s.free();s.time=time;s.travel(id);shareLocation();resetCamera();resume();notice(title)},detail,'Ir ▸')
 days.forEach((v,i)=>$('choose').add(new Option(v,i)))
 for(const el of document.querySelectorAll('[data-tab]'))el.onclick=()=>menu(el.dataset.tab)
 for(const [name,key] of [['Conducir, pedalear o caminar','WASD / Flechas'],['Bici: de pie / timbre','Mayús / H'],['Bici: derrapar','Espacio y girar'],['Frenar / correr a pie','Espacio / Mayús'],['Subir al coche más cercano o bajar','E / F'],['Abrir el garaje','L'],['Hablar, entrar o interactuar a pie','Q'],['Salir de una sala','E'],['Responder en un diálogo','1, 2, 3'],['Cámara / mirar','C / Arrastrar'],['Vista del conductor o de la cabina','V'],['Avioneta desde la Ratlla','T · Ciudad'],['Despegar / paseo guiado','W / G'],['Girar / subir o bajar en vuelo','A D / W S'],['Volver al aeródromo','R'],['Abrir cámara y disparar en el álbum','Q'],['Centrar, zoom e ilustración','F / Z / V'],['Ver coche en parado / foto 3D','I / K'],['Viajes rápidos','J / 1–9'],['Prueba de impactos / ensayo','0 / G'],['Cambiar de ensayo','Z'],['Motor o variante / límites físicos','X / H'],['Vista anterior / siguiente','B / N'],['Mapa / día y hora','M / T'],['Recolocar coche / rescate en la subida','R'],['Misiones y pausa','Esc']]){
   const row=document.createElement('div'),b=document.createElement('b');row.textContent=name;b.textContent=key;row.append(b);$('controls').append(row)
 }
 $('contacts').onclick=()=>setContacts(!s.physics.selected)
 $('showMobileLog').onclick=()=>{
   if(diagnostic)return diagnostic.open()
   const url=new URL(location.href)
   url.searchParams.set('diagnostico','1')
   location.assign(url)
 }
 $('showMobileLog').textContent=diagnostic?'Consultar diagnóstico':'Activar diagnóstico · reinicia el juego'
 $('version').textContent=window.brisaVersion?.texto||''
 $('avisosKey').parentElement.hidden=!avisos
 if(avisos){
   const pinta=()=>$('avisosKey').textContent='Avisos de fallos · '+(avisos.activos?'activados':'desactivados')
   $('avisosKey').hidden=false;pinta()
   $('avisosKey').onclick=()=>{avisos.cambia();pinta()}
 }
 $('toDevice').onclick=()=>openTrafficTest(high)
 $('quality').onclick=()=>{high=!high;setPolicy('manual')}
 $('autoProfile').onclick=()=>setPolicy(policy==='auto'?'manual':'auto')
 $('stableProfile').onclick=()=>setPolicy(policy==='stable'?'manual':'stable')
 for(const option of document.querySelectorAll('[data-clarity]'))option.onclick=()=>{
   if(!view||flat||!coarse||clarity===option.dataset.clarity)return
   clarity=option.dataset.clarity
   try{localStorage.setItem(resolutionKey,clarity)}catch{}
   resize()
 }
 function repair(){s.rescue();resetCamera()}
 $('damage').onclick=repair
 $('reset').onclick=()=>{repair();resume()}
 $('flat').onclick=()=>{flat=!flat;resize();resume()}
 $('audio').onclick=toggleAudio
 addEventListener('resize',()=>{
   touch.clear();clearTimeout(resizeTimer)
   resizeTimer=setTimeout(()=>{
     if(!document.hidden&&(!lost||flat)&&innerWidth&&innerHeight){
       resize();diagnostic?.event('resize',[innerWidth,innerHeight])
     }
   },100)
 })
 const recover=$('recoverWalk')
 recover.hidden=!savePoint?.available
 recover.onclick=()=>{
   const camera=savePoint.recover(s)
   recover.hidden=true
   if(camera==null)return notice('No se pudo recuperar el paseo')
   resetCamera();cam=camera;shareLocation();resume();notice('Paseo recuperado')
 }
 const full=$('mobileFull')
 full.hidden=!coarse||!document.fullscreenEnabled
 full.onclick=async()=>{
   try{
     if(document.fullscreenElement)await document.exitFullscreen()
     else await document.documentElement.requestFullscreen()
   }catch{notice('Pantalla completa no disponible')}
 }
}
function showResolution(){
 $('clarity').hidden=(!coarse&&policy!=='auto')||flat||!view||!!s.photos.lens
 if($('clarity').hidden)return
 const {width,height}=$('view')
 text('renderSize',width+' × '+height+' px')
 $('clarity').querySelector('.clarity-pick').hidden=!coarse
 if(!coarse){
   text('clarityDetail','Automático ajusta la resolución y los efectos según la fluidez. Al recuperar el ritmo, vuelve a subir la calidad.')
   return
 }
 for(const option of document.querySelectorAll('[data-clarity]'))option.setAttribute('aria-pressed',String(option.dataset.clarity===clarity))
 text('clarityDetail',{
   auto:'Ajusta la resolución mientras juegas para mantener la fluidez.',
   original:'Mantiene la resolución fija de la versión anterior en Eco y Alta.',
   sharp:'Da más detalle a las fachadas. Puede consumir más batería y reducir la fluidez.'
 }[clarity])
}
function resize(){
 $('view').hidden=flat;$('aerial').hidden=!flat
 const w=flat?(s.photos.lens?900:innerWidth):1,h=flat?(s.photos.lens?600:innerHeight):1
 if($('aerial').width!==w)$('aerial').width=w
 if($('aerial').height!==h)$('aerial').height=h
 if(!lost)view?.resize(high,clarity,stage(),policy==='auto'?controller.maxPixels:Infinity)
 $('autoProfile').setAttribute('aria-pressed',String(policy==='auto'))
 $('stableProfile').setAttribute('aria-pressed',String(policy==='stable'))
 $('extraProfiles').hidden=!view||flat||!!s.photos.lens
 showResolution()
 if(s.photos.lens)pictures.redraw()
 text('quality',policy==='manual'?high?'Calidad alta':'Calidad eco':profileName());text('flat',flat?'Vista 3D':'Vista cenital')
 $('quality').disabled=$('flat').disabled=!view||lost
 $('graphicsSettings').hidden=flat||!view?.graphicsStats||!!s.photos.lens
}
function places(){
 $('places').replaceChildren()
 map.sites.forEach(([name],i)=>button('places',(i+1)+' · '+name,()=>{selected=i;places();$('places').children[i].scrollIntoView({block:'nearest'})}).classList.toggle('active',i===selected))
 text('where',s.coastalStop(selected)?'El GPS te lleva al aparcamiento. Viajar te sitúa al inicio de la recta, en la costa.':selected.p?selected.label+' · Vía accesible a '+Math.round(selected.d)+' m del punto pulsado':'Elige un destino o pulsa una calle en el mapa.')
 text('travel',s.coastalStop(selected)?'Ir a la Ratlla':'Viaje rápido')
 atlas.draw($('full'),true,selected)
}
function menu(id){
 paused=true;keys={};touch?.clear()
 clock.stop();run?.suspend();controller.suspend();diagnostic?.reset()
 if(padWatch==null)padWatch=setInterval(()=>pad?.read(false,false),90)
 view?.adapt(0,false)
 tours?.frame(performance.now(),false)
 $('menu').hidden=false;$('hud').hidden=true
 document.querySelectorAll('.on').forEach(el=>el.classList.remove('on'))
 document.querySelectorAll('[data-tab]').forEach(el=>{el.classList.toggle('active',el.dataset.tab===id);$(el.dataset.tab).hidden=el.dataset.tab!==id})
 $('pages').scrollTop=0
 if(sound)sound.ctx.suspend()
 if(id==='garage'){
   text('garageCurrent',(s.borrowed?'De la calle · ':'En uso · ')+s.vehicle.name)
   garagePanel()
 }
 if(id==='settings'){physicsLabel();showResolution()}
 if(id==='map')places()
 if(id==='trips')filterTrips(tripGroup)
 if(id==='world'){
   pictures.gallery()
   for(const b of $('momentos').children)b.setAttribute('aria-pressed',b.dataset.momento===momentoDe(s.rhythm.h).nombre)
   $('choose').value=s.rhythm.day;$('hour').value=hhmm(s.time)
   $('venues').replaceChildren()
   for(const v of venues){
     const b=button('venues',v.label,()=>indoors(v),v.title+' · '+v.person,s.culture.pass.has(v.id)?'✓ Sello':'Entrar')
     b.dataset.place=v.id
     const gps=button('venues','GPS',()=>{
       s.toVenue(v);shareLocation();resetCamera();resume();notice('Ruta a '+v.label)
     })
     gps.dataset.door=v.id
     gps.setAttribute('aria-label','Marcar ruta a '+v.label)
   }
 }
 if(id==='jobs'){
   $('sprints').replaceChildren();$('list').replaceChildren();$('journey').replaceChildren();$('stories').replaceChildren();$('ascent').replaceChildren()
   $('showGhost').checked=s.showGhost
   $('podium').replaceChildren()
   for(const v of fleet){
     const ms=s.bests[v.id]?.splits.at(-1),node=document.createElement('span'),value=document.createElement('b')
     node.classList.toggle('chosen',s.garage.id===v.id)
     value.textContent=ms?timeLabel(ms):'—'
     node.append(v.name,value);$('podium').append(node)
   }
   text('collected',s.culture.pass.size+' / 3 sellos')
   let total=0,done=0
   jobs.forEach((j,i)=>{
    if(records[i]){total+=j.cash;done++}
    if(j.gold){
      const option=button('sprints',j.title,()=>story(i,true),'',duration(j.gold))
      option.dataset.gold=j.id
      option.classList.toggle('won',records[i]<=j.gold)
      if(records[i]<=j.gold)option.querySelector('b').textContent='✓ '+duration(records[i])
    }
    const mark=j.gold&&records[i]?(records[i]<=j.gold?'Oro · ':'')+duration(records[i]):records[i]+' s'
    const badge=records[i]?'✓ '+(j.hill?'Meta':j.photos?'Álbum':mark):j.cash+' €'
    const summary=j.time?j.intro+' Límite '+duration(j.time)+' · Oro '+duration(j.gold)+'.':j.intro
    const line=button(j.hill?'ascent':j.photos?'journey':j.venue?'stories':'list',(i===s.job?'↻  ':'')+j.title,()=>story(i),summary,badge)
    line.dataset.mission=j.id
    line.classList.toggle('selected',s.job===i)
   })
   text('count',done+' / '+jobs.length+' completadas');text('cash',total+' €')
 }
}
let padWatch
function ringBell(){
 s.ring()
 // Tocarlo es pedir sonido, salvo que ya se haya silenciado el juego.
 if(!sound)toggleAudio()
 if(sound.enabled)chime(sound.ctx)
}
function resume(){
 clearInterval(padWatch);padWatch=null;tilt?.recentre()
 $('menu').hidden=true;$('hud').hidden=false;paused=false;previous=performance.now();frameTime=0
 if(ready&&!document.hidden&&(!lost||flat)){
   if(sound?.enabled)sound.ctx.resume().catch(()=>{})
   clock.start()
 }
 document.activeElement?.blur()
}
function toggleAudio(){
 if(!sound){
  const ctx=new AudioContext()
  function tone(type,freq){
    const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.value=0;o.connect(g).connect(ctx.destination);o.start();return {o,g:g.gain}
  }
  sound={ctx,motor:tone('triangle',48),bass:tone('sine',82),horn:tone('sine',368),bike:bikeSound(ctx)}
  // No existe con ?acabado=no.
  window.acabadoPiloto?.partes.vida.sonar?.(ctx)
 }
 sound.enabled=!sound.enabled
 if(sound.enabled)sound.ctx.resume();else sound.ctx.suspend()
 $('speaker').setAttribute('d',sound.enabled?'M16 8Q20 12 16 16M19 5Q26 12 19 19':'m16 10 5 5m0-5-5 5')
}
function audio(){
 if(!sound?.enabled)return
 const {ctx,motor,bass,horn}=sound,t=ctx.currentTime,v=Math.abs(s.speed)
 if(s.crash>(sound.lastCrash||0)+.12){
   const o=ctx.createOscillator(),gain=ctx.createGain()
   o.type='triangle';o.frequency.setValueAtTime(165,t);o.frequency.exponentialRampToValueAtTime(32,t+.17)
   gain.gain.setValueAtTime(.32*s.crash,t);gain.gain.exponentialRampToValueAtTime(.001,t+.26)
   o.connect(gain).connect(ctx.destination);o.start(t);o.stop(t+.28)
 }
 sound.lastCrash=s.crash
 sound.bike(s)
 const electric=s.vehicle.electric&&!s.flight
 motor.o.frequency.setTargetAtTime(s.flight?53+s.flight.engine*77+Math.sin(s.flight.t*17)*.8:electric?s.vehicle.tone+v*7.7:s.vehicle.tone+(v%8)*6+v,t,.065)
 motor.g.setTargetAtTime(s.flight?.engine*.062||(s.foot||s.riding()?0:electric?Math.min(.021,v*.002):.038+v*.001),t,.06)
 bass.g.setTargetAtTime(s.event.startsWith('Verbena')?.18*Math.exp(-10*(s.t%.48)):0,t,.02)
 horn.g.setTargetAtTime(s.event.startsWith('Hora')&&s.t%6<.27?.03:0,t,.01)
}
function hud(){
 labUI.hud(flat)
 $('hud').classList.toggle('flying',!!s.flight)
 const cycling=s.riding()&&!s.foot&&!s.flight&&!s.room
 $('hud').classList.toggle('cycling',cycling)
 $('bell').hidden=!cycling
 $('tourRun').hidden=!s.tour?.walk
 if(!s.lab){
   $('hand').hidden=!s.foot||!!s.tour
   $('pedal').hidden=!!s.foot
 }
 text('hand',s.foot?'Correr':'Mano')
 dialogue()
 const room=s.room,spot=s.culture.nearby(),focus=s.culture.focus(),race=s.race
 const p=s.player(),z=p[1],j=jobs[s.job],v=s.lab?.speed??Math.abs(s.speed),rh=s.rhythm
 atlas.draw($('mini'))
 text('day',days[rh.day]);text('time',hhmm(s.time));text('sun',rh.light>.45?'☀':'☾')
 text('jobNo',race?'Control '+(s.step+1)+' / '+race.gates.length:j?'Misión '+String(s.job+1).padStart(2,'0')+'  ·  '+(s.step+1)+'/'+j.steps.length:room?'Paseo · '+s.culture.pass.size+' / 3 sellos':s.physics.selected&&s.physics.driving()?'Paseo · Rapier':'Paseo libre')
 let d=0
 for(let i=1;i<s.route.length;i++)d+=dist(s.route[i-1],s.route[i])
 if(room&&focus)d=dist(focus[2],room.p)
 text('meters',s.goal||focus?(d>999?(d/1000).toFixed(1)+' km':Math.round(d)+' m'):'')
 const warning=s.incidents.warning(s),detour=!j&&warning&&s.diversions.detour
 $('objective').classList.toggle('incident',!!warning)
 text('jobName',race?timeLabel(race.elapsed):j?j.title:room?room.place.name:s.entrance?s.entrance.place.name:s.goal?(s.goal.label||map.sites[s.custom][0]):warning?'Aviso de tráfico':'Benicàssim')
 $('objective').classList.toggle('mission',!!j)
 $('objective').classList.toggle('timed',!!j?.time)
 $('lap').hidden=!race&&!detour&&!j?.time
 if(j?.time){
   const gold=j.gold-(s.t-s.began)
   text('lap',s.goldRun?'Reto de oro · '+duration(s.timer):'Quedan '+duration(s.timer)+(gold>0?' · Oro '+duration(gold):''))
 }
 if(detour)text('lap',detour.blocked?'GPS · Calle bloqueada':'GPS · Desvío'+(detour.extra>0?' · +'+detour.extra+' m':''))
 if(race)text('lap',race.best?'Mejor · '+timeLabel(race.best.splits.at(-1)):s.vehicle.name+' · Bartolo')
 text('task',s.readyToGo?'Acelera para empezar':race?.instruction()||s.culture.instruction()||warning||(j?j.steps[s.step][1]:s.goal?.trail?(s.foot?s.goal.airfield?'Camina hasta el ala de la avioneta':'A pie hasta el escaparate':s.goal.airfield?'Sigue la costa hasta el aeroclub':'Aparca y sigue a pie'):s.goal?'Sigue la ruta amarilla':s.foot?'Historias de la calle · '+s.discovered()+' / 3':'Pulsa aquí para elegir una misión'))
 $('progress').style.width=(race?100*race.metres/race.length:j?100*(s.step+Math.min(s.hold/.65,1))/j.steps.length:0)+'%'
 const taking=j?.photos,start=s.nearStart(),assist=!spot&&s.incidents.nearby(s)
 $('speak').hidden=!taking&&!assist&&!start&&!spot&&(!s.foot||room||!s.speaker)||!!s.dialog
 text('speak',(taking?s.photos.near()?'Abrir cámara':'Ir al encuadre':start?'Subida al Bartolo':assist?'Avisar al taller':spot?.[1]||'Hablar')+(coarse?'':'  ·  Q'))
 const ride=s.foot&&!atPlane(s)?s.rides()[0]:null
 $('exit').hidden=!!s.readyToGo||!!(s.foot&&!ride&&!room&&!s.tour&&!taking&&!s.flight&&!atPlane(s))
 text('exit',taking?'Dejar':race?'Rescate':room?'Salir':s.foot?'Subir':'A pie')
 $('exit').title=taking?'Dejar el álbum y volver al coche':race?'Volver al último control · +5 s':''
 $('hud').classList.toggle('racing',!!race)
 $('objective').hidden=!!s.lab||s.dialog?.at==='finish'||s.dialog?.at==='sprint'||s.dialog?.at==='tour'||s.dialog?.at==='picture'
 $('speed').hidden=!!room||!!taking
 $('hud').classList.toggle('inside',!!room)
 $('hud').classList.toggle('story',!!(j?.venue||s.entrance||taking))
 const here=s.underpass?'Pas de les Oliveres':s.bridge?.under(p)?s.bridge.passage?.(p)??'Pont de la Comba':s.foot&&(walkingPlace(p,trips[lastTrip])||visits.find(v=>dist(v[3],p)<12)?.[0])
 const nearSummit=dist(map.sites[21][1],p)<93
 const avenue=s.foot&&p[1]<149&&p[1]>-1670&&p[0]>-71
 const promenade=avenue&&(p[1]<-717?'Pilar Coloma':p[1]<-135?'Bernat Artola':'Torre de Sant Vicent')
 text('street',room?.place.label||(here&&trips[lastTrip]?.shop&&here===trips[lastTrip].name&&trips[lastTrip].shop.sign)||here||promenade||(nearSummit?'Cim del Bartolo':s.near.e.r.name))
 const zone=map.sites.slice(15).find(([,v])=>dist(v,p)<234)
 text('district',room?room.place.title:zone?zone[0]:p[0]<-2300?z>2000?'Montornés · La Parreta':'Desert de les Palmes':p[0]<-1500?'Montemolino':p[0]<-640?'Nucli urbà':z<-1100?'Voramar':z<-440?'L’Almadrava':z<280?'Torre de Sant Vicent':z<1700?'Els Terrers':'Heliòpolis')
 const nearby=ride?.model.name||''
 if($('exit').dataset.model!==nearby)$('exit').dataset.model=nearby
 text('moveName',s.flight?'Pilotar':s.foot?Math.abs(s.speed)>5?'Corriendo':'Mover':'Conducir')
 $('hud').classList.toggle('walking',!!s.foot&&!s.flight)
 const cue=coarse&&s.hint?.endsWith(' · E')?(s.foot?'Toca «Subir»':'Toca «A pie»'):
   s.hint||(!coarse&&ride?'E · Subir al '+nearby:'')
 text('tip',taking?'':room?(coarse?'':'E · Salir'):s.lab?'':cue||(s.hold?'Espera…':s.event))
 text('km',String(Math.round(v*3.6)).padStart(3,'0'))
 $('carKey').hidden=!!(s.lab||s.foot&&(!s.personal||s.recoverReason()))
 text('carKey',(s.foot&&s.personal?'Garaje':s.riding()?'Bici':s.vehicle.name)+(coarse?'  ▾':'  ·  L'))
 const {loss,pull}=faults(s)
 text('damage',s.foot||s.damage<.01?'':(loss?'Motor':pull?'Dirección':'Daño')+' '+Math.round(s.damage*100)+' % · '+(coarse?'Reparar':'R reparar'))
 text('gear',s.foot?(v>5?'Corriendo':'A pie'):s.riding()?bikeGear(s):v<.14?'Punto muerto':s.speed<0?'Marcha atrás':s.vehicle.electric?'Eléctrico':'Marcha 0'+(1+Math.floor(v/8)))
 const pct=Math.min(100,v*100/(s.foot?sprintSpeed:s.vehicle.limit))
 $('gauge').style.background='linear-gradient(90deg,#ffda56 '+pct+'%,#ffffff66 '+pct+'%)'
 $('hud').classList.toggle('guided',!!s.tour)
 tours.hud()
 if(s.flight||!s.tour&&byGate(s))flightHud(s,$,text,coarse)
 if(v>1||s.foot||s.t>15)$('help').style.opacity=0
}
let photoPending=false
function savePhoto(blob){
 if(!blob)return
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob)
 link.download='Brisa-'+(s.flight?'El-Pinar':s.vehicle.name.replaceAll(' ','-'))+'.png'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
// Mientras se monta el sitio de un viaje, el juego no avanza y un velo lo tapa.
function traveling(){
 const step=flat?null:view?.travel()
 $('velo').classList.toggle('puesto',!!step)
 if(step==='pinta')view.draw(0,cam,orbit,lift)
 return !!step
}
let ultimoCoste=0
function loop(ms){
 reloj.cuadro?.(true)
 const desde=performance.now()
 pasa(ms)
 const juego=performance.now()-desde
 ultimoCoste=juego
 turnos.mide(juego)
 ayuda?.cuadro(ms,juego,!paused&&!flat&&!lost&&!document.hidden&&!s.photos.lens&&!view?.arrival&&!$('velo').classList.contains('puesto'))
 reloj.cuadro?.(false)
}
function pasa(ms){
 const testInput=run?.tick(ms,!paused&&!flat&&!document.hidden)
 const dt=Math.max(0,Math.min(.1,(ms-previous)/1000));previous=ms
 if(lost&&!flat)return
 const measuring=!flat&&!paused&&!document.hidden&&!!frameTime&&!photoPending&&!s.photos.lens&&!view?.arrival
 if(policy==='auto'&&controller.sample(ms,measuring,ultimoCoste,coarse||turnos.montando?0:canvas.width*canvas.height))setPolicy('auto')
 view?.adapt(ms,measuring,coarse&&policy==='auto'&&stage()!==5)
 if(!paused&&s.photos.lens){
   pictures.tick(dt)
   if(!pictures.paint())view.draw(dt,0,0,0)
   // Capture the rendered frame synchronously, before WebGL clears it.
   pictures.finish()
 }else if(!paused&&traveling()){
   frameTime=0
 }else if(!paused){
   let input=testInput??touch.input(keys,s.foot&&!s.flight)
   const cycling=s.riding()&&!s.foot&&!s.flight&&!s.room
   if(!testInput&&(cycling||s.foot&&!s.flight&&!s.tour))input=blend(input,pad.read(cycling))
   if(cycling&&tilt.on){
     const turn=tilt.turn()
     input=blend(input,{left:Math.max(0,-turn),right:Math.max(0,turn)})
   }
   const mando=diagnostic?.crono?.mando
   mando?.leer(input,measuring&&!!dt&&!testInput)
   tips.update(s,dt,input,pad.used,!!s.dialog||s.goldRun)
   if(input.lookX||input.lookY){
     if(s.room)s.room.show=false
     if(!s.foot||s.flight||s.tour)orbit+=(input.lookX||0)*dt
     const invert=cam===3&&s.foot&&!s.flight||s.room&&cam===0?1:-1
     lift=clamp(lift+(input.lookY||0)*dt*invert,-1.4,6)
   }
   // With one thumb the view comes round towards the side you walk to.
   if(input.stick&&!touch.looking&&!s.room&&!s.tour&&!s.dialog)s.angle+=touch.turn*1.45*dt
   // Pasos iguales de un sesentavo, más o menos. Un cuadro de 16,7 ms daba dos:
   // el segundo, de una fracción de milisegundo, costaba lo mismo que el primero.
   const pasos=dt?Math.max(1,Math.ceil(dt*60-.3)):0
   for(let i=0;i<pasos;i++)s.tick(dt/pasos,input)
   mando?.simular()
   if(!touch.looking&&Math.abs(s.speed)>.3){
     const glance=s.tour?.galleries?galleryGlance:s.tour?.evening?streetGlance:null
     const scenic=s.tour?.walk&&!s.tour.airport&&!s.tour.streets&&!reduceMotion.matches&&(cam===0||glance&&cam===3)
     const target=!scenic?0:glance?glance(s.tour,s.foot,s.angle):scenicAngle(s.foot,s.angle)
     const damping=Math.exp(-dt*(scenic?3.8:3))
     orbit=scenic?target+diff(orbit,target)*damping:orbit*damping
     const tilt=scenic&&s.tour.galleries&&cam===3?galleryTilt(s.tour.metres):0
     lift=tilt+(lift-tilt)*damping
   }
   if(flat)atlas.draw($('aerial'),false,-1,true)
   else{
     view.draw(frameTime?dt:0,cam,orbit,lift)
     mando?.enviar()
     if(photoPending){photoPending=false;$('view').toBlob(savePhoto)}
   }
   if(panelYa||!frameTime||ms-frameTime>alivio.panel){panelYa=false;const era=reloj.pon?.('panel');hud();frameTime=ms;reloj.pon?.(era)}
   audio()
 }
 // The first RAF timestamp can predate world construction. Measure when
 // the completed frame is submitted, on the same clock for every sample.
 const active=!paused&&!document.hidden
 const now=performance.now()
 tours.frame(now,active)
 diagnostic?.frame(now,active&&!flat,view,s,profileName())
 if(active&&!flat)compareFrame?.(now,view,s)
 if(meter)meter(now,active&&!flat)
 if(active)savePoint?.write(s,cam)
}
function suspendGame(){
 clock.stop();run?.suspend();clearTimeout(resizeTimer)
 keys={};touch?.clear();pictures?.clear()
 sound?.ctx.suspend().catch(()=>{})
 if(ready)savePoint?.write(s,cam,true)
 controller.suspend();view?.adapt(0,false)
}
function wakeGame(){
 if(!ready||document.hidden||lost&&!flat)return
 previous=performance.now();frameTime=0
 if(restorePending){
   restorePending=false
   view?.restored()
   if(coarse){policy='stable';high=false}
   $('contextStatus').hidden=true
 }
 resize()
 if(sound?.enabled&&!paused)sound.ctx.resume().catch(()=>{})
 if(!paused)clock.start()
}
function lifecycle(canvas){
 document.addEventListener('visibilitychange',()=>document.hidden?suspendGame():wakeGame())
 addEventListener('pagehide',suspendGame)
 addEventListener('pageshow',e=>{if(e.persisted)wakeGame()})
 document.addEventListener('freeze',suspendGame)
 document.addEventListener('resume',wakeGame)
 canvas.addEventListener('webglcontextlost',event=>{
   event.preventDefault()
   lost=true;suspendGame()
   $('contextStatus').hidden=flat
   if(flat)wakeGame()
 })
 $('contextFlat').onclick=()=>{
   if(!lost||!ready)return
   flat=true;photoPending=false
   if(s.photos.lens)pictures.close()
   $('contextStatus').hidden=true
   diagnostic?.event('fallback','cenital',true)
   wakeGame()
 }
 canvas.addEventListener('webglcontextrestored',()=>{
   // Three restores renderer internals synchronously. Invalidate dependent
   // targets only after its listener has also run.
   lost=false;restorePending=true
   queueMicrotask(wakeGame)
 })
}
// En la web cada paquete viene aparte, y en el archivo suelto va dentro.
async function unpack(key){
 if(!window[key]&&window.zones?.[key])return new Response(await pieza(key))
 // Uint8Array.from(string, fn) can materialise millions of JS elements.
 const bytes=decodeBase64(window[key])
 window[key]=null
 return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')))
}
async function boot(){
 avisos?.etapa('mapa')
 await brisaLoading.begun()
 // Se pide ya, mientras se traza la ciudad.
 const detalle=window.zones&&fetch('./detalle.ktx2')
 detalle?.catch(()=>{})
 // Si no ha llegado tres segundos después que el mapa, se calcula aquí.
 let conMapa
 const hecho=abre(()=>unpack('trazado'),new Promise(sigue=>{conMapa=()=>setTimeout(sigue,3000)}))
 // Sin la tabla de caras no hay ciudad, como sin el mapa: se piden a la vez.
 const caras=unpack('caras').then(r=>r.arrayBuffer())
 caras.catch(()=>{})
 map=await (await unpack('pack')).json()
 ponCaras(new Uint8Array(await caras),map.buildings)
 abrePozo()
 linkAirport(map);conMapa()
 const trazado=await hecho
 // En el teléfono se suelta la basura entre etapas (recoge.js). En ordenador no hace falta.
 const suelta=coarse?paso=>typeof paso==='function'?paso():recoge():()=>{}
 await suelta()
 const classic=location.hash==='#terrazas'
 if(classic)map.inland=inlandPlan(map)
 else map.street=trazado.calles(()=>survey(map))
 text('edition',classic?'Ver Ferrandis residencial':'Ver Ferrandis con terrazas ficticias')
 $('edition').onclick=()=>{
   diagnostic?.request('Cambiar edición')
   location.replace(classic?'#residencial':'#terrazas')
   location.reload()
 }
 await suelta()
 let garage={}
 try{garage=JSON.parse(localStorage.getItem(profileKey))||{}}catch{}
 const params=diagnosticParams,selectedCar=byId(params.get('coche'))
 const onBike=params.get('coche')===bike.id
 if(selectedCar)garage={...garage,id:selectedCar.id}
 const benchmarking=params.get('medir')==='trafico'
 // Los enlaces se resuelven abajo con sus controles. La entrada normal ya
 // puede colocar al jugador antes de preparar el mapa y la primera vista.
 const libre=!benchmarkStart(params)&&!['vista','punto','destino','mision','interior','suceso','ruta'].some(k=>params.has(k))
 const colocar=libre?partida=>paseoLibre(partida,selectedCar):undefined
 const empieza=()=>benchmarking?simulation(map):simulation(map,notice,records,garage,colocar)
 s=classic?empieza():trazado.juego(empieza)
 // La ciudad va sin tráfico por ahora. Con `?trafico` vuelven los coches en marcha.
 s.circula=benchmarking||new URLSearchParams(location.search).has('trafico')
 // Y sin que corra la hora: la luz se queda en un momento del día. Con `?reloj` corre.
 s.reloj=new URLSearchParams(location.search).has('reloj')
 s.ponHora(s.time)
 try{s.bests=loadBests(JSON.parse(localStorage.getItem(climbKey)))}catch{}
 try{s.showGhost=localStorage.getItem('brisa-referencia-1')!=='false'}catch{}
 s.onBest=saved=>{try{localStorage.setItem(climbKey,JSON.stringify(saved))}catch{}}
 try{s.culture.load(JSON.parse(localStorage.getItem(stampsKey)))}catch{}
 s.onCue=i=>{
   if(!sound?.enabled)return
   const {ctx}=sound,t=ctx.currentTime
   const note=ctx.createOscillator(),gain=ctx.createGain()
   note.type='sine';note.frequency.value=[392,523.25,329.63][i]
   gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.12,t+.017)
   gain.gain.exponentialRampToValueAtTime(.001,t+.7)
   note.connect(gain).connect(ctx.destination);note.start();note.stop(t+.75)
 }
 s.onStamp=values=>{try{localStorage.setItem(stampsKey,JSON.stringify(values))}catch{}}
 text('source',map.refs.toLocaleString('es-ES')+' referencias catastrales')
 text('coverage',(map.roads.length-1)+' vías y caminos de OpenStreetMap · '+map.buildings.length+' volúmenes del Catastro · '+map.pools.length+' piscinas. Relieve suavizado a partir de Mapzen. Los materiales de los edificios proceden de Poly Haven (CC0). Para recrear las fachadas se han consultado vistas de calle y los directorios de Comercio y Turismo de Benicàssim. Los nombres de los '+trips.filter(t=>t.shop).length+' locales proceden de fuentes públicas. Su aspecto y posición son aproximados y pueden haber cambiado. La variante de terrazas incluye tres locales ficticios. Las pendientes y los peraltes se han ajustado para conducir. El enlace recto entre la Ratlla y el aeródromo es una adaptación para el juego. La pista y los hangares se basan en OpenStreetMap y el entorno de la Marjaleria en el Catastro de Castelló.')
 brisaLoading.step('Preparando la costa…');avisos?.etapa('modelos')
 await suelta()
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
 atlas=radar(map,s,coarse)
 // Some phones refuse the preferred context and accept a plain one.
 // Opaco: si no, sin suavizado, los bordes de hojas y rejas dejan ver la página de detrás.
 // Los bordes se suavizan también en el móvil: con tan pocos puntos bailaban al acercarse.
 // `suave=no` en la dirección lo quita, para comparar.
 const suave=new URLSearchParams(location.search).get('suave')!=='no'
 const gl=$('view').getContext('webgl2',{alpha:false,antialias:!coarse||suave,powerPreference:'high-performance'})||
   $('view').getContext('webgl2',{alpha:false,antialias:false,powerPreference:'default',failIfMajorPerformanceCaveat:false})
 if(!benchmarking)lifecycle($('view'))
 if(gl){
   diagnostic?.observe(gl)
   const surfaces=prepareSurfaces($('view'),coarse,window.reliefPack||(coarse?'./relieve-movil.webp':'./relieve.webp'))
   window.reliefPack=null
   const [car,models,source,grain]=await Promise.all([
     unpack('levante').then(r=>r.arrayBuffer()).then(levante),
     Promise.all(['litoral','paseo'].map(k=>unpack(k).then(r=>r.arrayBuffer()))).then(args=>litoral(...args)),
     unpack('workerCode').then(r=>r.text()),
     surfaceMap(gl,async()=>{
       if(window.zones){
         const data=await detalle
         if(!data.ok)throw Error('KTX2')
         return new Uint8Array(await data.arrayBuffer())
       }
       return new Uint8Array(await (await unpack('ktx')).arrayBuffer())
     })
   ])
   window.ktx=null
   await suelta()
   brisaLoading.step('Iluminando las calles…');avisos?.etapa('ciudad')
   await new Promise(resolve=>requestAnimationFrame(resolve))
   // A GPU reset can also occur while decompressing the initial assets.
   // A half-initialised renderer cannot restore its scene. Keep the 2D game.
   if(!gl.isContextLost()){
     try{
       view=await porPartes(vistaPorPartes($('view'),map,s,coarse,car,models,{source,grain,surfaces,suave:gl.getContextAttributes()?.antialias,manifest:window.zones,base:document.baseURI}),suelta)
       view.format=grain?'KTX2':'procedural'
       sueltaPlano(map)
     }catch(error){if(!gl.isContextLost())throw error}
   }
   if(!view){flat=true;$('contextStatus').hidden=true;diagnostic?.event('fallback','arranque',true)}
 }
 else flat=true
 if(benchmarking){deviceTest(s,view,atlas,coarse,clarity);brisaLoading.done();return}
 labUI=labControls(s,auto=>quick(trips.findIndex(t=>t.id==='impactos'),auto),notice)
 garagePanel=garageUI(s,view,model=>{
   if(new URLSearchParams(location.search).has('coche'))try{
     const url=new URL(location.href);url.searchParams.set('coche',model.id);history.replaceState(null,'',url)
   }catch{}
   resetCamera();resume();notice(model.name+' · '+model.kind)
 })
 tours=tourControls(s,map,view,{
   get:$,text,button,notice,coarse,share:shareLocation,quality:()=>flat?'Cenital':high?'Alta':'Eco',
   reset(first=false){lastTrip=-1;keys={};touch?.clear();resetCamera();if(first)cam=3;if(paused)resume()}
 })
 pictures=photoControls(s,{
   get:$,text,coarse,flat:()=>flat,resize,dialogue,complete:()=>shareLocation(),
   reset(){keys={};touch?.clear();resetCamera();photoPending=false;document.querySelectorAll('.on').forEach(el=>el.classList.remove('on'))}
 })
 document.addEventListener('visibilitychange',()=>tours.frame(0,false))
 s.onFlight=()=>{keys={};touch?.clear();resetCamera();lastTrip=-1;shareLocation()}
 controls()
 if(['auto','stable'].includes(diagnosticParams.get('perfil')))setPolicy(diagnosticParams.get('perfil'))
 else resize()
 const initial=tripIndex(location.search),pin=mapLink(params,s)
 if(onBike&&!libre)s.own(true)
 const mission=jobs.findIndex(j=>j.id===params.get('mision')),place=venue(params.get('interior'))
 if(mission>=0)story(mission,params.get('reto')==='oro')
 else if(place)indoors(place)
 else if(params.get('suceso')==='averia')streetEvent()
 else if(params.get('suceso')==='desvio')diversionEvent()
 else if(params.get('ruta')==='noches')tours.terraces()
 else if(['centro-mar','corte-estacio'].includes(params.get('ruta')))tours.streets(params.get('ruta')==='centro-mar')
 else if(params.get('ruta')==='galerias')tours.galleries()
 else if(params.get('ruta')==='aeroclub')tours.begin(false,false,true)
 else if(['costa','villas'].includes(params.get('ruta')))tours.begin(params.get('ruta')==='villas')
 else if(initial>=0){
   if(trips[initial].street)tripGroup='Calles'
   if(trips[initial].shop)tripGroup=trips[initial].group
   quick(initial)
 }
 else if(pin!=null){selected=pin;mapTravel()}
 else if(!benchmarkStart(params)){
   // Un enlace desconocido también abre el paseo.
   if(!libre)paseoLibre(s,selectedCar)
   resetCamera()
 }
 if(params.get('fisica')==='rapier'){
   if(mission<0&&!place&&initial<0&&pin==null&&s.job>=0)s.free()
   brisaLoading.step('Preparando el coche…');avisos?.etapa('coche')
   await setContacts(true)
 }
 s.tick(.01);hud()
 // Primero se guarda lo lejano, y luego se suelta lo que ha dejado.
 await view?.guardaLejos();await suelta()
 if(!view)notice('Este navegador no ofrece WebGL 2 · Vista cenital')
 // Keep the illustration until the first frame is submitted, including in aerial mode.
 const now=await new Promise(resolve=>requestAnimationFrame(resolve))
 if(testing&&view&&diagnostic){
   const url=new URL(location.href)
   url.searchParams.delete('ensayo');url.searchParams.set('diagnostico','1')
   try{history.replaceState(null,'',url)}catch{}
   run=window.brisaTools.endurance({minutes:Number(soak)||0,s,view,diag:diagnostic,profile:profileName,
     quality:mode=>{high=false;setPolicy(mode)},travel:id=>quick(trips.findIndex(t=>t.id===id)),finish:()=>menu('settings')})
 }
 if(view)diagnostic?.medir?.(reloj,view,s)
 avisos?.etapa('bajada')
 avisos?.mira(()=>{
   if(!view?.arrival)avisos.etapa('jugando')
   return {profile:profileName(),position:[...s.player()],dpr:devicePixelRatio,size:[$('view').width,$('view').height],
     js:performance.memory?.usedJSHeapSize,...view?.renderer.info.memory,sectors:view?.stream.stats()}
 })
 ready=true
 descent(!lost&&view,brisaLoading.flight(),$('hud'))
 if((!lost||flat)&&!document.hidden){
   if(restorePending)wakeGame()
   else{loop(now);if(!paused)clock.start()}
 }
 brisaLoading.done()
 keepOnDevice()
 if(coarse)trasLlegar()
}
// Los primeros cuadros y la llegada dejan mucha basura (160 MB en seis segundos), y Safari
// no la recoge sola hasta que se ha doblado. Se le ayuda en el primer minuto, a poquitos.
async function trasLlegar(){
 for(const espera of [700,1200,1500,2000,3000,5000,8000,12000,15000]){
   await new Promise(sigue=>setTimeout(sigue,espera))
   if(!document.hidden)await recoge(4)
 }
}
// Local generation is available offline even without the optional sector pack.
function keepOnDevice(){
 const sectors=window.zones&&Object.values(window.zones)
 if(!sectors||!navigator.serviceWorker||!/^https?:$/.test(location.protocol)||diagnosticParams.has('sincache'))return
 const sw=navigator.serviceWorker,button=$('cacheSectors')
 sw.addEventListener('controllerchange',()=>diagnostic?.event('controllerchange'))
 sw.register('./sw.js?'+(coarse?'movil&':'')+'v='+(window.brisaVersion?.id||'')).then(async registered=>{
   const registration=await sw.ready
   if(registration.scope!==registered.scope)return
   button.hidden=false
   registration.active?.postMessage({prune:sectors,keep:['pack','trazado','caras','levante','paseo','litoral','workerCode'].map(k=>window.zones[k]).filter(Boolean)})
   button.onclick=()=>{
     button.disabled=true;button.textContent='Preparando sectores…'
     registration.active?.postMessage({sectors})
   }
   sw.addEventListener('message',({data})=>{
     if(!data?.brisa)return
     const {stored,total}=data.brisa
     button.disabled=false
     button.textContent='Sectores sin conexión · '+stored+' / '+total
     diagnostic?.event('offline',data.brisa)
   })
 }).catch(()=>diagnostic?.event('sw-unavailable'))
}
boot().catch(err=>{
 diagnostic?.event('startup-error',err?.name,true);avisos?.event('startup-error',err);console.error(err)
 brisaLoading.fail(err instanceof FalloCarga?err.aviso:'No se pudo iniciar el juego.')
})

// Optional performance check for the current browser and display.
let meter
if(new URLSearchParams(location.search).has('fps')){
 const perf=document.createElement('output'),count=frameCounter()
 perf.id='perf';perf.hidden=true
 document.body.append(perf)
 meter=(now,running)=>{
   const fps=count(now,running)
   if(!running){perf.hidden=true;return}
   if(fps===undefined)return
   const engine=s.physics.stats
   perf.textContent=meterLabel(fps,view)+(engine?' · Rapier '+engine.active+'/'+engine.peak+' · '+engine.hits+(engine.hits===1?' impacto':' impactos'):'');perf.hidden=false
 }
 document.addEventListener('visibilitychange',()=>meter(0,false))
}
