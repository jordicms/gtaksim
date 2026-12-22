// Vuelo de la portada: arranca el dibujo aparte y pone su imagen sobre la
// ilustración. Nada del juego espera por él.
const quiet=['coche','fps','graficos','perfil','sincache','llegada']
// Solo la visita normal. Los enlaces a otro sitio y las pruebas van directos.
export function welcome({search='',hash='',webdriver=false,reduced=false,saveData=false,memory=8,offscreen=true}){
 const params=new URLSearchParams(search),wanted=params.get('llegada')
 if(wanted==='0'||!offscreen||reduced||saveData||memory<3||hash==='#terrazas')return false
 if([...params.keys()].some(k=>!quiet.includes(k)))return false
 return !webdriver||wanted==='1'
}
export function overture(root,{code,url},hush){
 const canUse=typeof Worker==='function'&&'transferControlToOffscreen' in HTMLCanvasElement.prototype&&typeof DecompressionStream==='function'
 if(!welcome({search:location.search,hash:location.hash,webdriver:navigator.webdriver,offscreen:canUse,
   reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,saveData:navigator.connection?.saveData,memory:navigator.deviceMemory})){
   window.arrivalPack=null
   return null
 }
 const small=matchMedia('(pointer: coarse)').matches,canvas=document.createElement('canvas')
 canvas.id='loadFlight';canvas.setAttribute('aria-hidden','true')
 root.insertBefore(canvas,root.querySelector('#loadInfo'))
 const size=()=>{
   const k=Math.min(devicePixelRatio||1,2,Math.sqrt((small?9e5:2.1e6)/Math.max(1,innerWidth*innerHeight)))
   return [Math.max(2,Math.round(innerWidth*k)),Math.max(2,Math.round(innerHeight*k))]
 }
 let worker,alive,started=false,flying=false,ended=false,stage=0,waiting,after,hurry=false
 const press=e=>{if(!e.repeat)hurry=true}
 const resized=()=>worker?.postMessage({size:size()})
 function end(){
   if(ended)return
   ended=true;flying=false
   worker?.postMessage({stop:true});worker=null
   removeEventListener('resize',resized);removeEventListener('keydown',press,true);removeEventListener('pointerdown',press,true)
   canvas.remove();root.classList.remove('vuelo','aterriza')
   alive?.();waiting?.();after?.()
 }
 try{
   const link=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
   worker=new Worker(link)
   worker.onmessage=({data})=>{
     if(data.vivo){started=true;alive?.()}
     if(data.primero){
       flying=true;hush();root.classList.add('vuelo')
       performance.mark('brisa-llegada',{startTime:Math.max(0,data.primero-performance.timeOrigin)})
     }
     if(data.espera)waiting?.()
     if('fin' in data)end()
   }
   worker.onerror=end
   [canvas.width,canvas.height]=size()
   const screen=canvas.transferControlToOffscreen(),first={canvas:screen,size:size(),small}
   if(url)first.url=new URL(url,document.baseURI).href
   else{
     first.bytes=Uint8Array.from(atob(window.arrivalPack),c=>c.charCodeAt(0)).buffer
     window.arrivalPack=null
   }
   worker.postMessage(first,first.bytes?[screen,first.bytes]:[screen])
   setTimeout(()=>URL.revokeObjectURL(link),20000)
   addEventListener('resize',resized)
   // Quien toca antes de tiempo entra en cuanto la calle esté lista.
   addEventListener('keydown',press,true);addEventListener('pointerdown',press,true)
 }catch{end();return null}
 return {
   get flying(){return flying},
   end,
   // El dibujo aparte necesita un respiro de la página para arrancar. Si ya
   // está en marcha o se ha retirado, no hay nada que esperar.
   begun:()=>started||ended?undefined:new Promise(resolve=>{alive=resolve;setTimeout(resolve,250)}).then(()=>new Promise(r=>requestAnimationFrame(r))),
   stage(){worker?.postMessage({stage:Math.min(2,++stage)})},
   onEnd(fn){if(ended)fn();else after=fn},
   // El juego ya puede dibujar. Devuelve el relevo, o nada si no se ve el vuelo.
   takeOver(){
     if(!flying||hurry){end();return null}
     return {
       land:()=>new Promise(resolve=>{waiting=resolve;worker.postMessage({land:true})}),
       invite(){root.querySelector('[role=status]').textContent=small?'Toca para empezar ya':'Pulsa una tecla para empezar ya'},
       fade(){root.classList.add('aterriza')},
       end
     }
   }
 }
}
