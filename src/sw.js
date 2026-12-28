// Brisa keeps on the device what it has already downloaded. Sectors carry
// the SHA-256 of their bytes in the name and never change, so the stored
// copy is final. The page and its companions are asked to the network
// first: a new release arrives on the next visit and the stored copy
// answers when the connection is missing or slow.
const VERSION='BRISA_VERSION'
const SHELL='brisa-app-v1',ZONES='brisa-zones-v1'
const scope=self.registration.scope
const home=new URL('index.html',scope).href
const sector=/\/zones\/([a-f0-9]{64})\.gz$/
// Cache the selected poster on demand, without fetching the other orientation.
// Both small previews are inline even on the first disconnected launch.
// El móvil guarda estas tres a su tamaño. La página lo dice en la dirección.
// También dice qué versión es: con cada una se instala esto de nuevo.
const pide=new URLSearchParams(self.location?.search),movil=pide.has('movil')
const fotos=chicas=>['relieve','cubiertas','huerta'].map(n=>n+(chicas?'-movil.webp':'.webp'))
const companions=['manifest.webmanifest','icono-192.png','icono-512.png','icono-180.png',...fotos(movil),'detalle.ktx2','llegada.gz',
 'carga-vuelo.webp','carga-torreon.webp','carga-villa.webp','carga-galeria.webp','carga-trinimar.webp','carga-centro.webp']

self.addEventListener('install',event=>{
 self.skipWaiting()
 event.waitUntil(caches.open(SHELL).then(async cache=>{
   // Quien instala esto acaba de bajarse la página: vale esa misma copia, si es
   // de esta versión. Con otra dirección se bajaría entera otra vez justo al
   // empezar a jugar. Si la abierta es anterior, se guarda la nueva.
   const misma=pide.get('v')===VERSION
   const open=(await self.clients.matchAll({includeUncontrolled:true,type:'window'}).catch(()=>[])).map(c=>c.url.split('#')[0])
     .find(url=>['','index.html'].includes(url.slice(scope.length).split('?')[0])&&url.startsWith(scope))
   const page=await fetch(open||home,{cache:open&&misma?'force-cache':'reload'}).catch(()=>null)
   if(page?.ok)await cache.put(home,page).catch(()=>{})
   for(const name of companions)await cache.add(new URL(name,scope).href).catch(()=>{})
 }))
})
self.addEventListener('activate',event=>event.waitUntil(Promise.all([self.clients.claim(),
 // Las del otro tamaño ya no se piden: dejan su sitio.
 caches.open(SHELL).then(cache=>Promise.all(fotos(!movil).map(n=>cache.delete(new URL(n,scope).href)))).catch(()=>{})])))

// Answer with the network. After a wait, or without a connection, use the stored copy.
function fresh(event,key){
 // Register the background write during dispatch. Return headers immediately
 // so loading the HTML never waits for a second complete copy in Cache API.
 const network=caches.open(SHELL).catch(()=>null).then(async cache=>{
   const old=await cache?.match(key).catch(()=>null)
   // La página se confirma siempre con la red: el navegador podría dar por
   // buena durante minutos la que ya tenía.
   const remote=(key===home?fetch(event.request.url,{cache:'no-cache'}):fetch(event.request)).then(response=>{
     const written=cache&&response.status===200?cache.put(key,response.clone()).catch(()=>{}):null
     return {response,written}
   })
   return {old,remote}
 })
 event.waitUntil(network.then(({remote})=>remote).then(({written})=>written).catch(()=>{}))
 return network.then(({old,remote})=>{
   if(!old)return remote.then(({response})=>response)
   let timer
   const late=new Promise(resolve=>{timer=setTimeout(resolve,key===home?9000:6000,old)})
   return Promise.race([remote.then(({response})=>response.ok?response:old,()=>old),late])
     .finally(()=>clearTimeout(timer))
 })
}

async function checked(bytes,hash){
 const digest=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')===hash
}
// Store a sector only when its bytes match its name.
async function download(cache,url,signal,mode='no-store'){
 const response=await fetch(url,{cache:mode,signal})
 if(!response.ok)return response
 const bytes=await response.arrayBuffer()
 if(!await checked(bytes,new URL(url).pathname.match(sector)[1]))return new Response(null,{status:502})
 await cache.put(url,new Response(bytes,{headers:{'Content-Type':'application/gzip'}})).catch(()=>{})
 return new Response(bytes,{status:200,headers:{'Content-Type':'application/gzip'}})
}
async function stored(request){
 const cache=await caches.open(ZONES).catch(()=>null)
 if(!cache)return fetch(request)
 const url=new URL(request.url);url.search=''
 return await cache.match(url.href)||download(cache,url.href,request.signal)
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

// Visiting a release only prunes stale hashes. An explicit offline pack
// request uses one transfer at a time and counts successful writes only.
let stocking
async function stock(hashes,full){
 const cache=await caches.open(ZONES)
 const wanted=new Set(hashes.filter(hash=>/^[a-f0-9]{64}$/.test(hash)).map(hash=>new URL('zones/'+hash+'.gz',scope).href))
 const total=wanted.size
 for(const {url} of await cache.keys())if(!wanted.delete(url))await cache.delete(url)
 if(!full)return
 let stored=total-wanted.size,failures=0
 for(const url of wanted){
   try{
     if(!await cache.match(url))await download(cache,url)
     if(await cache.match(url))stored++
     else failures++
   }catch{failures++}
   if(failures>=4)break
 }
 return {stored,total}
}
// Sin estas piezas no hay juego. En la primera visita se bajan antes de que esto
// exista: se copian de lo que ya tiene el navegador, sin otra descarga.
async function own(hashes){
 const cache=await caches.open(ZONES)
 for(const hash of hashes)if(/^[a-f0-9]{64}$/.test(hash)){
   const url=new URL('zones/'+hash+'.gz',scope).href
   if(!await cache.match(url))await download(cache,url,undefined,'force-cache').catch(()=>{})
 }
}
self.addEventListener('message',event=>{
 const {sectors,prune,keep}=event.data||{}
 if(Array.isArray(prune)&&!stocking)return event.waitUntil(stock(prune,false).then(()=>own(keep||[])).catch(()=>{}))
 if(!Array.isArray(sectors))return
 stocking??=stock(sectors,true).catch(()=>({stored:0,total:sectors.length})).finally(()=>stocking=null)
 event.waitUntil(stocking.then(result=>event.source?.postMessage({brisa:result})))
})
