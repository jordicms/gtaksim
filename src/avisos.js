// Avisos de fallos de la web publicada, activos mientras no se apaguen en
// Ajustes. Lleva una ficha mínima de la partida: si la página se cierra sola,
// lo cuenta al volver a abrirse. No toca la gráfica ni mide cuadros.
import {endpoint,interruption,transport} from './mobileAlerts.js'

// Clave pública del proyecto gtabenicassim. Solo sirve para enviar avisos.
const dsn='https://436e1fef925278b1c3b9804669678775@o4512635074641920.ingest.de.sentry.io/4512635092336720'
const ficha='brisa-avisos-1',baja='brisa-avisos-no',pestana='brisa-avisos-tab'
export const etapas=['página','programa','mapa','modelos','ciudad','coche','bajada','jugando']

export function vigila(version){
 // Solo la web de verdad. Ni en local, ni en los ensayos, ni en las pruebas.
 if(location.protocol!=='https:'||navigator.webdriver||new URLSearchParams(location.search).has('ensayo')||!endpoint(dsn))return
 let tienda,anterior,tab,cliente,muestra
 try{tienda=localStorage;anterior=JSON.parse(tienda.getItem(ficha))}catch{}
 // Sin dónde guardar, los fallos que se ven se envían igual.
 tienda??={getItem:()=>null,setItem(){},removeItem(){}}
 const nav=performance.getEntriesByType('navigation')[0]?.type
 const s={start:Date.now(),version,nav,etapa:etapas[0],events:[],samples:[],losses:0,restores:0,seguidas:0,
   suspended:document.hidden,userAgent:navigator.userAgent,
   standalone:matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches||!!navigator.standalone}
 try{tab=sessionStorage.getItem(pestana);sessionStorage.setItem(pestana,String(s.start))}catch{}
 const apagado=()=>{try{return tienda.getItem(baja)==='1'}catch{return false}}
 function guarda(){
   s.saved=Date.now()
   try{tienda.setItem(ficha,JSON.stringify(s))}catch{}
 }
 function envia(tipo,datos,de=s){try{void cliente?.send(tipo,de,datos)}catch{}}
 function event(tipo,datos){
   s.events.push([Date.now(),tipo])
   if(s.events.length>24)s.events.shift()
   if(tipo==='pagehide'||tipo==='freeze')s.leaving=true
   if(tipo==='pageshow'||tipo==='resume')s.leaving=false
   if(tipo==='pagehide')s.closed=!datos?.persisted
   if(tipo==='pageshow')s.closed=false
   if(tipo==='visibilitychange'||tipo==='pageshow')s.suspended=document.hidden
   if(['error','unhandledrejection','contextlost','startup-error'].includes(tipo))envia(tipo,datos)
   guarda()
 }
 function enciende(){cliente=transport(tienda,dsn);s.enabled=true}
 if(!apagado()){
   enciende()
   const tipo=interruption(anterior,{tab,now:s.start,nav,discarded:document.wasDiscarded})
   if(tipo){
     // Tras un buen rato de juego se empieza a contar de nuevo.
     s.seguidas=(anterior.saved-anterior.start<300000?anterior.seguidas||0:0)+1
     envia(tipo,{nav,seguidas:s.seguidas},anterior)
   }
   void cliente.flush()
 }
 for(const tipo of ['pagehide','pageshow','error','unhandledrejection'])addEventListener(tipo,e=>event(tipo,e))
 for(const tipo of ['visibilitychange','freeze','resume'])document.addEventListener(tipo,()=>event(tipo))
 // El vuelo de la portada suelta su propia gráfica al terminar: no es un fallo.
 for(const [tipo,nombre,cuenta] of [['webglcontextlost','contextlost','losses'],['webglcontextrestored','contextrestored','restores']])
   addEventListener(tipo,e=>{if(e.target?.id==='view'){s[cuenta]++;event(nombre)}},true)
 addEventListener('online',()=>cliente?.flush())
 setInterval(()=>{
   if(document.hidden)return
   if(muestra)try{s.samples=[{at:Date.now(),...muestra()}]}catch{}
   guarda()
 },5000)
 guarda()
 window.brisaAlerts={sector:(id,error)=>envia('sector',{id,error})}
 return {
   event,
   etapa(nombre){if(etapas.includes(nombre)){s.etapa=nombre;guarda()}},
   mira(fn){muestra=fn},
   get activos(){return !!cliente},
   cambia(){
     if(cliente){
       cliente.stop();cliente=null;s.enabled=false
       try{tienda.setItem(baja,'1')}catch{}
     }else{
       try{tienda.removeItem(baja)}catch{}
       enciende()
     }
     guarda()
     return !!cliente
   }
 }
}
