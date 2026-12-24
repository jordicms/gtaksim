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
export function displayProfile({width,height,dpr,high,mobile,mode='auto'}){
 const native=Math.max(.5,Math.min(4,Number(dpr)||1))
 const original=Math.min(native,high?1.35:.85)
 const fixed=scale=>({steps:[scale],start:0})
 if(!mobile||mode==='original')return fixed(original)
 // Cap the pixel count independently of DPR. The multi-sample HDR target
 // used in high quality consumes more memory than the Eco back buffer.
 const area=Math.max(1,width*height)
 const budget=mode==='sharp'?(high?1550000:1850000):(high?1210000:1490000)
 const max=Math.min(native,mode==='sharp'?2:1.75,Math.sqrt(budget/area))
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
export function adaptiveScale(profile){
 const {steps,start}=profile
 let index=start,stamp=0,elapsed=0,frames=0,slow=0,capped=0,good=0,hold=0,warm=1100
 const clear=()=>{elapsed=frames=slow=capped=0}
 const suspend=()=>{
   stamp=good=0;warm=1100
   clear()
 }
 function frame(now,active=true){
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
     next=Math.max(0,index-(typical>48?2:1))
     good=0;hold=18000
   }else if(!hold&&typical<19.9&&share<.08){
     if(++good>=2){next=Math.min(steps.length-1,index+1);good=0}
   }else good=0
   if(next===index)return false
   index=next;warm=610
   return true
 }
 // Un paso menos cuando lo pide el vigía (alivio.js); no vuelve a subir en un minuto.
 function baja(){
   if(!index)return false
   index--;good=0;hold=60000;warm=610;clear()
   return true
 }
 return {get value(){return steps[index]},frame,suspend,baja}
}
