// Brisa keeps on the device what it has already downloaded. Sectors carry
// the SHA-256 of their bytes in the name and never change, so the stored
// copy is final. The page and its companions are asked to the network
// first: a new release arrives on the next visit and the stored copy
// answers when the connection is missing or slow.
const SHELL='brisa-app-v1',ZONES='brisa-zones-v1'
const scope=self.registration.scope
const home=new URL('index.html',scope).href
const sector=/\/zones\/([a-f0-9]{64})\.gz$/
const companions=['manifest.webmanifest','icono-192.png','icono-512.png','icono-180.png','portada.webp','relieve.webp','cubiertas.webp','huerta.webp','detalle.ktx2',
 'carga-vuelo.webp','carga-torreon.webp','carga-villa.webp','carga-galeria.webp','carga-trinimar.webp','carga-centro.webp']

self.addEventListener('install',event=>{
 self.skipWaiting()
 event.waitUntil(caches.open(SHELL).then(cache=>Promise.all([home,...companions.map(name=>new URL(name,scope).href)]
   .map(url=>cache.add(url).catch(()=>{})))))
})
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))

// Answer with the network. After a wait, or without a connection, use the stored copy.
async function fresh(event,key){
 const cache=await caches.open(SHELL)
 const old=await cache.match(key)
 const network=fetch(event.request).then(async response=>{
   if(response.ok&&response.status===200)await cache.put(key,response.clone())
   return response
 })
 if(!old)return network
 event.waitUntil(network.catch(()=>{}))
 const late=new Promise(resolve=>setTimeout(resolve,key===home?3500:6000,old))
 return Promise.race([network.then(response=>response.ok?response:old,()=>old),late])
}

async function checked(bytes,hash){
 const digest=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')===hash
}
// Store a sector only when its bytes match its name.
async function download(cache,url,signal){
 const response=await fetch(url,{cache:'no-store',signal})
 if(!response.ok)return response
 const bytes=await response.arrayBuffer()
 if(await checked(bytes,url.match(sector)[1]))await cache.put(url,new Response(bytes,{headers:{'Content-Type':'application/gzip'}})).catch(()=>{})
 return new Response(bytes,{status:200,headers:{'Content-Type':'application/gzip'}})
}
async function stored(request){
 const cache=await caches.open(ZONES)
 return await cache.match(request.url)||download(cache,request.url,request.signal)
}

self.addEventListener('fetch',event=>{
 const {request}=event
 if(request.method!=='GET'||request.headers.has('range')||!request.url.startsWith(scope))return
 const url=new URL(request.url)
 if(sector.test(url.pathname))return event.respondWith(stored(request))
 const path=url.href.slice(scope.length).split('?')[0]
 if(request.mode==='navigate'){
   if(path===''||path==='index.html')event.respondWith(fresh(event,home))
   return
 }
 if(/^[\w-]+\.(webp|ktx2|gz|png|webmanifest)$/.test(path))event.respondWith(fresh(event,request.url))
})

// Once the game is running the page sends the sectors of this release.
// Drop the ones that left the map and bring the rest a few at a time.
let stocking
async function stock(hashes){
 const cache=await caches.open(ZONES)
 const wanted=new Set(hashes.filter(hash=>/^[a-f0-9]{64}$/.test(hash)).map(hash=>new URL('zones/'+hash+'.gz',scope).href))
 const have=new Set()
 for(const {url} of await cache.keys()){
   if(wanted.has(url))have.add(url)
   else await cache.delete(url)
 }
 const missing=[...wanted].filter(url=>!have.has(url))
 let failures=0
 await Promise.all(Array.from({length:3},async()=>{
   for(let url;failures<4&&(url=missing.pop());){
     try{if(!(await download(cache,url)).ok)failures++}
     catch{failures++}
   }
 }))
 return {stored:wanted.size-missing.length,total:wanted.size}
}
self.addEventListener('message',event=>{
 if(!Array.isArray(event.data?.sectors)||stocking)return
 stocking=stock(event.data.sectors).then(result=>event.source?.postMessage({brisa:result}),()=>{}).finally(()=>stocking=null)
 event.waitUntil(stocking)
})
