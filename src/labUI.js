import {activate,sample,runs,scenario} from './lab.js'

let ready
async function download(){
 const response=window.rapierPack?
   new Response(Uint8Array.from(atob(window.rapierPack),c=>c.charCodeAt(0))):
   await fetch('./rapier.gz?rev='+window.physicsRevision,{signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw Error('Rapier '+response.status)
 const data=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const url=URL.createObjectURL(new Blob([data],{type:'text/javascript'}))
 try{
   const {initialize}=await import(url)
   const create=await initialize()
   window.rapierPack=null
   return create
 }finally{URL.revokeObjectURL(url)}
}
const load=()=>ready??=download().catch(error=>{ready=null;throw error})

export function labControls(state,restart,notice){
 const el=id=>document.getElementById(id)
 let useRapier=new URLSearchParams(location.search).get('motor')!=='clasico',debug=false
 const modes=['alcance','cadena','vuelco','frenada','derrape']
 const initial=new URLSearchParams(location.search).get('prueba')
 let mode=modes.includes(initial)?initial:'alcance'
 const results=Object.fromEntries(modes.map(m=>[m,{}]))
 const physical=()=>!['alcance','cadena'].includes(mode)
 let noHand=false
 const series=()=>mode==='derrape'?(noHand?'Sin bloqueo':'Con bloqueo'):motor()
 const decimal=n=>n.toFixed(1).replace('.',',')
 const motor=()=>useRapier?'Rapier':'Clásico'
 function show(r){
   if(mode==='frenada')return r.speed+' km/h · '+decimal(r.distance)+' m · '+decimal(r.time)+' s'
   if(mode==='derrape')return r.degrees+'° · '+decimal(r.distance)+' m de derrape'
   if(mode==='derrape'){
     if(state.lab?.result)results[mode][series()]=state.lab.result
     noHand=!noHand
     return restart(true)
   }
   if(physical())return decimal(r.lift)+' m · '+r.tilt+'°'+(r.rolled?' · Vuelco':'')
   if(mode==='cadena')return r.speed+' km/h · '+r.hits+'/4 · '+decimal(r.last)+' m'
   return r.speed+' km/h · '+decimal(r.distance)+' m · '+r.yaw+'°'
 }
 function link(){
   try{
     const url=new URL(location.href)
     if(mode==='alcance')url.searchParams.delete('prueba')
     else url.searchParams.set('prueba',mode)
     if(useRapier)url.searchParams.delete('motor')
     else url.searchParams.set('motor','clasico')
     window.history.replaceState(null,'',url)
   }catch{}
 }
 function start(auto=false){
   const lab=state.lab
   if(physical())useRapier=true
   scenario(state,mode)
   lab.noHand=noHand
   lab.auto=auto;lab.debug=debug;link()
   if(useRapier)activate(state,load,error=>{
     console.warn(error)
     if(physical()){
       lab.ramp=null;lab.mode=mode='alcance'
       state.traffic=[lab.target]
     }
     useRapier=false;link()
     notice('Rapier no disponible · Se usa el motor clásico')
   })
 }
 function select(next){
   if(mode===next)return
   mode=next
   restart(false)
 }
 function swap(){
   if(mode==='derrape'){
     if(state.lab?.result)results[mode][series()]=state.lab.result
     noHand=!noHand
     return restart(true)
   }
   if(physical())return
   const auto=state.lab?.auto
   if(state.lab?.result)results[mode][motor()]=state.lab.result
   useRapier=!useRapier;link();restart(auto)
 }
 function toggle(){
   if(!state.lab?.engine)return
   debug=!debug;state.lab.debug=debug
 }
 for(const m of modes)el(m).onclick=()=>select(m)
 el('swapMotor').onclick=swap
 el('runTrial').onclick=()=>restart(true)
 el('wire').onclick=toggle
 function key(code){
   if(!state.lab)return
   if(code==='KeyZ')select(modes[(modes.indexOf(mode)+1)%modes.length])
   if(code==='KeyX')swap()
   if(code==='KeyH')toggle()
   if(code==='KeyG')restart(true)
 }
 function hud(flat){
   const lab=state.lab
   el('lab').hidden=!lab
   el('objective').hidden=!!lab
   if(!lab){el('hand').hidden=el('pedal').hidden=true;return}
   const drift=mode==='derrape',braking=mode==='frenada'
   const other=drift?(noHand?'Con bloqueo':'Sin bloqueo'):useRapier?'Clásico':'Rapier'
   const progress=lab.auto&&!lab.result
   if(lab.result)results[mode][series()]=lab.result
   el('motor').textContent=lab.pending?'Cargando Rapier…':motor()+(progress?' · '+Math.floor(lab.frame*100/runs)+' %':'')
   for(const m of modes)el(m).setAttribute('aria-pressed',String(m===mode))
   const started=drift?lab.peakSlip>1:braking?lab.stop:lab.ramp?lab.maxLift>.15:lab.impact!=null
   const touch=globalThis.matchMedia?.('(max-width:930px),(pointer:coarse)').matches
   const prompt=drift?'Gira y pulsa '+(touch?'Mano':'Mayús'):braking?'Acelera y pulsa '+(touch?'Freno':'Espacio'):'Mantén W o pulsa Ensayo'
   el('measure').textContent=started?show(lab.result||sample(lab)):progress?'Acelerando…':prompt
   const hint=drift?'Deriva máxima · Recorrido sobre 8°':braking?'Velocidad inicial · Distancia · Tiempo':
     mode==='vuelco'?'Altura e inclinación máximas':mode==='cadena'?'Impacto · Dañados · Último coche':'Impacto · Desplazamiento · Giro'
   el('compare').textContent=results[mode][other]?other+'   '+show(results[mode][other]):hint
   el('swapMotor').hidden=physical()&&!drift
   el('axles').hidden=!(braking||drift)
   el('hand').hidden=el('pedal').hidden=!lab.engine
   if(braking||drift){
     const front=lab.front==null?null:Math.round(lab.front*100)
     el('axleLoad').value=front??50
     el('loadText').textContent=front==null?'Sin apoyo':'Del. '+front+' %  ·  Tras. '+(100-front)+' %'
     el('brakeType').textContent=lab.auto&&drift?series():lab.hand?'Freno de mano':state.braking?(lab.speed<.12?'Detenido':'Frenando'):'Carga'
   }
   el('swapMotor').title=drift?'Repetir con o sin freno de mano · X':'Cambiar motor y repetir · X'
   el('swapMotor').textContent=other
   el('wire').disabled=!lab.engine||flat
   el('wire').setAttribute('aria-pressed',String(!!lab.engine&&!flat&&lab.debug))
   el('runTrial').disabled=lab.pending
   el('runTrial').textContent=progress?'Reiniciar':'Ensayo'
 }
 return {start,key,hud}
}
