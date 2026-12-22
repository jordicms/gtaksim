// La llegada se dibuja aparte del juego. Así la cámara sigue bajando con
// suavidad mientras la página construye la ciudad.
import {scene} from './escena.js'
import {unpack} from './paquete.js'
import {flight,advance,arrived,hover,smooth} from './ruta.js'

let size,stage=0,landing=false,landed=false,view,closed=false,canvas
const stop=reason=>{closed=true;view?.end();view=null;postMessage({fin:reason||''});close()}
async function start(data){
 canvas=data.canvas;size=data.size
 const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:!data.small,stencil:true,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true})
 if(!gl)return stop('Sin WebGL 2')
 const bytes=data.bytes?new Blob([data.bytes]):await fetch(data.url).then(r=>{if(!r.ok)throw Error(r.status);return r.blob()})
 const city=unpack(await new Response(bytes.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 const images=await Promise.all(city.images.map(b=>createImageBitmap(new Blob([b],{type:'image/webp'}),data.small?{resizeWidth:768,resizeHeight:Math.round(768*(b===city.images[0]?1.5:1))}:{})))
 if(closed)return
 view=await scene(gl,city,images)
 const state={s:0,v:.05}
 let last,time=0,frames=0
 const tick=now=>{
   if(closed||gl.isContextLost())return closed||stop('Contexto perdido')
   // Mientras se construye la ciudad, la tarjeta gráfica es para el juego:
   // la mitad de imágenes y algo menos de detalle. En el relevo, todo.
   if(!landing&&last!=null&&now-last<30)return requestAnimationFrame(tick)
   const dt=Math.min(.1,last==null?0:(now-last)/1000);last=now;time+=dt
   advance(state,dt,stage,landing)
   const k=landing?1:Math.min(1,Math.sqrt((data.small?4e5:6e5)/(size[0]*size[1]))),w=Math.round(size[0]*k),h=Math.round(size[1]*k)
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   view.draw(w,h,landing&&arrived(state)?hover:flight(state.s),time,smooth(.72,1,state.s)*.8,smooth(0,.5,time))
   // La imagen aparece sola: la página puede estar ocupada y no enterarse.
   if(++frames===2)postMessage({primero:performance.timeOrigin+performance.now()})
   if(landing&&!landed&&arrived(state)){landed=true;postMessage({espera:true})}
   requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
postMessage({vivo:true})
onmessage=({data})=>{
 if(data.canvas)start(data).catch(e=>stop(String(e?.message||e)))
 else if(data.size)size=data.size
 else if(data.stage!=null)stage=data.stage
 else if(data.land)landing=true
 else if(data.stop)stop()
}
