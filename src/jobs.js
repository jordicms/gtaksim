import {shell,details,skyline} from './blocks.js'
import {reloj} from './reloj.js'

// Queue on this side of the channel so travel can cancel stale work before cloning any data.
// `junta`: el trabajador devuelve las mallas ya empaquetadas.
export function jobs(source,makeWorker=url=>new Worker(url),junta=false){
 let worker,url,serial=0,current=null
 const queue=[]
 const counters={worker:0,generated:0,cancelled:0,fallback:0,urgent:0}
 function stop(){
   worker?.terminate();worker=null
   if(url)URL.revokeObjectURL(url)
   url=null;counters.worker=0
 }
 function finish(msg){
   const j=current
   if(!j||msg.id!==j.id)return
   current=null
   if(j.signal.aborted)counters.cancelled++
   else if(msg.error)sync(j)
   else {counters.generated++;const era=reloj.pon?.('montaje');j.ready(msg.value);reloj.pon?.(era)}
   pump()
 }
 function fail(){
   stop()
   if(current)finish({id:current.id,error:true})
 }
 function sync(j,urgent=false){
   if(urgent)counters.urgent++
   else counters.fallback++
   // Lo que solo sabe hacer el trabajador vuelve vacío.
   j.ready(({shell,details,skyline})[j.op]?.(j.recipe)??null)
 }
 function pump(){
   while(!current&&queue.length){
     const j=queue.shift()
     j.detach()
     if(j.signal.aborted){counters.cancelled++;continue}
     if(!worker){sync(j);continue}
     current=j
     try{worker.postMessage({id:j.id,op:j.op,recipe:j.recipe,junta})}catch{fail()}
   }
 }
 if(source)try{
   url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
   worker=makeWorker(url)
   worker.onmessage=e=>finish(e.data)
   worker.onerror=fail
   worker.onmessageerror=fail
   counters.worker=1
 }catch{stop()}
 function run(op,recipe,signal,ready,urgent=false){
   const j={id:++serial,op,recipe,signal,ready}
   if(urgent&&op==='shell')sync(j,true)
   else{
     const abort=()=>{
       const i=queue.indexOf(j)
       if(i>=0){queue.splice(i,1);counters.cancelled++}
     }
     j.detach=()=>signal.removeEventListener('abort',abort)
     signal.addEventListener('abort',abort,{once:true})
     if(urgent)queue.unshift(j);else queue.push(j)
     pump()
   }
 }
 function dispose(){stop();for(const j of queue)j.detach();queue.length=0;current=null}
 return {run,counters,dispose,pending:()=>queue.length+Number(!!current)}
}
