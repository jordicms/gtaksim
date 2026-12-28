// Disjoint timer queries run asynchronously. A clock discontinuity makes
// the whole batch invalid. Never force a sync or use CPU time as GPU time.
export function gpuTimer(gl){
 const ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
 const pending=[],values=[]
 let invalid=false,open=false
 function read(){
   if(!ext)return
   if(gl.isContextLost?.()||gl.getParameter(ext.GPU_DISJOINT_EXT)){invalid=true;return}
   while(pending.length){
     const q=pending[0]
     if(!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))break
     const ns=gl.getQueryParameter(q,gl.QUERY_RESULT)
     if(Number.isFinite(ns)&&ns>0)values.push(ns/1e6)
     gl.deleteQuery(q);pending.shift()
   }
 }
 function begin(){
   if(!ext||open)return false
   read()
   if(invalid)return false
   const q=gl.createQuery()
   if(!q){invalid=true;return false}
   gl.beginQuery(ext.TIME_ELAPSED_EXT,q)
   pending.push(q)
   open=true
   return true
 }
 function end(){if(open){gl.endQuery(ext.TIME_ELAPSED_EXT);open=false}}
 function discard(){
   end()
   for(const q of pending)gl.deleteQuery(q)
   pending.length=0
 }
 function poll(){
   read()
   return invalid?[]:pending.length?null:values
 }
 async function finish(){
   for(let i=0;i<20&&!invalid&&pending.length;i++){
     read()
     if(!invalid&&pending.length)await new Promise(resolve=>requestAnimationFrame(resolve))
   }
   discard()
   return invalid?[]:values
 }
 return {begin,end,finish,poll,discard,supported:!!ext}
}

// Para el paseo con diagnóstico. Una consulta pendiente como máximo. Se mira en
// los cuadros normales, sin lanzar otro bucle ni forzar una lectura de píxel.
export function gpuSamples(gl,now=()=>performance.now()){
 let timer,started=-Infinity,count=0
 const values=[]
 function reset(){
   timer?.discard();timer=null
   started=-Infinity;count=values.length=0
 }
 function begin(){
   const t=now()
   if(timer){
     const ms=timer.poll()
     if(!ms&&t-started<1500)return false
     if(ms?.length)values[count++%60]=ms[0]
     else count=values.length=0
     timer.discard();timer=null
   }
   if(t-started<500)return false
   started=t
   const q=gpuTimer(gl)
   if(!q.begin()){
     if(!q.supported)started=Infinity
     else count=values.length=0
     return false
   }
   timer=q
   return true
 }
 return {begin,end:()=>timer?.end(),values,reset}
}
