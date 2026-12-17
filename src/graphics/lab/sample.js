import {gpuTimer} from '../diagnostics/timer.js'
import {distribution,summarize} from '../diagnostics/metrics.js'

// Test mode only, entered with ?prueba. Read the canvas before presentation
// invalidates the drawing buffer. Never use preserveDrawingBuffer for a run.
export function sampler(canvas,gl,renderer,state){
 let shot,run
 function photo(type='image/jpeg',quality=.93){
   if(run||shot)throw Error('Medición en curso')
   return new Promise(resolve=>{shot=()=>resolve(canvas.toDataURL(type,quality))})
 }
 function measure(count=96,warm=30){
   if(shot||run||state.playing)throw Error('Se necesita una vista fija sin otra prueba en curso')
   if(!Number.isInteger(count)||count<1||count>1200)throw Error('Tamaño de muestra no válido')
   return new Promise((resolve,reject)=>{
     run={count,warm,resolve,reject,timer:gpuTimer(gl),frames:[],cpu:[],key:state.mode,id:state.id}
   })
 }
 function begin(){
   const r=run
   if(!r||r.warm-->0)return
   if(state.mode!==r.key||state.id!==r.id){r.reject(Error('Ha cambiado la vista'));run=null;return}
   if(r.previous){
     r.start=performance.now()
     r.timer.begin()
   }else r.prime=true
 }
 async function finish(r){
   try{
     const gpu=await r.timer.finish()
     r.resolve({...summarize(r.frames),gpu:gpu.length?distribution(gpu):null,queries:gpu.length,
       submitMs:distribution(r.cpu),...r.memory,width:canvas.width,height:canvas.height})
   }catch(error){r.reject(error)}
 }
 function end(reads){
   if(shot){shot();shot=null}
   const r=run
   if(r?.prime){r.prime=false;r.previous=performance.now();return}
   if(!r?.start)return
   r.timer.end()
   const now=performance.now()
   r.cpu.push(now-r.start)
   const {calls,triangles}=r.key==='split'?{
     calls:reads.original.calls+reads.enhanced.calls,triangles:reads.original.triangles+reads.enhanced.triangles
   }:reads[r.key]
   r.frames.push({ms:now-r.previous,calls,triangles})
   r.previous=now
   if(r.frames.length===r.count){
     run=null
     r.memory={...renderer.info.memory}
     finish(r)
   }
 }
 const gpu=gl.getExtension('WEBGL_debug_renderer_info')
 const system={renderer:gl.getParameter(gpu?gpu.UNMASKED_RENDERER_WEBGL:gl.RENDERER),samples:gl.getParameter(gl.SAMPLES),
   webgl:gl.getParameter(gl.VERSION),timer:!!gl.getExtension('EXT_disjoint_timer_query_webgl2')}
 return {photo,measure,begin,end,system}
}
