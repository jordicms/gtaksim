// Qué se envía a Sentry y cómo. No SDK, tracing or session replay.
const names={
 error:'Error JavaScript',unhandledrejection:'Promesa rechazada sin manejar',
 'startup-error':'Fallo al arrancar',contextlost:'Pérdida de contexto WebGL',
 sector:'Fallo de carga de sector',restart:'Posible interrupción en primer plano',
 discarded:'Descarte indicado por el navegador',test:'Prueba manual de avisos'
}
const allowed=new Set([...Object.keys(names),'boot','contextrestored','pagehide','pageshow','resize',
 'visibilitychange','freeze','resume','orientationchange','fallback','controllerchange','profile','sw-unavailable'])
const etapas=new Set(['página','programa','mapa','modelos','ciudad','coche','bajada','jugando'])
const finite=v=>Number.isFinite(v)?v:null
const fields=(obj,keys)=>Object.fromEntries(keys.split(' ').map(k=>[k,finite(obj?.[k])]))
export function endpoint(dsn){
 const parts=/^https:\/\/([a-f0-9]{32})@(o\d+\.ingest(?:\.[a-z]{2})?\.sentry\.io)\/(\d+)$/.exec(dsn)
 if(parts)return 'https://'+parts[2]+'/api/'+parts[3]+'/envelope/?sentry_version=7&sentry_key='+parts[1]
}
export function interruption(last,{now,tab,nav,discarded}){
 if(!last?.enabled||last.closed||last.suspended||last.request||last.synthetic||last.leaving)return
 const age=now-last.saved
 if(!Number.isFinite(age)||age<0||age>120000||nav==='back_forward')return
 if(tab&&tab!==String(last.start))return
 if(discarded)return 'discarded'
 // Safari may lose sessionStorage when it restarts the process. A reload is
 // weaker evidence, accepted only when the last visible heartbeat was recent.
 if(tab||nav==='reload')return 'restart'
}
function environment(ua=''){
 const os=/iPhone|iPad|iPod/.test(ua)?'iOS':/Android/.test(ua)?'Android':/Windows/.test(ua)?'Windows':
   /Macintosh/.test(ua)?'macOS':/Linux/.test(ua)?'Linux':'otro'
 const match=/(EdgA?|Firefox|FxiOS|Chrome|CriOS|Version)\/(\d{1,3})/.exec(ua)
 const browser=match?(match[1]==='Version'?'Safari':match[1])+' '+match[2]:'otro'
 return {os,browser}
}
export function payload(kind,s,id,now,detail={}){
 const row=s.samples?.at(-1),profile=row?.profile
 const tags={...environment(s.userAgent),tipo:kind,modo:s.standalone?'PWA':'web'}
 if(/^(?:(?:Auto · )?(?:alto|sin efectos|medio|eco amplio|eco|estable)|Eco|Alta|Cenital)$/.test(profile))tags.perfil=profile
 if(etapas.has(s.etapa))tags.etapa=s.etapa
 const extra={...fields(s,'losses restores'),ultimoGuardado:finite(s.saved),segundos:finite(Math.round((s.saved-s.start)/1000)),
   eventos:(s.events||[]).slice(-12).filter(e=>allowed.has(e[1])).map(([at,t])=>[finite(at-s.start),t])}
 if(row)Object.assign(extra,fields(row,'at fps p50 p95 p99 js calls triangles geometries textures dpr'),{
   gpuBytesEstimados:finite(row.gpu?.total),resolucion:row.size?.slice(0,2).map(finite),
   posicionJuego:row.position?.slice(0,2).map(v=>finite(v)===null?null:Math.round(v)),
   sectores:fields(row.sectors,'blocks created released queued pending waiting worker misses')})
 if(kind==='sector'){
   if(/^-?\d{1,6}(?:[,:_-]-?\d{1,6})?$/.test(detail.id))extra.sector=String(detail.id)
   if(/^HTTP \d{3}$|^Sector incorrecto$|^Presupuesto de sector$/.test(detail.error?.message))extra.fallo=detail.error.message
 }
 if(kind==='error')Object.assign(extra,fields(detail,'lineno colno'))
 if(['error','unhandledrejection','startup-error'].includes(kind)){
   // Del fallo sale su clase y si es de falta de memoria, nunca el texto.
   const fallo=detail?.error??detail?.reason??detail
   if(/^[A-Za-z]{1,40}$/.test(fallo?.name))extra.clase=fallo.name
   extra.memoria=/out of memory|allocation failed|invalid (typed )?array length/i.test(String(fallo?.message??''))
 }
 if(kind==='restart'||kind==='discarded')extra.seguidas=finite(detail.seguidas)
 if(kind==='restart'||kind==='discarded')extra.navegacion=['navigate','reload'].includes(detail.nav)?detail.nav:'otra'
 return {event_id:id,timestamp:now/1000,platform:'javascript',release:'brisa@'+(/^[a-f0-9]{8}$/.test(s.version)?s.version:'local'),environment:'produccion',
   level:kind==='restart'||kind==='sector'?'warning':'error',message:'Brisa · '+names[kind],
   fingerprint:['brisa',kind,tags.etapa||''],tags,extra}
}
export function transport(store,dsn,request=fetch,now=Date.now){
 const url=endpoint(dsn),key='brisa-avisos-cola-1'
 let state={queue:[],seen:{},until:0},busy=false,stopped=false
 try{
   const saved=JSON.parse(store.getItem(key))
   if(saved?.dsn===dsn&&Array.isArray(saved.queue)&&saved.seen)state=saved
 }catch{}
 function persist(){
   try{store.setItem(key,JSON.stringify({...state,dsn}))}catch{}
 }
 async function flush(){
   if(!url||busy||stopped||state.until>now())return
   busy=true
   try{
     while(!stopped&&state.queue.length){
       const event=state.queue[0]
       if(now()-event.timestamp*1000>86400000){state.queue.shift();persist();continue}
       const body=[{event_id:event.event_id,sent_at:new Date(now()).toISOString(),dsn},{type:'event'},event].map(v=>JSON.stringify(v)).join('\n')+'\n'
       const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),8000)
       let response
       try{
         response=await request(url,{method:'POST',body,signal:abort.signal,credentials:'omit',
           redirect:'error',referrerPolicy:'no-referrer',keepalive:true})
       }catch{}finally{clearTimeout(timer)}
       if(stopped)return
       if(!response||response.status===429||response.status>=500){
         const seconds=Number(response?.headers?.get('Retry-After'))
         state.until=now()+Math.max(60,seconds||0)*1000
         persist();return 'pending'
       }
       state.queue.shift();persist()
       if(!response.ok)return 'failed'
     }
     return 'ok'
   }finally{busy=false}
 }
 function send(kind,s,detail){
   if(!url||stopped||!Object.hasOwn(names,kind)||s.synthetic)return
   const at=now()
   if(at-(state.seen[kind]??-Infinity)<(kind==='test'?10000:300000))return 'limited'
   if(state.queue.length>=4)return 'pending'
   state.seen[kind]=at
   const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
   state.queue.push(payload(kind,s,id,at,detail))
   persist()
   return flush()
 }
 function stop(){stopped=true;try{store.removeItem(key)}catch{}}
 return {send,flush,stop}
}
