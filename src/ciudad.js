// Benicàssim para otros juegos: lo único que hay que importar desde fuera.
// Cómo se usa, en docs/base-para-otros-juegos.md. Un ejemplo, en ejemplos/.
//
// Por detrás sigue estando la partida de Brisa, parada: aquí no hay misiones, ni
// tráfico, ni coche, ni figura del jugador. Al centro de la ciudad se le trata como
// a un jugador que va a pie, y todo se carga y se detalla a su alrededor.
import {Color} from 'three'
import {linkAirport} from './airfield.js'
import {adelantar,pieza} from './acabado/pieza.js'
import {ritmo,turnos} from './acabado/piloto/obra.js'
import {alivio} from './alivio.js'
import {ajena} from './niebla.js'
import {abre} from './trazado/abre.js'
import {ponCaras} from './parcelasA/alzados.js'
import {survey} from './survey.js'
import {simulation} from './sim.js'
import {levante} from './levante.js'
import {litoral} from './litoral.js'
import {ponMomentos} from './momentos.js'
import {porPartes,respiro} from './porPartes.js'
import {ranges} from './stream.js'
import {abrePozo,sueltaPlano} from './sueltaPlano.js'
import {surfaceMap} from './texture.js'
import {prepareSurfaces} from './surfaceMaps.js'
import {vistaPorPartes} from './graphics/game.js'
import {collides} from './geo.js'

// Hay que enseñarlos en el juego. El primero, siempre a la vista.
export const creditos=[
 '© OpenStreetMap · D. G. del Catastro · Mapzen',
 '© OpenStreetMap contributors · ODbL 1.0 · https://www.openstreetmap.org/copyright',
 'Mapzen Terrain Tiles · Produced using Copernicus data and information funded by the European Union - EU-DEM layers. Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration.',
 'Edificación y piscinas © Dirección General del Catastro, Ministerio de Hacienda. Las alturas en metros, las fachadas y los comercios se recrean para el juego.',
 'Cubiertas y paisaje aéreo · Obra derivada de PNOA MA 2024 · CC BY 4.0 · scne.es',
 'Coches adaptados de Generic passenger car pack, de Comrade1280, y Simple european Compact van, de MaG80 · CC BY 4.0',
 'Materiales · Poly Haven · CC0'
]
// El coche de la partida se queda aparcado en el mar, lejos de todo.
const LEJOS=[2600,2000]
// Un paso largo se da a trozos, para no cruzar una pared de golpe.
const PASO=.25

let abierta=false
export async function abreCiudad({
 lienzo,                    // el canvas
 datos='./',                // carpeta con ciudad.json, zones/ y las imágenes que deja la compilación
 sitio=[-977.53,-169.89],   // [x,z] en metros: el centro al abrir
 hora=11.5,dia=2,           // hora con decimales; día de la semana, 0 es lunes
 momentos,                  // otros momentos del sol (src/momentos.js)
 alcance,                   // metros que se dibujan alrededor del centro
 niebla=null,               // {densidad,color}
 vida:{gente=true,aparcados=true}={},
 movil=matchMedia('(pointer:coarse)').matches,
 alta=!movil,               // con sombras y reflejos
 ancho=lienzo.clientWidth,alto=lienzo.clientHeight,
 alAvanzar=()=>{}           // recibe un texto en cada parte de la carga
}){
 if(abierta)throw Error('Solo se puede abrir una ciudad en cada página')
 abierta=true
 if(momentos)ponMomentos(momentos)
 const base=new URL(datos,document.baseURI).href
 const baja=async f=>{const r=await fetch(base+f);if(!r.ok)throw Error('No se ha podido bajar '+f);return r}
 alAvanzar('Mapa')
 const {zones,graphicsPack}=await (await baja('ciudad.json')).json(),m=movil?'-movil':''
 Object.assign(globalThis,{zones,zonesBase:base,graphicsPack,roofPack:base+'cubiertas'+m+'.webp',fieldPack:base+'huerta'+m+'.webp'})
 for(const n of ['coches','lamina-coches','gente'])adelantar(n)
 const texto=async k=>new Response(await pieza(k)),bytes=k=>pieza(k)
 const caras=bytes('caras'),hecho=abre(()=>texto('trazado'))
 caras.catch(()=>{})
 const map=await (await texto('pack')).json()
 ponCaras(new Uint8Array(await caras),map.buildings)
 abrePozo();linkAirport(map)
 const trazado=await hecho,pausa=movil?paso=>typeof paso==='function'?paso():respiro():()=>{}
 await respiro()
 map.street=trazado.calles(()=>survey(map))
 await respiro()
 const s=trazado.juego(()=>simulation(map,()=>{},{},{},p=>p.free()))

 // Lo que leen el dibujo y los choques en vez de lo de Brisa.
 const obstaculos=new Map()
 const fuera=s.ciudad={ancho,alto,niebla:null,sinGente:!gente,choca(x,z,r){
   for(const o of obstaculos.values())if(o.length?collides(o,x,z,r):Math.hypot(o.x-x,o.z-z)<o.radio+r)return true
   return false
 }}
 s.circula=s.reloj=false
 s.traffic=[];s.people=[];s.extras=[];s.crossers=[]
 s.car=LEJOS.slice();s.angle=s.parkAngle=0;s.foot=sitio.slice();s.bridge.aPie(null);s.bridge.update()
 s.near=s.net.snap(s.foot)
 if(!aparcados)s.parked.length=0
 if(!gente)for(const k in s){
   if(/guests$/i.test(k))s[k]=undefined
   else if(s[k]?.guests)s[k]={...s[k],guests:[],visitors:[]}
 }
 const ponHora=(h,d=Math.floor(s.time/1440)%7)=>{s.ponHora(d*1440+h*60)}
 ponHora(hora,dia)

 alAvanzar('Modelos')
 await respiro()
 const pide=(antialias,mas)=>lienzo.getContext('webgl2',{alpha:false,antialias,...mas})
 const gl=pide(true,{powerPreference:'high-performance'})||pide(false,{powerPreference:'default',failIfMajorPerformanceCaveat:false})
 if(!gl)throw Error('Este navegador no ofrece WebGL 2')
 const surfaces=prepareSurfaces(lienzo,movil,base+'relieve'+m+'.webp')
 const [coche,modelos,source,grain]=await Promise.all([
   bytes('levante').then(levante),
   Promise.all(['litoral','paseo'].map(bytes)).then(a=>litoral(...a)),
   texto('workerCode').then(r=>r.text()),
   surfaceMap(gl,async()=>new Uint8Array(await (await baja('detalle.ktx2')).arrayBuffer()))
 ])
 ajena.usada=true
 alAvanzar('Calles y edificios')
 await respiro()
 const vista=await porPartes(vistaPorPartes(lienzo,map,s,movil,coche,modelos,{source,grain,surfaces,suave:gl.getContextAttributes()?.antialias,manifest:zones,base}),pausa)
 sueltaPlano(map)

 const {scene:escena,camera:camara}=vista,tramo=ranges[alta?'high':'eco']
 let metros=alcance??tramo.draw
 // Baja lo que se dibuja y también lo que se carga. Los márgenes entre una cosa y otra son los de Brisa.
 function ponAlcance(m){
   metros=m;alivio.dibujo=m/tramo.draw
   vista.tramos({draw:tramo.draw,load:m+tramo.load-tramo.draw,keep:m+tramo.keep-tramo.draw,detail:Math.min(tramo.detail,m)})
 }
 // Con color no se ve el cielo: se tapa con él. Sin nada, vuelve la bruma de Brisa.
 function ponNiebla(n){
   const color=n?.color!=null?new Color(n.color):null
   fuera.niebla=n?{densidad:n.densidad??0,color}:null;ajena.fuerza.value=n?1:0
   vista.dome.visible=!color;escena.background=color
 }
 function mide(w=lienzo.clientWidth,h=lienzo.clientHeight){
   fuera.ancho=w;fuera.alto=h
   vista.resize(alta,'auto',alta?0:4);ponAlcance(metros)
 }
 ponNiebla(niebla);mide(ancho,alto)

 // Cada personaje lleva aparte su piso en los puentes. Si el juego lo cambia de sitio, empieza de nuevo.
 const cuerpos=new WeakMap()
 function de(c){
   let q=cuerpos.get(c)
   if(q?.p[0]!==c.x||q.p[1]!==c.z)cuerpos.set(c,q={p:[c.x,c.z]})
   return q
 }
 const pisa=q=>s.como(q,()=>vista.pisa(s.foot))
 const libre=(x,z,radio=.32)=>s.como({p:[x,z]},()=>s.walkable(s.foot,radio))
 function mueve(c,dx,dz){
   const q=de(c),{x,z}=c,n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/PASO))
   s.como(q,()=>{
     for(let i=0;i<n;i++){
       if(!s.anda([s.foot[0]+dx/n,s.foot[1]+dz/n],c.radio??.32))break
       s.bridge.update()
     }
     c.y=vista.pisa(s.foot)
   })
   ;[c.x,c.z]=q.p
   return Math.hypot(c.x-x,c.z-z)
 }
 // Si el sitio cae en una pared, el hueco más próximo.
 function hueco(x,z,radio=.45){
   for(let r=0;r<40;r+=.5)for(let i=0;i<(r?24:1);i++){
     const p=[x+Math.sin(i*Math.PI/12)*r,z+Math.cos(i*Math.PI/12)*r]
     if(libre(...p,radio))return p
   }
   throw Error('No hay sitio libre cerca de '+x+', '+z)
 }

 let perdida=false,vecinos=0,corre=0,antes=s.foot
 lienzo.addEventListener('webglcontextlost',e=>{e.preventDefault();perdida=true})
 // Three rehace lo suyo en el mismo aviso: lo de la ciudad va detrás.
 lienzo.addEventListener('webglcontextrestored',()=>queueMicrotask(()=>{perdida=false;vista.restored();mide(fuera.ancho,fuera.alto)}))
 function pinta(dt){
   if(perdida)return false
   s.t+=dt
   if(corre)s.ponHora(s.time+dt*corre)
   // Hacia dónde va el centro: por ahí se carga antes.
   const dx=s.foot[0]-antes[0],dz=s.foot[1]-antes[1],d=Math.hypot(dx,dz)
   antes=s.foot;s.speed=dt>0&&d<20?Math.min(42,d/dt):0
   if(s.speed>.3)s.angle=Math.atan2(dx,-dz)
   // La gente quieta de alrededor: la de la playa, las plazas y las fiestas.
   if(gente&&(vecinos-=dt)<=0){vecinos=.2;s.neighbours()}
   const t=performance.now()
   vista.draw(dt,0,0,0)
   turnos.mide(performance.now()-t)
   return true
 }
 const montando=()=>{
   const {queued=0,pending=0,waiting=0}=vista.stream.stats()
   return queued+pending+waiting+vista.pendiente()>0
 }
 // Al abrir o al saltar lejos: monta deprisa lo que se ve, detrás de la portada del juego.
 // En marcha se monta despacio, para no perder imágenes.
 async function llega(tope=15000){
   const fin=performance.now()+tope
   ritmo.prisa=30
   try{
     for(let n=0;n<4&&performance.now()<fin;){
       pinta(0);n=montando()?0:n+1
       await new Promise(sigue=>requestAnimationFrame(sigue))
     }
   }finally{ritmo.prisa=0}
 }
 // En el móvil lo lejano se guarda comprimido antes del primer cuadro.
 await vista.guardaLejos()
 alAvanzar('Lista')
 return {
   escena,camara,creditos,pinta,mide,
   // Alrededor de dónde se carga, se detalla y dan sombra las cosas de cerca.
   centro(x,z){s.foot=[x,z];s.bridge.update()},
   altura:(x,z)=>map.street.height(x,z),
   // Con acera y puentes. Con un personaje, en el piso en el que está; con x y z, en el de abajo.
   suelo:(a,z)=>pisa(typeof a==='object'?de(a):{p:[a,z]}),
   libre,hueco,mueve,
   // La vía más próxima, con el punto de su eje.
   calle(x,z){
     const {e,d,p,yaw}=s.net.snap([x,z])
     return {nombre:e.r.name,ancho:e.r.w,punto:p,distancia:d,rumbo:yaw}
   },
   ponHora,
   // Minutos de la ciudad por cada segundo. Con cero, la hora se queda quieta.
   ponReloj(minutos){corre=minutos;s.reloj=!!minutos;s.ponHora(s.time)},
   get hora(){return s.rhythm.h},
   ponAlcance,ponNiebla,
   // `choca`: una lista de esquinas [[x,z]…] o un círculo {x,z,radio}.
   pon(objeto,{choca}={}){if(objeto.isObject3D)escena.add(objeto);if(choca)obstaculos.set(objeto,choca);return objeto},
   quita(objeto){objeto.removeFromParent?.();obstaculos.delete(objeto)},
   // Cuánto hay cargado, para medir.
   get sectores(){const {blocks,resident}=vista.stream.stats();return {sectores:blocks,edificios:resident}},
   // Si aún falta algo a la vista, y cómo esperarlo.
   get montando(){return montando()},llega
 }
}
