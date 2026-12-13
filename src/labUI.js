import {activate,sample,runs} from './lab.js'

let ready
async function download(){
 const response=window.rapierPack?
   new Response(Uint8Array.from(atob(window.rapierPack),c=>c.charCodeAt(0))):
   await fetch('./rapier.gz',{signal:AbortSignal.timeout(15000)})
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
 const results={}
 const motor=()=>useRapier?'Rapier':'Clásico'
 const show=r=>r.speed+' km/h  ·  '+r.distance.toFixed(1).replace('.',',')+' m  ·  '+r.yaw+'°'
 function link(){
   try{
     const url=new URL(location.href)
     if(useRapier)url.searchParams.delete('motor')
     else url.searchParams.set('motor','clasico')
     window.history.replaceState(null,'',url)
   }catch{}
 }
 function start(auto=false){
   const lab=state.lab
   lab.auto=auto;lab.debug=debug
   if(useRapier)activate(state,load,error=>{
     console.warn(error)
     useRapier=false;link()
     notice('Rapier no disponible · Se usa el motor clásico')
   })
 }
 function swap(){
   const auto=state.lab?.auto
   if(state.lab?.result)results[motor()]=state.lab.result
   useRapier=!useRapier;link();restart(auto)
 }
 function toggle(){
   if(!state.lab?.engine)return
   debug=!debug;state.lab.debug=debug
 }
 el('swapMotor').onclick=swap
 el('runTrial').onclick=()=>restart(true)
 el('wire').onclick=toggle
 function key(code){
   if(!state.lab)return
   if(code==='KeyX')swap()
   if(code==='KeyH')toggle()
   if(code==='KeyG')restart(true)
 }
 function hud(flat){
   const lab=state.lab
   el('lab').hidden=!lab
   el('objective').hidden=!!lab
   if(!lab)return
   const other=useRapier?'Clásico':'Rapier'
   const progress=lab.auto&&!lab.result
   if(lab.result)results[motor()]=lab.result
   el('motor').textContent=lab.pending?'Cargando Rapier…':motor()+(progress?' · '+Math.floor(lab.frame*100/runs)+' %':'')
   el('measure').textContent=lab.impact!=null?show(lab.result||sample(lab)):progress?'Acelerando…':'Mantén W o pulsa Ensayo'
   el('compare').textContent=results[other]?other+'   '+show(results[other]):'Impacto · Desplazamiento · Giro'
   el('swapMotor').textContent=other
   el('wire').disabled=!lab.engine||flat
   el('wire').setAttribute('aria-pressed',String(!!lab.engine&&!flat&&lab.debug))
   el('runTrial').disabled=lab.pending
   el('runTrial').textContent=progress?'Reiniciar':'Ensayo'
 }
 return {start,key,hud}
}
