import {STRIDE} from './blocks.js'

export const MAX_FILES=64
// Asset paths contain the SHA-256 of their compressed bytes. Cache only verified files.
export async function verified(bytes,hash){
 if(!globalThis.crypto?.subtle)return false
 const digest=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')===hash
}
export function localFiles(manifest,base,storage,request=fetch){
 const counters={downloads:0,hits:0,misses:0}
 const cache=Promise.resolve().then(()=>(storage??globalThis.caches)?.open('brisa-sectors-v1')).catch(()=>null)
 // The service worker keeps every sector of the installed game here.
 const device=storage?null:Promise.resolve().then(()=>globalThis.caches?.open('brisa-zones-v1')).catch(()=>null)
 let writes=Promise.resolve()
 function keep(store,url,bytes){
   if(!store)return
   writes=writes.then(async()=>{
     await store.put(url,new Response(bytes))
     const keys=await store.keys()
     for(const key of keys.slice(0,Math.max(0,keys.length-MAX_FILES)))await store.delete(key)
   }).catch(()=>{})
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
   const data=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
   if(data.byteLength%(4*STRIDE))throw Error('Sector incompleto')
   return new Float32Array(data)
 }
 return {load,counters,flush:()=>writes}
}
