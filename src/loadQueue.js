// Queue before starting fetch, inflate, GLB decode or procedural generation.
// A cancelled waiting task must release its captured recipe immediately.
export function loadQueue(limit){
 const queue=[]
 let running=0,peak=0
 function pump(){
   while(running<limit&&queue.length){
     const job=queue.shift()
     job.detach()
     running++;peak=Math.max(peak,running)
     Promise.resolve().then(()=>{
       job.signal?.throwIfAborted()
       return job.run()
     }).then(job.resolve,job.reject).finally(()=>{running--;pump()})
   }
 }
 function submit(signal,run){
   return new Promise((resolve,reject)=>{
     signal?.throwIfAborted()
     function abort(){
       const i=queue.indexOf(job)
       if(i!==-1)queue.splice(i,1)
       reject(signal.reason)
     }
     const job={signal,run,resolve,reject,detach:()=>signal?.removeEventListener('abort',abort)}
     signal?.addEventListener('abort',abort,{once:true})
     queue.push(job);pump()
   })
 }
 return {submit,stats:()=>({running,backlog:queue.length,peak,limit})}
}
