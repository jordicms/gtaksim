import {loadQueue} from './loadQueue.js'
import {STRIDE} from './blocks.js'

export const MAX_FILES=64
// Asset paths contain the SHA-256 of their compressed bytes. Cache only verified files.
export async function verified(bytes,hash){
 if(!globalThis.crypto?.subtle)return false
 const digest=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')===hash
}
export function localFiles(manifest,base,storage,request=fetch,limit=4){
 const queue=loadQueue(limit)
 const counters={downloads:0,hits:0,misses:0}
 const cache=Promise.resolve().then(()=>(storage??globalThis.caches)?.open('brisa-sectors-v1')).catch(()=>null)
 // The service worker keeps every sector of the installed game here.
 const device=storage?null:Promise.resolve().then(()=>globalThis.caches?.open('brisa-zones-v1')).catch(()=>null)
 let writes=Promise.resolve(),writing=0
 function keep(store,url,bytes){
   if(!store||writing>=limit||(!storage&&globalThis.navigator?.serviceWorker?.controller))return
   writing++
   writes=writes.then(async()=>{
     await store.put(url,new Response(bytes))
     const keys=await store.keys()
     for(const key of keys.slice(0,Math.max(0,keys.length-MAX_FILES)))await store.delete(key)
   }).catch(()=>{}).finally(()=>writing--)
 }
 async function load(id,signal){
   const hash=manifest?.[id]
   if(!hash)return null
   if(!globalThis.crypto?.subtle)throw Error('Validación local no disponible')
   const url=new URL('zones/'+hash+'.gz',base).href
   const store=await cache
   const old=await store?.match(url).catch(()=>null)||await (await device)?.match(url).catch(()=>null)
   let bytes=old?await old.arrayBuffer():null
   if(bytes&&await verified(bytes,hash))counters.hits++
   else{
     const response=await request(url,{signal,cache:'no-store'})
     if(!response.ok)throw Error('HTTP '+response.status)
     bytes=await response.arrayBuffer()
     if(!await verified(bytes,hash))throw Error('Sector incorrecto')
     counters.downloads++
     keep(store,url,bytes)
   }
   signal?.throwIfAborted()
   // Only the verified build manifest is accepted. Bound the inflated
   // payload and fill its final allocation directly from the stream.
   const size=new DataView(bytes).getUint32(bytes.byteLength-4,true)
   if(size>4*1024**2||size%(4*STRIDE))throw Error('Presupuesto de sector')
   const data=new ArrayBuffer(size),out=new Uint8Array(data)
   const reader=new Response(bytes).body.pipeThrough(new DecompressionStream('gzip'),{signal}).getReader()
   let cursor=0
   try{
     while(true){
       const {done,value}=await reader.read()
       if(done)break
       out.set(value,cursor);cursor+=value.byteLength
     }
   }finally{reader.releaseLock()}
   if(cursor!==size)throw Error('Sector incompleto')
   return new Float32Array(data)
 }
 return {load:(id,signal)=>queue.submit(signal,()=>load(id,signal)),counters,stats:()=>({...queue.stats(),writing}),flush:()=>writes}
}
