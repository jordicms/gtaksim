import {alivio} from './alivio.js'
import {distribution,geometryBytes} from './graphics/diagnostics/metrics.js'
import {gpuSamples} from './graphics/diagnostics/timer.js'

// Reparte todo el tiempo entre tareas. Cada instante cuenta para una sola: al
// empezar otra se cierra la anterior. Lo que queda entre dos cuadros es espera:
// la tarjeta gráfica, la pantalla o el sistema.
export const tareas={simulacion:'simulación',trafico:'tráfico',gente:'gente',montaje:'montar calles',figuras:'colocar coches y gente',
 escena:'preparar la escena',sombras:'sombras',dibujo:'dibujo',subidas:'subir a la gráfica',sombreadores:'sombreadores',panel:'mapa y panel',resto:'resto',espera:'espera'}
const PARON=50,TRAMO=4000,TRAMOS=20,PARONES=12
const vacia=()=>Object.fromEntries(Object.keys(tareas).map(k=>[k,0]))
const suma=(a,b)=>{for(const k in b)a[k]+=b[k]}
const n1=v=>v.toLocaleString('es-ES',{maximumFractionDigits:1,minimumFractionDigits:1}),n0=v=>Math.round(v).toLocaleString('es-ES')
// De más a menos, sin lo que no llega a `desde` milisegundos.
export const reparto=(cuenta,entre=1,desde=.05)=>Object.entries(cuenta).filter(([k,v])=>k!=='espera'&&v/entre>=desde).sort((a,b)=>b[1]-a[1]).map(([k,v])=>tareas[k]+' '+n1(v/entre)).join(' · ')

// Desde la primera orden de movimiento pendiente hasta el envío del cuadro.
// No se fuerza a la GPU a terminar, ni se guardan teclas o coordenadas.
function respuesta(ahora){
 const muestras=[]
 let inicio,leido,simulado,n=0
 function limpia(){inicio=leido=simulado=undefined}
 return {
   entrada(t){
     if(inicio!==undefined)return
     const a=ahora()
     inicio=t>0&&t<=a?t:a // algunos navegadores dan la fecha en vez de tiempo desde la apertura
   },
   leer(input,activo){
     if(inicio===undefined)return
     if(!activo||!(input.up||input.down||input.left||input.right||input.brake))return limpia()
     leido=ahora()
   },
   simular(){if(leido!==undefined)simulado=ahora()},
   enviar(){
     if(simulado===undefined)return
     const fin=ahora()
     muestras[n++%120]={lectura:leido-inicio,simulacion:simulado-leido,dibujo:fin-simulado,total:fin-inicio}
     limpia()
   },
   limpia,
   get resumen(){
     if(!muestras.length)return null
     const medir=k=>distribution(muestras.map(q=>q[k]))
     return {n:muestras.length,lectura:medir('lectura'),simulacion:medir('simulacion'),dibujo:medir('dibujo'),total:medir('total')}
   }
 }
}

export function medidor(ahora=()=>performance.now()){
 let tarea='espera',desde=ahora(),inicio=0,cuenta=vacia(),antes=null,mira=()=>({})
 const total={ms:0,n:0,parones:0,cuenta:vacia()},tramos=[],parones=[],ms=[]
 const visible={ms:0,n:0,parones:0,graves:0,peor:0,racha:0},vistos=[],mando=respuesta(ahora)
 const pausas={ultimas:parones,peorVisible:null}
 let va=0,seguidos=0,turnos,anterior,sinCerrar
 // En Safari este reloj va de milisegundo en milisegundo: un cuadro suelto sale
 // redondeado, pero la media de muchos es buena.
 function pon(t){
   const n=ahora(),era=tarea
   cuenta[era]+=n-desde;desde=n;tarea=t
   return era
 }
 function cierra(dura){
   const ve=mira()
   let t=tramos.at(-1)
   if(!t||t.ms>=TRAMO){tramos.push(t={ms:0,n:0,parones:0,peor:0,cuenta:vacia(),sitio:ve.sitio});if(tramos.length>TRAMOS)tramos.shift()}
   for(const q of [total,t]){q.ms+=dura;q.n++;suma(q.cuenta,cuenta)}
   t.peor=Math.max(t.peor,dura);ms[va++%900]=dura
   if(ve.viaje)seguidos=0
   else{
     vistos[visible.n++%900]=dura
     visible.ms+=dura;visible.peor=Math.max(visible.peor,dura)
     if(dura>PARON){
       visible.parones++
       if(dura>100)visible.graves++
       visible.racha=Math.max(visible.racha,++seguidos)
     }else seguidos=0
   }
   // Cada vecino es un cuadro suelto, sin enlaces al resto del historial.
   // Un viaje con velo no puede borrar el peor parón que se llegó a ver.
   const contexto={ms:dura,cuenta,turnos,viaje:!!ve.viaje,sitio:ve.sitio,rumbo:ve.rumbo,cola:ve.cola}
   if(sinCerrar){sinCerrar.despues=contexto;sinCerrar=null}
   if(dura>PARON){
     total.parones++;t.parones++
     const nuevo=[]
     for(const [k,texto] of [['sectores','sectores'],['urgentes','paredes urgentes'],['reserva','tareas sin trabajador'],['sombreadores','sombreadores'],['texturas','texturas'],['mallas','mallas']]){const d=(ve[k]??0)-(antes?.[k]??ve[k]??0);if(d>0)nuevo.push('+'+d+' '+texto)}
     sinCerrar={cuando:Date.now(),...contexto,nuevo,antes:anterior}
     if(!ve.viaje&&dura>(pausas.peorVisible?.ms??0))pausas.peorVisible=sinCerrar
     parones.push(sinCerrar);if(parones.length>PARONES)parones.shift()
   }
   antes=ve;anterior=contexto
 }
 return {
   pon,total,tramos,parones,pausas,visible,mando,
   // Los turnos forman parte de las tareas de CPU. No se suman otra vez.
   turno(tarea,ms,plazo,urgente){
     turnos??=[]
     turnos.push({tarea,ms,plazo,urgente})
   },
   get dibujoGpu(){
     const v=this.gpu?.values
     return v?.length?{n:v.length,...distribution(v)}:null
   },
   cuadro(empieza){
     pon(empieza?'resto':'espera')
     if(!empieza)return
     if(inicio)cierra(desde-inicio)
     inicio=desde;cuenta=vacia();turnos=undefined
   },
   // Tras una pausa o con la pestaña escondida, el hueco no es de nadie.
   reset(){inicio=0;antes=anterior=sinCerrar=turnos=undefined;seguidos=0;cuenta=vacia();desde=ahora();mando.limpia()},
   mirar(f){mira=f},
   get cadenciaVisible(){return vistos.length?distribution(vistos):null},
   get cadencia(){return ms.length?distribution(ms):null}
 }
}

// Pone las marcas por fuera, sin tocar el juego: solo existen al diagnosticar.
export function enchufa(m,view,s){
 const con=(o,nombres,tarea)=>{for(const n of nombres.split(' ')){
   const f=o?.[n];if(typeof f!=='function')continue
   o[n]=function(...a){const era=m.pon(tarea);try{return f.apply(this,a)}finally{m.pon(era)}}
 }}
 const {renderer}=view,gl=renderer.getContext(),P=globalThis.acabadoPiloto
 con(s,'tick','simulacion');con(view,'draw','escena');con(view,'travel','montaje');con(view.stream,'update','montaje')
 con(renderer,'render','dibujo');con(renderer,'compile','sombreadores');con(renderer.shadowMap,'render','sombras')
 con(P?.obra,'trabajar','montaje');con(P?.casas,'actualizar levantar','montaje')
 con(P?.partes.gente,'actualizar','figuras');con(P?.partes.coches,'actualizar','figuras')
 con(gl,'texImage2D texSubImage2D texStorage2D texImage3D texSubImage3D texStorage3D compressedTexImage2D compressedTexSubImage2D compressedTexSubImage3D generateMipmap bufferData bufferSubData','subidas')
 con(gl,'compileShader linkProgram getProgramParameter getShaderParameter getProgramInfoLog getShaderInfoLog getActiveUniform getActiveAttrib','sombreadores')
 const velo=document.getElementById('velo')
 const dibujar=view.draw
 m.gpu=gpuSamples(gl)
 view.draw=function(...args){
   const medir=!view.arrival&&!s.photos.lens&&!velo?.classList.contains('puesto')&&m.gpu.begin()
   try{return dibujar.apply(this,args)}finally{if(medir)m.gpu.end()}
 }
 m.mirar(()=>{const {info}=renderer,p=s.player(),q=view.stream.stats(),e=view.camera?.matrixWorld?.elements
   return {sectores:q.created,urgentes:q.urgent,reserva:q.fallback,sombreadores:info.programs?.length??0,texturas:info.memory.textures,mallas:info.memory.geometries,
     cola:(q.queued??0)+(q.pending??0)+(q.waiting??0),rumbo:e&&Math.round(Math.atan2(-e[8],e[10])*180/Math.PI),
     viaje:!!velo?.classList.contains('puesto'),sitio:p.slice(0,2).map(Math.round)+(s.foot?' a pie':s.flight?' en vuelo':' a '+Math.round(Math.abs(s.speed)*3.6)+' km/h')}})
}

const hora=t=>new Date(t).toLocaleTimeString('es-ES')
const MB=v=>Number.isFinite(v)?n0(v/1048576)+' MB':'?'
export function aparato(ua=navigator.userAgent){
 const v=ua.match(/Version\/([\d.]+)/)?.[1]
 return (/iPhone|iPad|Android|Macintosh|Windows/.exec(ua)?.[0]??'?')+' · '+(/CriOS|Chrome/.test(ua)?'Chrome '+(ua.match(/(?:CriOS|Chrome)\/(\d+)/)?.[1]??''):v?'Safari '+v:'otro navegador')
}
// Lo que se pega en un mensaje: corto, en orden y sin datos personales.
export function informe(m,{view,s,perfil,gpu,sesion,anterior,mallas}){
 const {renderer}=view,canvas=renderer.domElement,{total,tramos,parones}=m,c=m.cadencia
 const l=['BRISA · diagnóstico · '+new Date().toLocaleString('es-ES')+' · página del '+new Date(document.lastModified).toLocaleString('es-ES').slice(0,-3)]
 l.push(aparato()+' · pantalla '+innerWidth+' × '+innerHeight+' a '+n1(devicePixelRatio)+'x')
 l.push('Dibuja '+canvas.width+' × '+canvas.height+' ('+n1(100*canvas.width/(innerWidth*devicePixelRatio))+' % del ancho) · '+perfil+' · alivio '+alivio.paso)
 if(!c||!total.n)return l.concat('Aún no hay cuadros medidos: juega un poco y vuelve a abrirlo.').join('\n')
 const fila=(nombre,q)=>nombre+': '+n1(1000*q.n/q.ms)+' imágenes/s · '+n1((q.ms-q.cuenta.espera)/q.n)+' ms de juego y '+n1(q.cuenta.espera/q.n)+' de espera'
 l.push('',fila('Toda la partida ('+n0(total.ms/1000)+' s)',total),'Por cuadro, en ms: '+reparto(total.cuenta,total.n))
 l.push('Entre cuadros: mitad '+n1(c.median)+' · peor 5 % '+n1(c.p95)+' · peor 1 % '+n1(c.p99)+' · máximo '+n1(c.max))
 const v=m.visible,cv=m.cadenciaVisible
 if(cv&&v.ms)l.push('A la vista · '+n0(v.ms/1000)+' s · más de 50 ms '+v.parones+' ('+n1(60000*v.parones/v.ms)+'/min) · más de 100 ms '+v.graves+' · seguidos '+v.racha+' · máximo '+n0(v.peor)+' ms',
   'Últimos '+Math.min(900,v.n)+' cuadros visibles · p95 '+n1(cv.p95)+' ms · p99 '+n1(cv.p99)+' ms')
 const peor=m.pausas.peorVisible
 if(peor){
   l.push('Peor parón visible · '+hora(peor.cuando)+' · '+peor.sitio+' · '+n1(peor.ms)+' ms · espera '+n1(peor.cuenta.espera)+' ms')
   for(const t of peor.turnos??[])l.push('  Turno '+(t.urgente?'urgente ':'')+'de '+t.tarea+' · '+n1(t.ms)+' ms con '+n1(t.plazo)+' ms asignados')
 }
 const ultimo=tramos.at(-1)
 const r=m.mando.resumen
 const g=m.dibujoGpu
 if(g)l.push('Dibujo en GPU · '+g.n+' muestras · mediana '+n1(g.median)+' ms · p95 '+n1(g.p95)+' ms')
 if(r)l.push('Orden de movimiento → envío 3D · '+r.n+' muestras · mediana '+n1(r.total.median)+' ms · p95 '+n1(r.total.p95)+' ms',
   'p95 por fase · hasta leer '+n1(r.lectura.p95)+' ms · simulación '+n1(r.simulacion.p95)+' ms · dibujo '+n1(r.dibujo.p95)+' ms')
 if(ultimo?.n>10)l.push('',fila('Ahora, en '+ultimo.sitio,ultimo),reparto(ultimo.cuenta,ultimo.n))
 const malos=tramos.filter(t=>t.n>10&&t!==ultimo).sort((a,b)=>b.ms/b.n-a.ms/a.n).slice(0,3)
 if(malos.length){l.push('','Los ratos más lentos');for(const t of malos)l.push(fila(t.sitio,t)+' · '+reparto(t.cuenta,t.n,.8))}
 l.push('','Parones de más de '+PARON+' ms: '+total.parones)
 for(const p of parones.slice().sort((a,b)=>b.ms-a.ms).slice(0,6))l.push(hora(p.cuando)+' · '+n0(p.ms)+' ms'+(p.viaje?' · viaje, detrás del velo':'')+' · '+p.sitio+' · '+(reparto(p.cuenta,1,5)||'nada del juego')+(p.cuenta.espera>25?' · espera '+n0(p.cuenta.espera):'')+(p.nuevo.length?' · '+p.nuevo.join(', '):''))
 const {info}=renderer,q=view.stream.stats(),d=sesion.draw??{}
 l.push('','Escena: '+(d.calls??'?')+' llamadas · '+n0(d.triangles??0)+' triángulos · '+q.blocks+' sectores, '+(q.queued+q.pending+q.waiting)+' en cola · '+s.traffic.length+' coches y '+s.people.length+' personas')
 l.push('Memoria: gráfica '+(gpu?MB(gpu.total)+' (mallas '+MB(gpu.buffers)+', texturas '+MB(gpu.textures)+', lienzos '+MB(gpu.renderbuffers)+')':'?')+' · mallas en la página '+MB(mallas??geometryBytes(view.scene))+(performance.memory?' · JS '+MB(performance.memory.usedJSHeapSize):'')+' · '+info.memory.geometries+' mallas, '+info.memory.textures+' texturas, '+(info.programs?.length??0)+' sombreadores')
 l.push('Gráfica perdida '+sesion.losses+' veces · Al abrir: '+sesion.reason)
 if(anterior?.texto&&!anterior.closed)l.push('','— La partida anterior acabó sin cerrarse. Lo último que se supo —',anterior.texto)
 return l.join('\n')
}
// Fuera de https Safari no deja usar el portapapeles nuevo: queda el de siempre.
export async function copia(texto,dentro=document.body){
 try{await navigator.clipboard.writeText(texto);return true}catch{}
 const t=document.createElement('textarea');t.value=texto;t.readOnly=true;t.style.cssText='position:fixed;top:0;opacity:0;font-size:16px;user-select:text;-webkit-user-select:text'
 dentro.append(t);t.focus({preventScroll:true});t.setSelectionRange(0,texto.length)
 let bien=false;try{bien=document.execCommand('copy')}catch{}
 t.remove();return bien
}
