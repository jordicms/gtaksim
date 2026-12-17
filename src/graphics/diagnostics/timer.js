// Disjoint timer queries run asynchronously. A clock discontinuity makes
// the whole batch invalid. Never force a sync or use CPU time as GPU time.
export function gpuTimer(gl){
 const ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
 const pending=[],values=[]
 let invalid=false
 function read(){
   if(!ext)return
   if(gl.getParameter(ext.GPU_DISJOINT_EXT))invalid=true
   while(pending.length){
     const q=pending[0]
     if(!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))break
     const ns=gl.getQueryParameter(q,gl.QUERY_RESULT)
     if(Number.isFinite(ns)&&ns>0)values.push(ns/1e6)
     gl.deleteQuery(q);pending.shift()
   }
 }
 function begin(){
   if(!ext)return
   read()
   const q=gl.createQuery()
   gl.beginQuery(ext.TIME_ELAPSED_EXT,q)
   pending.push(q)
 }
 function end(){if(ext)gl.endQuery(ext.TIME_ELAPSED_EXT)}
 async function finish(){
   for(let i=0;i<20&&pending.length;i++){
     read()
     if(pending.length)await new Promise(resolve=>requestAnimationFrame(resolve))
   }
   for(const q of pending)gl.deleteQuery(q)
   pending.length=0
   return invalid?[]:values
 }
 return {begin,end,finish}
}
