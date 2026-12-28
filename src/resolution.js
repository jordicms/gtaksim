// Resolution changes only the drawing buffer. The camera, HUD, input
// coordinates, scene complexity and photo challenge keep their own scales.
export const resolutionKey='brisa-nitidez-1'
export const modeName={auto:'Auto',original:'Original',sharp:'Nítida'}
export function preferredResolution(storage){
 try{
   const saved=storage.getItem(resolutionKey)
   if(Object.hasOwn(modeName,saved))return saved
 }catch{}
 return 'auto'
}
// Con la página al 75 %, Safari dice que la pantalla mide 573 puntos cuando mide
// 430: a igual paso se pintarían 1,78 veces más. Nunca pasa de 1: una ventana
// partida o el teclado abierto no son zoom.
export function pageZoom({width,height,screen}){
 const a=Number(screen?.width),b=Number(screen?.height)
 if(!(a>0&&b>0&&width>0&&height>0))return 1
 const zoom=(width>height?Math.max(a,b):Math.min(a,b))/width
 return zoom>.97||zoom<.3?1:zoom
}
// Los pasos se eligen sobre el tamaño real y se devuelven para el de la página.
export function displayProfile({zoom=1,...o}){
 if(!o.mobile||zoom===1)return profileFor(o)
 const {steps,start}=profileFor({...o,width:o.width*zoom,height:o.height*zoom})
 return {steps:steps.map(x=>x*zoom),start}
}
export const mediumDpr=1.1
function profileFor({width,height,dpr,high,mobile,suave=false,mode='auto',stage,maxPixels=Infinity}){
 const native=Math.max(.5,Math.min(4,Number(dpr)||1))
 const original=Math.min(native,high?1.35:.85)
 const fixed=scale=>({steps:[scale],start:0})
 const area=Math.max(1,width*height)
 if(!mobile)return fixed(Math.min(original,stage===2?mediumDpr:Infinity,Math.sqrt(maxPixels/area)))
 if(mode==='original')return fixed(original)
 // Cap the pixel count independently of DPR. The multi-sample HDR target
 // used in high quality consumes more memory than the Eco back buffer.
 const budget=mode==='sharp'?(high?1550000:1850000):(high?1210000:1490000)
 // El límite con suavizado se aplica antes de corregir el zoom de la página.
 const max=Math.min(native,mode==='sharp'?2:suave?1.35:1.75,Math.sqrt(budget/area))
 if(mode==='sharp')return fixed(Math.max(original,max))
 const top=Math.max(Math.min(native,high?1:.85),max)
 const steps=[.85,1,1.2,1.35,1.5,1.65].filter(x=>x>=Math.min(native,high?1:.85)&&x<top-.045)
 steps.push(top)
 let start=0
 while(start+1<steps.length&&steps[start+1]<=(high?1.35:1.2)+.044)start++
 return {steps,start}
}

// Evaluate full time windows, not the instantaneous FPS. A slow tablet can
// step down in one window. Improvements must persist for two. A recent drop
// caps the next climb temporarily, to avoid hunting near the GPU limit.
// Solo sube si va a 60 y nadie está aligerando el juego (`sobra`). Si al subir
// deja de ir a 60, vuelve atrás y espera cada vez más para probar otra vez.
const FLUIDO=17.6,PEOR=18.4
export function adaptiveScale(profile){
 const {steps,start}=profile
 let index=start,stamp=0,elapsed=0,frames=0,slow=0,capped=0,good=0,hold=0,warm=1100,prueba=0,castigo=60000
 const clear=()=>{elapsed=frames=slow=capped=0}
 const suspend=()=>{
   stamp=good=0;warm=1100
   clear()
 }
 // `monta`: hay cosas a medio montar. Si entonces sale mal, no es por los puntos: se
 // vuelve a probar enseguida, sin castigo.
 // `sube`: solo recupera lo perdido. De bajar ya se encarga el vigía (alivio.js).
 function frame(now,active=true,sobra=true,monta=false,sube=false){
   if(steps.length===1)return false
   if(!active){suspend();return false}
   const previous=stamp,dt=now-previous
   stamp=now
   if(!previous||dt<=0||dt>260){
     if(dt>260){good=0;warm=620;clear()}
     return false
   }
   hold=Math.max(0,hold-dt)
   if(warm>0){warm-=dt;return false}
   elapsed+=dt;frames++
   if(dt>29)slow++
   if(dt>=30.2&&dt<=35.2)capped++
   if(elapsed<1560)return false
   // Low Power Mode can lock requestAnimationFrame to a steady 30 Hz.
   // Reducing detail in that case would only blur signs, without gaining
   // any frames. Still respond to drops below the cap or uneven cadence.
   const typical=elapsed/frames,share=slow/frames
   const locked=capped/frames>.93&&typical>=32&&typical<=34.5
   clear()
   let next=index
   if(locked)good=0
   else if(typical>34||share>.41){
     if(sube&&!prueba){good=0;return false}
     next=Math.max(0,index-(typical>48?2:1))
     good=prueba=0;hold=18000
   }else if(prueba&&typical>PEOR){
     next=index-1;good=prueba=0
     if(monta)hold=2000
     else{hold=castigo;castigo=Math.min(480000,castigo*2)}
   }else if(!hold&&sobra&&typical<FLUIDO&&share<.04){
     if(prueba)prueba--
     if(++good>=2){next=Math.min(steps.length-1,index+1);good=0;if(next>index)prueba=3}
   }else good=0
   if(next===index)return false
   index=next;warm=610
   return true
 }
 // Un paso menos cuando lo pide el vigía (alivio.js); no vuelve a subir en un minuto.
 function baja(){
   if(!index)return false
   index--;good=prueba=0;hold=60000;warm=610;clear()
   return true
 }
 return {get value(){return steps[index]},frame,suspend,baja}
}
